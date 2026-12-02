// The red telephone: spring physics, cursor follow, ring impulse, pick-up pose and coiled cable.
// No React state: everything runs in requestAnimationFrame and writes transforms directly.
// Ported from the Concept A prototype (dvx-core.js).

const mq = (q) => typeof window !== 'undefined' && window.matchMedia && window.matchMedia(q).matches;
export const reduceMotion = () => mq('(prefers-reduced-motion: reduce)');
export const finePointer = () => mq('(hover: hover) and (pointer: fine)');

export class Spring {
  constructor(value, { stiffness = 170, damping = 22, mass = 1 } = {}) {
    this.value = value; this.target = value; this.velocity = 0;
    this.stiffness = stiffness; this.damping = damping; this.mass = mass;
  }
  step(dt) {
    const steps = Math.max(1, Math.ceil(dt / (1 / 240)));
    const h = dt / steps;
    for (let i = 0; i < steps; i++) {
      const force = -this.stiffness * (this.value - this.target) - this.damping * this.velocity;
      this.velocity += (force / this.mass) * h;
      this.value += this.velocity * h;
    }
  }
  settled() { return Math.abs(this.value - this.target) < 0.05 && Math.abs(this.velocity) < 0.05; }
  set(v) { this.value = this.target = v; this.velocity = 0; }
}

