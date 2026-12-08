/* Monsoon Tigers — shared engine for the Srikurmam and Rameswaram embeds.
   WebGL image stage (swirl, ripples, rising water, zoom-walk, storm),
   Web Audio (looped recordings + synthesized bells / noise), droplet overlay,
   chapter navigation. No dependencies. */

/* ---------------- WebGL stage ---------------- */
const VERT = `attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}`;
const FRAG = `precision highp float;varying vec2 v;
uniform sampler2D tA,tB;uniform vec2 res,imgA,imgB;uniform float time,swirl,water,dark,flash,mixB,walk,walkK,shake;
uniform vec2 swirlC,zc,focA,focB;uniform vec3 rip[8];uniform vec3 spot;
vec2 cover(vec2 uv,vec2 img,vec2 f){float s=max(res.x/img.x,res.y/img.y);vec2 sz=img*s/res;vec2 h=.5/sz;vec2 c=clamp(vec2(f.x,1.-f.y),h,1.-h);return (uv-.5)/sz+c;}
vec2 mir(vec2 u){return abs(mod(u+1.,2.)-1.);}
vec4 samp(sampler2D t,vec2 img,vec2 f,vec2 uv,float z){vec2 iu=cover(uv,img,f);vec2 c=vec2(zc.x,1.-zc.y);iu=c+(iu-c)/z;iu.y=1.-iu.y;return texture2D(t,mir(iu));}
void main(){
  vec2 uv=v;float asp=res.x/res.y;
  uv+=shake*vec2(sin(time*61.),cos(time*53.))*.006;
  vec2 P=vec2(uv.x*asp,uv.y);
  // swirl (churning)
  vec2 C=vec2(swirlC.x*asp,swirlC.y);vec2 d=P-C;float r=length(d);
  float a=swirl*exp(-r*1.6);float cs=cos(a),sn=sin(a);d=mat2(cs,-sn,sn,cs)*d;P=C+d;
  // ripples
  for(int i=0;i<8;i++){vec3 R=rip[i];if(R.z<0.)continue;float t=time-R.z;if(t<0.||t>4.)continue;
    vec2 rc=vec2(R.x*asp,1.-R.y);vec2 dd=P-rc;float dist=length(dd);float rad=t*.38;
    float w=sin((dist-rad)*70.)*exp(-abs(dist-rad)*22.)*exp(-t*1.1);P+=normalize(dd+1e-5)*w*.014;}
  // water body
  float surf=water*1.08-.04+.012*sin(P.x*9.+time*1.7)+.007*sin(P.x*23.-time*2.6);
  bool under=uv.y<surf;
  if(under){P+=vec2(sin(P.y*30.+time*2.)*.004,cos(P.x*25.+time*1.6)*.004);}
  uv=vec2(P.x/asp,P.y);
  float z=pow(walkK,fract(walk));float z2=pow(walkK,fract(walk)-1.);float wb=smoothstep(.35,1.,fract(walk));
  vec4 colA=samp(tA,imgA,focA,uv,z);
  if(walk>0.){colA=mix(colA,samp(tA,imgA,focA,uv,z2),wb);}
  vec4 col=colA;
  if(mixB>0.){col=mix(col,samp(tB,imgB,focB,uv,1.),mixB);}
  vec3 c=col.rgb;
  if(under){c=mix(c,vec3(.05,.32,.36),.38)*.85;c+=.06*smoothstep(.0,.03,surf-uv.y)*(1.-smoothstep(.03,.2,surf-uv.y));}
  float edge=abs(uv.y-surf);c+=vec3(.75,.95,1.)*smoothstep(.006,.0,edge)*step(.001,water)*.5;
  // storm
  float g=dot(c,vec3(.3,.59,.11));c=mix(c,vec3(g*.55,g*.65,g*.8),dark*.85)*(1.-.55*dark);
  // spotlight
  if(spot.z>0.){vec2 sp=vec2(spot.x*asp,1.-spot.y);float sd=length(vec2(v.x*asp,v.y)-sp);c*=mix(1.,.18,smoothstep(spot.z,spot.z+.06,sd));
    c+=vec3(1.,.8,.4)*.25*smoothstep(.012,.0,abs(sd-spot.z-.01));}
  // vignette
  float vg=smoothstep(1.25,.35,length((v-.5)*vec2(asp*.85,1.)));c*=mix(.55,1.,vg);
  c+=flash;gl_FragColor=vec4(c,1.);}`;

