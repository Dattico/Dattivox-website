import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { CheckCircleFilled } from '@ant-design/icons';
import { useVoiceDemo } from '../../hooks/useVoiceDemo';
import { Telephone, handsetSVG, reduceMotion } from './telephone';
import './CinematicHero.css';

// Concept A hero: a grey silent-film opening (she is overwhelmed, the red phone rings),
// the brand's purple curve sweeps in (she is calm), and picking up the red phone starts
// the real voice demo right here while the purple floods the hero.

const LIVE = ['requesting-mic', 'connecting', 'listening', 'speaking'];
const FAILED = ['error', 'mic-denied'];

const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t) => 1 - Math.pow(1 - t, 3);
const fmt = (s) => `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;

const splitHeadline = (text) => {
  const w = text.split(' ');
  const cut = Math.max(1, Math.floor(w.length / 2));
  return [w.slice(0, cut).join(' '), w.slice(cut).join(' ')];
};

export default function CinematicHero({ t, language, onContact }) {
  const heroRef = useRef(null);
  const copyRef = useRef(null);
  const coffeeRef = useRef(null);
  const colourRef = useRef(null);
  const purpleRef = useRef(null);
  const edgeRefs = { sweepGlow: useRef(null), sweepLine: useRef(null), edgeLine: useRef(null), edgeLav: useRef(null) };
  const phoneRef = useRef(null);
  const shadowRef = useRef(null);
  const hitRef = useRef(null);
  const inviteRef = useRef(null);
  const cableRefs = [useRef(null), useRef(null)];
  const waveRef = useRef(null);
  const endBtnRef = useRef(null);
  const againBtnRef = useRef(null);
  const retryBtnRef = useRef(null);

  const api = useRef({}); // imperative helpers set up in the effect (flood, pickPose, tel, finishStory)

  const [scene, setScene] = useState(1);
  const [landed, setLanded] = useState(false);
  const [pressure, setPressure] = useState('');
  const [view, setView] = useState('idle'); // idle | live | after | failed
  const [flooded, setFlooded] = useState(false);

  const call = useVoiceDemo(language);
  const { status, start, end, getLevels } = call;

  // ── the curve, the story and the telephone (imperative; no React state per frame) ──
  useLayoutEffect(() => {
    const hero = heroRef.current;
    const W = () => hero.clientWidth;
    const H = () => hero.clientHeight;
    const mobile = () => window.innerWidth <= 760;
    const tablet = () => W() <= 1100;
    const band = () => (mobile() ? 68 : Math.round(Math.min(84, Math.max(64, H() * 0.09))));
    const hdr = () => document.querySelector('.top-header')?.offsetHeight || 0;
    const setVars = () => {
      hero.style.setProperty('--band', band() + 'px');
      hero.style.setProperty('--hdr', hdr() + 'px');
    };
    setVars();

    // Curve from the brochure (page 4), as fractions of the hero; purple lives to its right.
    const curve = () => {
      const w = W(), hb = H() - band();
      let f;
      if (mobile()) f = [-0.05, 1, 0.35, 0.86, 0.7, 0.7, 1.05, 0.56];
      else if (tablet()) f = [0.3, 1, 0.5, 0.78, 0.72, 0.52, 1.04, 0.3];
      else f = [0.4, 1, 0.57, 0.6, 0.75, 0.24, 1.12, 0.02];
      return f.map((v, i) => (i % 2 ? v * hb : v * w));
    };
    const curveD = (dx) => {
      const c = curve();
      return `M${c[0] + dx} ${c[1]} C${c[2] + dx} ${c[3]} ${c[4] + dx} ${c[5]} ${c[6] + dx} ${c[7]}`;
    };
    const regionD = (dx) => {
      const c = curve(), h = H(), far = Math.max(W(), c[0] + dx, c[6] + dx) + 60;
      return `path("M${c[0] + dx} ${h} L${c[0] + dx} ${c[1]} C${c[2] + dx} ${c[3]} ${c[4] + dx} ${c[5]} ${c[6] + dx} ${c[7]} L${far} ${c[7]} L${far} ${h} Z")`;
    };

    const edge = { sweep: W() * 1.2, purple: W() * 1.2 }; // both start fully off to the right
    let sweepDone = false;
    const paint = () => {
      colourRef.current.style.clipPath = sweepDone ? 'none' : regionD(edge.sweep);
      purpleRef.current.style.clipPath = regionD(edge.purple);
      const off = W() * 1.1;
      const sd = sweepDone ? '' : curveD(edge.sweep);
      edgeRefs.sweepLine.current.setAttribute('d', sd);
      edgeRefs.sweepGlow.current.setAttribute('d', sd);
      edgeRefs.edgeLine.current.setAttribute('d', edge.purple < -off ? '' : curveD(edge.purple));
      edgeRefs.edgeLav.current.setAttribute('d', edge.purple < -off ? '' : curveD(edge.purple + 12));
    };
    const tweens = {};
    const tween = (key, to, ms, ease, done) => {
      if (reduceMotion()) ms = 1;
      const from = edge[key], t0 = performance.now(), id = {};
      tweens[key] = id;
      const step = (now) => {
        if (tweens[key] !== id) return;
        const p = Math.min(1, (now - t0) / ms);
        edge[key] = from + (to - from) * ease(p);
        paint();
        if (p < 1) requestAnimationFrame(step); else done?.();
      };
      requestAnimationFrame(step);
    };
    paint();

    // telephone
    phoneRef.current.innerHTML = handsetSVG('dvxh');
    const rect = (el) => {
      const r = el.getBoundingClientRect(), h = hero.getBoundingClientRect();
      return { l: r.left - h.left, t: r.top - h.top, r: r.right - h.left, b: r.bottom - h.top };
    };
    const size = () => {
      const w0 = window.innerWidth;
      let w;
      if (mobile()) w = Math.min(250, Math.max(200, w0 * 0.58));
      else if (w0 <= 1100) w = Math.min(380, Math.max(320, w0 * 0.36));
      else w = Math.min(480, Math.max(380, w0 * 0.3));
      return { w, h: (w * 260) / 600 };
    };
    const applySize = () => {
      const s = size();
      phoneRef.current.style.width = s.w + 'px';
      phoneRef.current.style.height = s.h + 'px';
      hero.style.setProperty('--pw', s.w + 'px');
    };
    applySize();
    const copyBottom = () => rect(copyRef.current).b;
    const bounds = () => {
      const s = size(), c = rect(coffeeRef.current), rowTop = H() - band();
      const minY = copyBottom() + s.h * 0.5 + (mobile() ? 24 : 28);
      const maxY = tablet() ? Math.max(minY, c.t - s.h * 0.2) : rowTop - s.h * 0.5 - 16;
      return {
        minX: Math.max(s.w * 0.5 + 16, rect(copyRef.current).l + s.w * 0.5 - 20),
        maxX: Math.min(W() - s.w * 0.5 - 16, Math.max(s.w * 0.5 + 16, c.l - s.w * 0.25)),
        minY,
        maxY: Math.max(minY, maxY),
      };
    };
    const rest = () => {
      const s = size(), c = rect(coffeeRef.current), b = bounds();
      // the phone is the call button, so it rests close under the subhead
      if (tablet()) return { x: Math.max(b.minX, Math.min(b.maxX, c.l + s.w * 0.12)), y: b.minY + (Math.max(b.minY, Math.min(b.maxY, c.t - s.h * 0.32)) - b.minY) * 0.45, r: -6 };
      return { x: b.maxX, y: b.minY + (b.maxY - b.minY) * 0.4, r: -8 };
    };
    const tel = new Telephone({
      el: phoneRef.current, hit: hitRef.current, area: hero, shadow: shadowRef.current,
      rest, bounds, size, offsetX: -30, offsetY: 70,
      cable: {
        paths: cableRefs.map((r) => r.current), coils: 30, radius: 8, sag: 60,
        port: () => (tablet() ? { x: 0.17, y: 0.83 } : { x: 0.83, y: 0.83 }),
        anchor: () => (tablet() ? { x: -40, y: rest().y + size().h * 1.7 } : { x: W() * 0.58, y: H() + 40 }),
      },
      onFrame: (tl) => {
        const s = size();
        let ix = tl.x.value - s.w * 0.42, iy = tl.y.value - s.h * 0.5 - 26;
        if (mobile()) { ix = Math.max(16, tl.x.value - s.w * 0.45); iy = tl.y.value - s.h * 0.5 - 30; }
        inviteRef.current.style.transform = `translate3d(${ix.toFixed(1)}px,${iy.toFixed(1)}px,0)`;
      },
    });

    const pickPose = () => {
      const s = size(), b = bounds(), r0 = rest();
      if (tablet()) return { x: r0.x, y: Math.min(b.maxY, r0.y + 10), r: -16, s: 1.02 };
      return { x: b.maxX - s.w * 0.12, y: (b.minY + b.maxY) / 2 + 10, r: -22, s: 1.05 };
    };
    const flood = (on) => tween('purple', on ? -W() * 1.15 : 0, on ? 1100 : 900, on ? easeInOut : easeOut);

    // the story: grey film → the purple sweeps in → coffee. Plays once; any input skips it.
    const timers = [];
    let storyDone = false;
    const at = (ms, fn) => timers.push(setTimeout(fn, ms));
    const finishStory = () => {
      if (storyDone) return;
      storyDone = true;
      timers.forEach(clearTimeout);
      tweens.sweep = tweens.purple = null;
      edge.purple = 0; sweepDone = true; paint();
      setPressure('off'); setScene(3); setLanded(true);
    };
    const skip = () => { if (!storyDone) finishStory(); };
    const skipEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart'];
    if (reduceMotion()) finishStory();
    else {
      at(150, () => setPressure('on'));
      [300, 950, 1600].forEach((ms) => at(ms, () => tel.ring()));
      at(1700, () => setPressure('off'));               // the pressure line leaves first…
      at(2150, () => setLanded(true));                   // …then the answer lands, never on top of it
      at(2700, () => {                                   // the turn
        setScene(2);
        tween('purple', 0, 1500, easeInOut);
        tween('sweep', -W() * 1.15, 2100, easeInOut, () => { sweepDone = true; paint(); });
      });
      at(5000, () => setScene(3));                       // peace
      at(5900, () => { storyDone = true; });
      skipEvents.forEach((ev) => window.addEventListener(ev, skip, { once: true, passive: true }));
    }

    const onResize = () => { setVars(); applySize(); paint(); tel.relayout(); };
    window.addEventListener('resize', onResize);
    const ro = 'ResizeObserver' in window ? new ResizeObserver(() => tel.relayout()) : null;
    ro?.observe(copyRef.current);
    document.fonts?.ready.then(() => { setVars(); tel.relayout(); });

    api.current = { tel, flood, pickPose, finishStory, W };
    return () => {
      timers.forEach(clearTimeout);
      Object.keys(tweens).forEach((k) => { tweens[k] = null; });
      skipEvents.forEach((ev) => window.removeEventListener(ev, skip));
      window.removeEventListener('resize', onResize);
      ro?.disconnect();
      tel.destroy();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // ── the call ──
  const pickUp = useCallback(() => {
    if (LIVE.includes(status)) return;
    const a = api.current;
    a.finishStory?.();
    setView('live');
    setFlooded(true);
    a.flood?.(true);
    a.tel?.pickUp(a.pickPose());
    start();
  }, [status, start]);

  const hangUp = useCallback(() => end(), [end]);

  // Real call events drive the page: ended → "one less call", failure → message + retry.
  useEffect(() => {
    const a = api.current;
    if (status === 'ended' || FAILED.includes(status)) {
      if (view !== 'live') return;
      setFlooded(false);
      a.flood?.(false);
      a.tel?.putDown();
      setView(status === 'ended' ? 'after' : 'failed');
    }
  }, [status, view]);

  useEffect(() => {
    if (view === 'live') endBtnRef.current?.focus({ preventScroll: true });
    if (view === 'after') againBtnRef.current?.focus({ preventScroll: true });
    if (view === 'failed') retryBtnRef.current?.focus({ preventScroll: true });
  }, [view]);

  // small waveform from the real audio levels
  useEffect(() => {
    if (view !== 'live') return undefined;
    const cv = waveRef.current;
    const ctx = cv.getContext('2d');
    const levels = new Array(40).fill(0);
    let raf;
    const draw = () => {
      const { mic, bot } = getLevels();
      levels.push(Math.max(bot, mic * 0.6)); levels.shift();
      ctx.clearRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = '#FAF7F2';
      const bw = cv.width / levels.length;
      levels.forEach((l, i) => {
        const h = Math.max(2, l * cv.height * 0.9);
        ctx.fillRect(i * bw + 1, (cv.height - h) / 2, Math.max(1.5, bw - 3), h);
      });
      raf = requestAnimationFrame(draw);
    };
    draw();
    return () => cancelAnimationFrame(raf);
  }, [view, getLevels]);

  const [l1, l2] = splitHeadline(t('brand.hero.headline'));
  const statusText = (s) => t(`brand.hero.states.${s}`);

  const cls = [
    'dvx-hero', `scene-${scene}`, landed && 'landed', flooded && 'flooded',
    view === 'live' && 'on-call', view === 'after' && 'after', view === 'failed' && 'failed',
  ].filter(Boolean).join(' ');

  return (
    <section className={cls} ref={heroRef} aria-labelledby="dvx-hero-title">
      {/* World 1: the old film */}
      <div className="dvx-film" aria-hidden="true">
        <img className="dvx-w-over" src="/hero/woman-overwhelmed.webp" alt="" />
        <svg className="dvx-grain"><filter id="dvxgr"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" stitchTiles="stitch" /><feColorMatrix type="saturate" values="0" /></filter><rect width="100%" height="100%" filter="url(#dvxgr)" /></svg>
        <div className="dvx-scratch" style={{ left: '22%' }} />
        <div className="dvx-scratch" style={{ left: '61%', animationDelay: '2.2s' }} />
        <div className="dvx-flicker" />
        <div className="dvx-vignette" />
      </div>

      {/* World 2: colour, revealed by the sweep */}
      <div className="dvx-colour" ref={colourRef}>
        <div className="dvx-purple" ref={purpleRef}>
          <div className="dvx-pf-light" />
          <div className="dvx-pf-deep" />
          <img className="dvx-woman dvx-w-happy" src="/hero/woman-happy.webp" alt="" />
          <img className="dvx-woman dvx-w-coffee" ref={coffeeRef} src="/hero/woman-coffee.webp" alt="" />
        </div>
      </div>
      <svg className="dvx-edges" aria-hidden="true">
        <path ref={edgeRefs.sweepGlow} stroke="#C9B8F2" strokeWidth="18" strokeOpacity=".35" />
        <path ref={edgeRefs.sweepLine} stroke="#FFFFFF" strokeWidth="5" />
        <path ref={edgeRefs.edgeLine} stroke="#FFFFFF" strokeWidth="4" />
        <path ref={edgeRefs.edgeLav} stroke="#C9B8F2" strokeWidth="1.5" />
      </svg>

      <div className="dvx-copy" ref={copyRef}>
        <p className={`dvx-pressure ${pressure}`} aria-hidden="true">{t('brand.hero.pressure')}</p>
        <h1 id="dvx-hero-title" className="dvx-h1">
          <span className="dvx-l dvx-l1">{l1}</span>{' '}
          <span className="dvx-l dvx-l2">{l2}</span>
        </h1>

        <div className="dvx-stack">
          <div className="dvx-below" aria-hidden={view !== 'idle'}>
            <p className="dvx-sub">{t('brand.hero.subhead')}</p>
          </div>

          <div className="dvx-call" aria-hidden={view === 'idle'}>
            {view === 'live' && (
              <>
                <p className="dvx-status" aria-live="polite">{statusText(LIVE.includes(status) ? status : 'connecting')}</p>
                <div className="dvx-meta">
                  <span>{fmt(call.seconds)}</span>
                  <canvas ref={waveRef} width="240" height="48" aria-hidden="true" />
                  <span>{language.toUpperCase()}</span>
                </div>
                <div className="dvx-controls">
                  <button className="dvx-btn dvx-btn-line" aria-pressed={call.muted} onClick={call.toggleMute}>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><rect x="9" y="3" width="6" height="12" rx="3" /><path d="M5 11a7 7 0 0 0 14 0M12 18v3" /></svg>
                    {call.muted ? t('brand.hero.unmute') : t('brand.hero.mute')}
                  </button>
                  <button className="dvx-btn dvx-btn-ink" ref={endBtnRef} onClick={hangUp}>{t('brand.hero.end')}</button>
                </div>
                <span className="dvx-tag">{t('brand.hero.liveNote')}</span>
              </>
            )}
            {view === 'after' && (
              <div className="dvx-after">
                <h2>{t('brand.hero.after1')}</h2>
                <p>{t('brand.hero.after2')}</p>
                <div className="dvx-acts">
                  <button className="dvx-link" onClick={onContact}>{t('brand.hero.discover')}</button>
                  <button className="dvx-btn dvx-btn-line" ref={againBtnRef} onClick={pickUp}>{t('brand.hero.again')}</button>
                </div>
              </div>
            )}
            {view === 'failed' && (
              <div className="dvx-after">
                <p className="dvx-status" role="alert">{statusText(status)}</p>
                <div className="dvx-acts">
                  <button className="dvx-btn dvx-btn-ink" ref={retryBtnRef} onClick={pickUp}>{t('brand.hero.retry')}</button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* the red telephone: the only colour in the grey */}
      <svg className="dvx-cable" aria-hidden="true">
        <path ref={cableRefs[0]} fill="none" stroke="#6E0610" strokeWidth="5" strokeLinejoin="round" />
        <path ref={cableRefs[1]} fill="none" stroke="#FF6A5E" strokeWidth="1.4" strokeOpacity=".55" transform="translate(-1,-1.5)" />
      </svg>
      <div className="dvx-phone-shadow" ref={shadowRef} />
      <button className="dvx-hit" ref={hitRef} onClick={pickUp} aria-label={t('brand.hero.pickupAria')} disabled={view === 'live'} />
      <div className="dvx-phone-layer" aria-hidden="true"><div className="dvx-phone" ref={phoneRef} /></div>
      <div className="dvx-invite" ref={inviteRef} aria-hidden="true">{t('brand.hero.pickup')}</div>

      {/* paper band: the promises */}
      <div className="dvx-band">
        <span><CheckCircleFilled /> {t('brand.hero.checkAvailable')}</span>
        <span><CheckCircleFilled /> {t('brand.hero.checkMultilingual')}</span>
        <span><CheckCircleFilled /> {t('brand.hero.checkIntegrates')}</span>
      </div>
    </section>
  );
}
