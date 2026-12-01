import { useCallback, useEffect, useRef, useState } from 'react';

// Live voice demo: mic → 16 kHz PCM over WebSocket → gapless playback of the reply.
// Ported from the live path of Demo/OctoplanDemo.jsx (startDiscussion / stopDiscussion),
// with real states, audio levels, mute and cleanup added.
//
// status: idle | requesting-mic | connecting | listening | speaking | ended | error | mic-denied

const WS_BASE = import.meta.env.VITE_DEMO_WS_URL || 'wss://dattivox-stg.dattivox.com/demo';
const SAMPLE_RATE = 16000;

export function useVoiceDemo(language = 'en') {
  const [status, setStatus] = useState('idle');
  const [muted, setMuted] = useState(false);
  const [seconds, setSeconds] = useState(0);

  const r = useRef({}); // socket, stream, ctx, processor, outBus, analysers, nodes, timers
  const statusRef = useRef('idle');

  const set = useCallback((s) => {
    statusRef.current = s;
    setStatus(s);
  }, []);

  const teardown = useCallback(() => {
    const x = r.current;
    clearInterval(x.timer);
    if (x.socket) {
      x.socket.onopen = x.socket.onmessage = x.socket.onerror = x.socket.onclose = null;
      try { x.socket.close(); } catch { /* already closed */ }
    }
    x.nodes?.forEach((n) => { try { n.stop(); n.disconnect(); } catch { /* already stopped */ } });
    x.nodes?.clear();
    try { x.processor?.disconnect(); } catch { /* already disconnected */ }
    x.stream?.getTracks().forEach((tr) => tr.stop());
    x.ctx?.close().catch(() => {});
    r.current = {};
  }, []);

  const end = useCallback(() => {
    const live = !['idle', 'ended', 'error', 'mic-denied'].includes(statusRef.current);
    teardown();
    setMuted(false);
    if (live) set('ended');
  }, [teardown, set]);

  const start = useCallback(async () => {
    teardown();
    setMuted(false);
    setSeconds(0);
    set('requesting-mic');

    let stream;
    try {
      stream = await navigator.mediaDevices.getUserMedia({ audio: true });
    } catch (e) {
      set(e?.name === 'NotAllowedError' || e?.name === 'NotFoundError' || e?.name === 'SecurityError' ? 'mic-denied' : 'error');
      return;
    }
    if (statusRef.current !== 'requesting-mic') { stream.getTracks().forEach((tr) => tr.stop()); return; }

    const x = r.current;
    x.stream = stream;
    let ctx;
    try {
      ctx = new AudioContext({ sampleRate: SAMPLE_RATE });
    } catch {
      ctx = new AudioContext();
    }
    x.ctx = ctx;
    if (ctx.state === 'suspended') ctx.resume().catch(() => {});

    const source = ctx.createMediaStreamSource(stream);
    const micAnalyser = ctx.createAnalyser();
    micAnalyser.fftSize = 256;
    source.connect(micAnalyser);

    const outBus = ctx.createGain();
    const outAnalyser = ctx.createAnalyser();
    outAnalyser.fftSize = 256;
    outBus.connect(outAnalyser);
    outAnalyser.connect(ctx.destination);
    x.micAnalyser = micAnalyser;
    x.outAnalyser = outAnalyser;
    x.nodes = new Set();
    let nextPlayTime = 0;

    const processor = ctx.createScriptProcessor(4096, 1, 1);
    x.processor = processor;
    source.connect(processor);
    processor.connect(ctx.destination);

    set('connecting');
    const socket = new WebSocket(`${WS_BASE}?lang=${encodeURIComponent(language)}`);
    socket.binaryType = 'arraybuffer';
    x.socket = socket;
    let opened = false;

    processor.onaudioprocess = (e) => {
      if (socket.readyState !== WebSocket.OPEN) return;
      const input = e.inputBuffer.getChannelData(0);
      const pcm = new Int16Array(input.length);
      for (let i = 0; i < input.length; i++) {
        const s = Math.max(-1, Math.min(1, input[i]));
        pcm[i] = s < 0 ? s * 0x8000 : s * 0x7fff;
      }
      try { socket.send(pcm.buffer); } catch { /* socket closing */ }
    };

    const stopPlayback = () => {
      x.nodes.forEach((n) => { try { n.stop(); n.disconnect(); } catch { /* already stopped */ } });
      x.nodes.clear();
      nextPlayTime = 0;
    };

    socket.onopen = () => {
      opened = true;
      set('listening');
      const t0 = Date.now();
      x.timer = setInterval(() => setSeconds(Math.floor((Date.now() - t0) / 1000)), 1000);
    };

    socket.onmessage = (event) => {
      if (typeof event.data === 'string') {
        if (event.data === 'clear') {
          stopPlayback();
          if (statusRef.current === 'speaking') set('listening');
        }
        return;
      }
      if (!(event.data instanceof ArrayBuffer)) return;
      const pcm = new Int16Array(event.data);
      if (!pcm.length) return;
      const buf = ctx.createBuffer(1, pcm.length, SAMPLE_RATE);
      const ch = buf.getChannelData(0);
      for (let i = 0; i < pcm.length; i++) ch[i] = Math.max(-1, Math.min(1, pcm[i] / 32767));

      const node = ctx.createBufferSource();
      node.buffer = buf;
      node.connect(outBus);
      const now = ctx.currentTime;
      const at = nextPlayTime > now ? nextPlayTime : now + 0.05;
      node.start(at);
      nextPlayTime = at + buf.duration;
      x.nodes.add(node);
      if (statusRef.current === 'listening') set('speaking');
      node.onended = () => {
        x.nodes.delete(node);
        if (x.nodes.size === 0 && statusRef.current === 'speaking') set('listening');
      };
    };

    socket.onerror = () => {
      if (!opened) { teardown(); set('error'); }
    };

    socket.onclose = () => {
      teardown();
      set(opened ? 'ended' : 'error');
    };
  }, [language, set, teardown]);

  const toggleMute = useCallback(() => {
    const track = r.current.stream?.getAudioTracks()[0];
    if (!track) return;
    track.enabled = !track.enabled;
    setMuted(!track.enabled);
  }, []);

  // 0..1 levels for the mic and the bot voice; read inside requestAnimationFrame, never stored in state.
  const levelsBuf = useRef(null);
  const getLevels = useCallback(() => {
    const { micAnalyser, outAnalyser } = r.current;
    const read = (a) => {
      if (!a) return 0;
      if (!levelsBuf.current || levelsBuf.current.length !== a.fftSize) levelsBuf.current = new Uint8Array(a.fftSize);
      a.getByteTimeDomainData(levelsBuf.current);
      let sum = 0;
      for (let i = 0; i < levelsBuf.current.length; i++) {
        const v = (levelsBuf.current[i] - 128) / 128;
        sum += v * v;
      }
      return Math.min(1, Math.sqrt(sum / levelsBuf.current.length) * 3);
    };
    return { mic: read(micAnalyser), bot: read(outAnalyser) };
  }, []);

  useEffect(() => teardown, [teardown]);

  return { status, muted, seconds, start, end, toggleMute, getLevels };
}