export class Stage {
  constructor(canvas) {
    this.c = canvas;
    const gl = (this.gl = canvas.getContext('webgl', { premultipliedAlpha: false, preserveDrawingBuffer: false }));
    this.ok = !!gl;
    this.u = { swirl: 0, water: 0, dark: 0, flash: 0, mixB: 0, walk: 0, walkK: 1.9, shake: 0, swirlC: [0.5, 0.5], zc: [0.5, 0.5], focA: [0.5, 0.5], focB: [0.5, 0.5], spot: [0, 0, 0] };
    this.rips = Array.from({ length: 8 }, () => [0, 0, -1]);
    this.ri = 0;
    this.t0 = performance.now();
    if (!this.ok) return;
    const sh = (t, s) => { const o = gl.createShader(t); gl.shaderSource(o, s); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
    const pr = (this.pr = gl.createProgram());
    gl.attachShader(pr, sh(gl.VERTEX_SHADER, VERT)); gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FRAG)); gl.linkProgram(pr); gl.useProgram(pr);
    const b = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, b);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW);
    const loc = gl.getAttribLocation(pr, 'p'); gl.enableVertexAttribArray(loc); gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);
    this.L = {}; for (const n of ['tA', 'tB', 'res', 'imgA', 'imgB', 'time', 'swirl', 'water', 'dark', 'flash', 'mixB', 'walk', 'walkK', 'shake', 'swirlC', 'zc', 'focA', 'focB', 'spot', 'rip']) this.L[n] = gl.getUniformLocation(pr, n);
    this.tex = [this.mkTex(), this.mkTex()]; this.sz = [[1, 1], [1, 1]];
    gl.uniform1i(this.L.tA, 0); gl.uniform1i(this.L.tB, 1);
    new ResizeObserver(() => this.resize()).observe(canvas); this.resize();
    const loop = () => { this.draw(); requestAnimationFrame(loop); }; loop();
  }
  mkTex() { const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, 1, 1, 0, gl.RGBA, gl.UNSIGNED_BYTE, new Uint8Array([10, 8, 6, 255]));
    for (const [k, v] of [[gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE], [gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE], [gl.TEXTURE_MIN_FILTER, gl.LINEAR], [gl.TEXTURE_MAG_FILTER, gl.LINEAR]]) gl.texParameteri(gl.TEXTURE_2D, k, v);
    return t; }
  set(slot, img) { if (!this.ok || !img) return; const gl = this.gl; gl.activeTexture(gl.TEXTURE0 + slot); gl.bindTexture(gl.TEXTURE_2D, this.tex[slot]);
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, img); this.sz[slot] = [img.naturalWidth, img.naturalHeight]; }
  resize() { const d = Math.min(devicePixelRatio || 1, 2); this.c.width = this.c.clientWidth * d; this.c.height = this.c.clientHeight * d; }
  now() { return (performance.now() - this.t0) / 1000; }
  ripple(x, y) { this.rips[this.ri] = [x, y, this.now()]; this.ri = (this.ri + 1) % 8; }
  draw() { const gl = this.gl, L = this.L, u = this.u; gl.viewport(0, 0, this.c.width, this.c.height);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.tex[0]); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.tex[1]);
    gl.uniform2f(L.res, this.c.width, this.c.height); gl.uniform2fv(L.imgA, this.sz[0]); gl.uniform2fv(L.imgB, this.sz[1]);
    gl.uniform1f(L.time, this.now());
    for (const k of ['swirl', 'water', 'dark', 'flash', 'mixB', 'walk', 'walkK', 'shake']) gl.uniform1f(L[k], u[k]);
    gl.uniform2fv(L.swirlC, u.swirlC); gl.uniform2fv(L.zc, u.zc); gl.uniform2fv(L.focA, u.focA); gl.uniform2fv(L.focB, u.focB); gl.uniform3fv(L.spot, u.spot); gl.uniform3fv(L.rip, this.rips.flat());
    gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4); }
  /* map an image-space point (0..1) to screen-space (0..1) under object-fit: cover */
  imgToScreen(ix, iy, slot = 0) { const [iw, ih] = this.sz[slot]; const W = this.c.clientWidth, H = this.c.clientHeight;
    const s = Math.max(W / iw, H / ih), sx = (iw * s) / W, sy = (ih * s) / H; const f = slot ? this.u.focB : this.u.focA;
    const cl = (v, h) => Math.min(1 - h, Math.max(h, v)); const cx = cl(f[0], 0.5 / sx), cy = cl(f[1], 0.5 / sy);
    return [(ix - cx) * sx + 0.5, (iy - cy) * sy + 0.5]; }
}