// Placeholder handset (viewBox 0 0 600 260) until the real red handset asset exists.
// A classic desk-phone receiver: slim arched handle, earpiece left, mouthpiece right, satin red finish.
const BODY = 'M44 204 C34 170 40 128 78 110 C96 102 112 98 128 94 C200 50 400 50 472 94 C488 98 504 102 522 110 C560 128 566 170 556 204 L444 204 C438 184 430 168 414 156 C360 116 240 116 186 156 C170 168 162 184 156 204 Z';
export function handsetSVG(uid = 'h') {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 260" aria-hidden="true" focusable="false"><defs>
<linearGradient id="${uid}Body" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0483C"/><stop offset=".35" stop-color="#D3171D"/><stop offset=".75" stop-color="#9C0C14"/><stop offset="1" stop-color="#6A060C"/></linearGradient>
<linearGradient id="${uid}Side" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".18" stop-color="#000" stop-opacity="0"/><stop offset=".82" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".28"/></linearGradient>
<linearGradient id="${uid}Face" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8E0A12"/><stop offset="1" stop-color="#4A0309"/></linearGradient>
<filter id="${uid}Soft" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="5"/></filter>
<filter id="${uid}Fine" x="-10%" y="-30%" width="120%" height="160%"><feGaussianBlur stdDeviation="1.4"/></filter>
<clipPath id="${uid}Clip"><path d="${BODY}"/></clipPath></defs>
<path d="${BODY}" fill="url(#${uid}Body)"/>
<g clip-path="url(#${uid}Clip)">
<rect width="600" height="260" fill="url(#${uid}Side)"/>
<path d="M60 150 C70 120 100 104 140 98 C210 60 390 60 460 98 C500 104 530 120 540 150" fill="none" stroke="#FFD9D4" stroke-width="22" stroke-opacity=".38" filter="url(#${uid}Soft)"/>
<path d="M150 92 C220 62 380 62 450 92" fill="none" stroke="#fff" stroke-width="3" stroke-linecap="round" stroke-opacity=".8" filter="url(#${uid}Fine)"/>
<path d="M190 162 C246 126 354 126 410 162" fill="none" stroke="#3A0206" stroke-width="10" stroke-opacity=".45" filter="url(#${uid}Soft)"/>
<path d="M40 196 L160 196 M440 196 L560 196" stroke="#3A0206" stroke-width="10" stroke-opacity=".35" filter="url(#${uid}Soft)"/>
</g>
<ellipse cx="100" cy="205" rx="56" ry="11" fill="url(#${uid}Face)"/><ellipse cx="500" cy="205" rx="56" ry="11" fill="url(#${uid}Face)"/>
<ellipse cx="100" cy="204" rx="56" ry="11" fill="none" stroke="#FF7A6E" stroke-opacity=".45" stroke-width="1.5"/><ellipse cx="500" cy="204" rx="56" ry="11" fill="none" stroke="#FF7A6E" stroke-opacity=".45" stroke-width="1.5"/>
<g fill="#2A0105" opacity=".75"><circle cx="100.0" cy="205.0" r="2.3"/><circle cx="116.0" cy="205.0" r="2.3"/><circle cx="111.3" cy="207.4" r="2.3"/><circle cx="100.0" cy="208.4" r="2.3"/><circle cx="88.7" cy="207.4" r="2.3"/><circle cx="84.0" cy="205.0" r="2.3"/><circle cx="88.7" cy="202.6" r="2.3"/><circle cx="100.0" cy="201.6" r="2.3"/><circle cx="111.3" cy="202.6" r="2.3"/><circle cx="132.0" cy="205.0" r="2.3"/><circle cx="128.8" cy="208.0" r="2.3"/><circle cx="120.0" cy="210.3" r="2.3"/><circle cx="107.1" cy="211.6" r="2.3"/><circle cx="92.9" cy="211.6" r="2.3"/><circle cx="80.0" cy="210.3" r="2.3"/><circle cx="71.2" cy="208.0" r="2.3"/><circle cx="68.0" cy="205.0" r="2.3"/><circle cx="71.2" cy="202.0" r="2.3"/><circle cx="80.0" cy="199.7" r="2.3"/><circle cx="92.9" cy="198.4" r="2.3"/><circle cx="107.1" cy="198.4" r="2.3"/><circle cx="120.0" cy="199.7" r="2.3"/><circle cx="128.8" cy="202.0" r="2.3"/><circle cx="500.0" cy="205.0" r="2.3"/><circle cx="516.0" cy="205.0" r="2.3"/><circle cx="511.3" cy="207.4" r="2.3"/><circle cx="500.0" cy="208.4" r="2.3"/><circle cx="488.7" cy="207.4" r="2.3"/><circle cx="484.0" cy="205.0" r="2.3"/><circle cx="488.7" cy="202.6" r="2.3"/><circle cx="500.0" cy="201.6" r="2.3"/><circle cx="511.3" cy="202.6" r="2.3"/><circle cx="532.0" cy="205.0" r="2.3"/><circle cx="528.8" cy="208.0" r="2.3"/><circle cx="520.0" cy="210.3" r="2.3"/><circle cx="507.1" cy="211.6" r="2.3"/><circle cx="492.9" cy="211.6" r="2.3"/><circle cx="480.0" cy="210.3" r="2.3"/><circle cx="471.2" cy="208.0" r="2.3"/><circle cx="468.0" cy="205.0" r="2.3"/><circle cx="471.2" cy="202.0" r="2.3"/><circle cx="480.0" cy="199.7" r="2.3"/><circle cx="492.9" cy="198.4" r="2.3"/><circle cx="507.1" cy="198.4" r="2.3"/><circle cx="520.0" cy="199.7" r="2.3"/><circle cx="528.8" cy="202.0" r="2.3"/></g>
</svg>`;
  // Drawn once as an image: the browser rasterises it a single time and then only moves the bitmap,
  // instead of re-running the blur filters on every animation frame.
  return `<img src="data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}" alt="" draggable="false" decoding="async" />`;
}

// Coiled cable between a moving point and a fixed anchor (px).
export function coilPath(ax, ay, bx, by, { coils = 26, radius = 9, sag = 120 } = {}) {
  const cx = (ax + bx) / 2, cy = Math.max(ay, by) + sag;
  const n = coils * 6;
  let d = '';
  for (let i = 0; i <= n; i++) {
    const t = i / n;
    let x = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * cx + t * t * bx;
    let y = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * cy + t * t * by;
    const tx = 2 * (1 - t) * (cx - ax) + 2 * t * (bx - cx), ty = 2 * (1 - t) * (cy - ay) + 2 * t * (by - cy);
    const len = Math.hypot(tx, ty) || 1, nx = -ty / len, ny = tx / len;
    const a = t * coils * Math.PI * 2;
    const off = Math.sin(a) * radius, along = Math.cos(a) * radius * 0.45;
    x += nx * off + (tx / len) * along; y += ny * off + (ty / len) * along;
    d += (i ? 'L' : 'M') + x.toFixed(1) + ' ' + y.toFixed(1);
  }
  return d;
}

/* opts: el, hit, area, shadow, rest(), bounds(), size(), offsetX, offsetY, cable {path, anchor(), port, coils, radius, sag}, onFrame(now) */
export class Telephone {
  constructor(o) {
    this.o = o;
    this.x = new Spring(0, { stiffness: 120, damping: 17 });
    this.y = new Spring(0, { stiffness: 120, damping: 17 });
    this.r = new Spring(0, { stiffness: 140, damping: 14 });
    this.s = new Spring(1, { stiffness: 200, damping: 20 });
    this.mode = 'rest';
    this.reduce = reduceMotion();
    this.following = finePointer() && !this.reduce;
    this.running = false;
    this.visible = true;
    this.timers = [];
    const p = o.rest();
    this.x.set(p.x); this.y.set(p.y); this.r.set(p.r || 0);

    this._move = (e) => {
      if (!this.following || this.mode === 'picked' || e.pointerType !== 'mouse') return;
      const rect = o.area.getBoundingClientRect();
      const b = o.bounds();
      this.x.target = Math.min(b.maxX, Math.max(b.minX, e.clientX - rect.left + (o.offsetX ?? -40)));
      this.y.target = Math.min(b.maxY, Math.max(b.minY, e.clientY - rect.top + (o.offsetY ?? 60)));
      this.mode = 'follow';
      this.wake();
    };
    this._leave = () => {
      if (this.mode === 'picked') return;
      this.mode = 'rest';
      const r = o.rest();
      this.x.target = r.x; this.y.target = r.y; this.r.target = r.r || 0;
      this.wake();
    };
    o.area.addEventListener('pointermove', this._move, { passive: true });
    o.area.addEventListener('pointerleave', this._leave);
    if ('IntersectionObserver' in window) {
      this._io = new IntersectionObserver((es) => { this.visible = es[0].isIntersecting; if (this.visible) this.wake(); });
      this._io.observe(o.area);
    }
    this.render(performance.now());
    this.wake();
  }
  relayout() {
    if (this.mode === 'picked') return;
    const r = this.o.rest();
    if (this.mode === 'rest') { this.x.set(r.x); this.y.set(r.y); this.r.set(r.r || 0); }
    this.render(performance.now());
    this.wake();
  }
  wake() {
    if (this.running || !this.visible || this.destroyed) return;
    this.running = true;
    let last = performance.now();
    const loop = (now) => {
      if (this.destroyed) { this.running = false; return; }
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      this.tick(dt, now);
      const idle = this.x.settled() && this.y.settled() && this.r.settled() && this.s.settled();
      if (!this.visible || idle) { this.running = false; return; }
      this.raf = requestAnimationFrame(loop);
    };
    this.raf = requestAnimationFrame(loop);
  }
  tick(dt, now) {
    if (this.mode === 'follow') {
      this.r.target = Math.max(-14, Math.min(14, -this.x.velocity * 0.018)) + (this.o.rest().r || 0) * 0.4;
      this.s.target = 1.04;
    } else if (this.mode === 'rest') {
      this.s.target = 1;
    }
    this.x.step(dt); this.y.step(dt); this.r.step(dt); this.s.step(dt);
    this.render(now);
  }
  render(now) {
    const o = this.o, sz = o.size();
    const float = 0, floatR = 0; // no idle bob: a still phone lets the animation loop stop
    const x = this.x.value - sz.w / 2, y = this.y.value - sz.h / 2 + float;
    o.el.style.transform = `translate3d(${x.toFixed(2)}px,${y.toFixed(2)}px,0) rotate(${(this.r.value + floatR).toFixed(2)}deg) scale(${this.s.value.toFixed(4)})`;
    if (o.shadow) {
      const lift = (this.s.value - 1) * 400 + (this.mode === 'picked' ? 30 : 0);
      o.shadow.style.transform = `translate3d(${(x + 30 + lift * 0.4).toFixed(1)}px,${(y + sz.h * 0.62 + 24 + lift).toFixed(1)}px,0) scale(${(1 + lift * 0.004).toFixed(3)})`;
      o.shadow.style.opacity = String(Math.max(0.15, 0.55 - lift * 0.006));
    }
    if (o.hit) {
      o.hit.style.transform = `translate3d(${x.toFixed(1)}px,${y.toFixed(1)}px,0)`;
      o.hit.style.width = sz.w + 'px'; o.hit.style.height = sz.h + 'px';
    }
    if (o.cable) {
      const port = o.cable.port();
      const rad = ((this.r.value + floatR) * Math.PI) / 180, s = this.s.value;
      const lx = (port.x - 0.5) * sz.w * s, ly = (port.y - 0.5) * sz.h * s;
      const px = this.x.value + lx * Math.cos(rad) - ly * Math.sin(rad);
      const py = this.y.value + float + lx * Math.sin(rad) + ly * Math.cos(rad);
      const a = o.cable.anchor();
      const key = `${px.toFixed(1)},${py.toFixed(1)},${a.x.toFixed(0)},${a.y.toFixed(0)}`;
      if (key !== this._cableKey) {
        this._cableKey = key;
        const d = coilPath(px, py, a.x, a.y, o.cable);
        o.cable.paths.forEach((p) => p.setAttribute('d', d));
      }
    }
    o.onFrame?.(this);
  }
  pickUp(pose) {
    this.mode = 'picked';
    this.x.stiffness = this.y.stiffness = 90; this.x.damping = this.y.damping = 16;
    this.x.target = pose.x; this.y.target = pose.y; this.r.target = pose.r; this.s.target = pose.s || 1;
    this.wake();
  }
  putDown() {
    this.x.stiffness = this.y.stiffness = 120; this.x.damping = this.y.damping = 17;
    this.mode = 'rest';
    const p = this.o.rest();
    this.x.target = p.x; this.y.target = p.y; this.r.target = p.r || 0; this.s.target = 1;
    this.wake();
  }
  ring() {
    if (this.reduce || this.mode === 'picked') return;
    this.r.velocity += 260;
    this.timers.push(setTimeout(() => { this.r.velocity -= 420; this.wake(); }, 70));
    this.timers.push(setTimeout(() => { this.r.velocity += 300; this.wake(); }, 150));
    this.wake();
  }
  destroy() {
    this.destroyed = true;
    cancelAnimationFrame(this.raf);
    this.timers.forEach(clearTimeout);
    this.o.area.removeEventListener('pointermove', this._move);
    this.o.area.removeEventListener('pointerleave', this._leave);
    this._io?.disconnect();
  }
}