export function loadImg(src) { return new Promise((res) => { const i = new Image(); i.crossOrigin = 'anonymous'; i.onload = () => res(i); i.onerror = () => res(null); i.src = src; }); }

/* tween any numeric property */
export function tween(obj, key, to, ms = 800, ease = (t) => 1 - Math.pow(1 - t, 3)) {
  const from = obj[key], t0 = performance.now();
  obj.__tw = obj.__tw || {}; const id = Symbol(); obj.__tw[key] = id;
  return new Promise((res) => { const step = () => { if (obj.__tw[key] !== id) return res();
    const t = Math.min(1, (performance.now() - t0) / ms); obj[key] = from + (to - from) * ease(t); t < 1 ? requestAnimationFrame(step) : res(); }; step(); });
}
export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/* ---------------- Audio ---------------- */
export class Sound {
  constructor() { this.ctx = null; this.muted = false; this.loops = {}; }
  start() { if (this.ctx) return; const C = window.AudioContext || window.webkitAudioContext; this.ctx = new C();
    this.master = this.ctx.createGain(); this.master.gain.value = 0.9; this.master.connect(this.ctx.destination); }
  mute(m) { this.muted = m; if (this.ctx) this.master.gain.setTargetAtTime(m ? 0 : 0.9, this.ctx.currentTime, 0.1);
    Object.values(this.loops).forEach((l) => l.el && (l.el.muted = m && !l.routed)); }
  loop(name, url) { if (!this.ctx || this.loops[name]) return this.loops[name];
    const el = new Audio(); el.crossOrigin = 'anonymous'; el.loop = true; el.src = url; el.preload = 'auto';
    const g = this.ctx.createGain(); g.gain.value = 0; const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 20000;
    let routed = false; try { const s = this.ctx.createMediaElementSource(el); s.connect(f); routed = true; } catch (e) {}
    f.connect(g); g.connect(this.master);
    const L = { el, g, f, routed, fade: (v, s = 1.5) => { if (!routed) el.volume = Math.max(0, Math.min(1, v)); g.gain.setTargetAtTime(v, this.ctx.currentTime, s / 3); if (v > 0 && el.paused) el.play().catch(() => {}); },
      muffle: (hz, s = 1) => f.frequency.setTargetAtTime(hz, this.ctx.currentTime, s / 3) };
    this.loops[name] = L; return L; }
  noise(name, color = 'brown') { if (!this.ctx) return null; if (this.loops[name]) return this.loops[name];
    const len = this.ctx.sampleRate * 4, buf = this.ctx.createBuffer(1, len, this.ctx.sampleRate), d = buf.getChannelData(0); let last = 0;
    for (let i = 0; i < len; i++) { const w = Math.random() * 2 - 1; if (color === 'brown') { last = (last + 0.02 * w) / 1.02; d[i] = last * 3.5; } else d[i] = w * 0.4; }
    const src = this.ctx.createBufferSource(); src.buffer = buf; src.loop = true;
    const f = this.ctx.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = 400; const g = this.ctx.createGain(); g.gain.value = 0;
    src.connect(f); f.connect(g); g.connect(this.master); src.start();
    const L = { f, g, fade: (v, s = 0.5) => g.gain.setTargetAtTime(v, this.ctx.currentTime, s / 3), muffle: (hz, s = 0.5) => f.frequency.setTargetAtTime(hz, this.ctx.currentTime, s / 3) };
    this.loops[name] = L; return L; }
  /* temple bell: inharmonic partials with long decay */
  bell(freq = 440, vol = 0.25, dur = 4) { if (!this.ctx) return; const t = this.ctx.currentTime;
    [[1, 1], [2.76, 0.5], [5.4, 0.25], [8.93, 0.12], [0.5, 0.35]].forEach(([r, a]) => { const o = this.ctx.createOscillator(), g = this.ctx.createGain();
      o.frequency.value = freq * r; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol * a, t + 0.005); g.gain.exponentialRampToValueAtTime(0.0001, t + dur / Math.sqrt(r));
      o.connect(g); g.connect(this.master); o.start(t); o.stop(t + dur); }); }
  /* conch-like swell */
  conch(freq = 233, dur = 3.5, vol = 0.18) { if (!this.ctx) return; const t = this.ctx.currentTime; const g = this.ctx.createGain(); const bp = this.ctx.createBiquadFilter();
    bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(500, t); bp.frequency.linearRampToValueAtTime(1300, t + dur * 0.6); bp.frequency.linearRampToValueAtTime(700, t + dur);
    g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(vol, t + 0.6); g.gain.setValueAtTime(vol, t + dur - 0.8); g.gain.linearRampToValueAtTime(0, t + dur);
    [1, 2, 3].forEach((h) => { const o = this.ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.setValueAtTime(freq * h * 0.97, t); o.frequency.linearRampToValueAtTime(freq * h, t + 0.5);
      o.connect(bp); o.start(t); o.stop(t + dur); }); bp.connect(g); g.connect(this.master); }
  thud(vol = 0.5) { if (!this.ctx) return; const t = this.ctx.currentTime, o = this.ctx.createOscillator(), g = this.ctx.createGain();
    o.frequency.setValueAtTime(120, t); o.frequency.exponentialRampToValueAtTime(35, t + 0.6); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.001, t + 0.9);
    o.connect(g); g.connect(this.master); o.start(t); o.stop(t + 1); }
  splash(vol = 0.3) { if (!this.ctx) return; const t = this.ctx.currentTime, n = this.ctx.sampleRate * 0.8, b = this.ctx.createBuffer(1, n, this.ctx.sampleRate), d = b.getChannelData(0);
    for (let i = 0; i < n; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / n, 3);
    const s = this.ctx.createBufferSource(); s.buffer = b; const f = this.ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 1800; f.Q.value = 0.7;
    const g = this.ctx.createGain(); g.gain.value = vol; s.connect(f); f.connect(g); g.connect(this.master); s.start(t); }
}

/* ---------------- Droplets / rain overlay ---------------- */
export class Drops {
  constructor(canvas) { this.c = canvas; this.x = canvas.getContext('2d'); this.p = []; this.rain = 0; this.tint = '200,235,255';
    new ResizeObserver(() => this.resize()).observe(canvas); this.resize();
    let last = performance.now(); const loop = (n) => { const dt = Math.min(0.05, (n - last) / 1000); last = n; this.step(dt); requestAnimationFrame(loop); }; requestAnimationFrame(loop); }
  resize() { const d = Math.min(devicePixelRatio || 1, 2); this.d = d; this.c.width = this.c.clientWidth * d; this.c.height = this.c.clientHeight * d; }
  pour(cx = 0.5, n = 140) { const W = this.c.width; for (let i = 0; i < n; i++) { const spread = (Math.random() - 0.5) * 0.5;
      this.p.push({ x: (cx + spread * Math.random()) * W, y: -Math.random() * this.c.height * 0.6, vx: spread * 40 * this.d, vy: (200 + Math.random() * 300) * this.d, r: (1 + Math.random() * 2.5) * this.d, a: 0.5 + Math.random() * 0.4, k: 'pour' }); } }
  step(dt) { const { x, c } = this; x.clearRect(0, 0, c.width, c.height);
    const spawn = this.rain * 900 * dt; for (let i = 0; i < spawn; i++) this.p.push({ x: Math.random() * c.width * 1.2, y: -20, vx: -260 * this.d, vy: (1100 + Math.random() * 500) * this.d, r: (0.6 + Math.random()) * this.d, a: 0.25 + Math.random() * 0.35, k: 'rain' });
    x.lineCap = 'round';
    this.p = this.p.filter((q) => { q.vy += (q.k === 'pour' ? 900 : 0) * dt * this.d; q.x += q.vx * dt; q.y += q.vy * dt;
      const len = q.k === 'rain' ? 0.028 : 0.018; x.strokeStyle = `rgba(${this.tint},${q.a})`; x.lineWidth = q.r;
      x.beginPath(); x.moveTo(q.x, q.y); x.lineTo(q.x - q.vx * len, q.y - q.vy * len); x.stroke(); return q.y < c.height + 40; }); }
}

/* ---------------- Chapters ---------------- */
export function chapters({ onEnter }) {
  const secs = [...document.querySelectorAll('.ch')]; const dots = document.querySelector('.dots'); let cur = -1;
  secs.forEach((s, i) => { const b = document.createElement('button'); b.title = s.dataset.name || ''; b.setAttribute('aria-label', 'Chapter ' + (i + 1) + ': ' + (s.dataset.name || '')); b.onclick = () => go(i); dots.appendChild(b); });
  function go(i) { i = Math.max(0, Math.min(secs.length - 1, i)); if (i === cur) return; const prev = cur; cur = i;
    secs.forEach((s, k) => s.classList.toggle('on', k === i)); [...dots.children].forEach((b, k) => b.classList.toggle('on', k === i));
    document.querySelector('.prev').disabled = i === 0; document.querySelector('.next').disabled = i === secs.length - 1;
    onEnter(secs[i].dataset.id, prev >= 0 ? secs[prev].dataset.id : null); }
  document.querySelector('.prev').onclick = () => go(cur - 1); document.querySelector('.next').onclick = () => go(cur + 1);
  addEventListener('keydown', (e) => { if (e.key === 'ArrowRight' || e.key === 'PageDown') go(cur + 1); if (e.key === 'ArrowLeft' || e.key === 'PageUp') go(cur - 1); });
  return { go, get cur() { return cur; }, next: () => go(cur + 1) };
}

export function fullscreenBtn(btn) { btn.onclick = () => { const d = document; if (!d.fullscreenElement) d.documentElement.requestFullscreen?.(); else d.exitFullscreen?.(); };
  if (!document.fullscreenEnabled) btn.style.display = 'none'; }

/* compare slider */
export function compare(el) { const h = el.querySelector('.handle'); const top = el.querySelector('.top'); let drag = false;
  const set = (x) => { const r = el.getBoundingClientRect(); const p = Math.max(0, Math.min(1, (x - r.left) / r.width)); top.style.clipPath = `inset(0 ${100 - p * 100}% 0 0)`; h.style.left = p * 100 + '%'; };
  el.addEventListener('pointerdown', (e) => { drag = true; el.setPointerCapture(e.pointerId); set(e.clientX); });
  el.addEventListener('pointermove', (e) => drag && set(e.clientX)); el.addEventListener('pointerup', () => (drag = false));
  requestAnimationFrame(() => set(el.getBoundingClientRect().left + el.getBoundingClientRect().width * 0.5)); }
