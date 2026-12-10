/* Local mimic of the Scalar 2 "Cantaloupe" reader: router, layouts, inline media, notes,
   annotations, widgets (map, timeline, visualization, carousel, cards, glossary, audio). */
(() => {
const P = window.PAGES, M = window.MEDIA, T = window.TERMS;
const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BOOK = 'HAA 81: Art of Monsoon Asia', HOME = 'monsoon-tigers';
const mimg = (s) => 'media/' + M[s].file;
const href = (slug) => '#/' + slug;
const titleOf = (slug) => slug.startsWith('media/') ? (M[slug.slice(6)] || {}).title : ((P[slug] || {}).title || ((window.EXT || {})[slug] || {}).title);
const imgOfMedia = (s) => (M[s].kind === 'audio' ? mimg(M[s].cues[0].img) : mimg(s));
const thumbOf = (slug) => { if (slug.startsWith('media/')) return imgOfMedia(slug.slice(6)); const p = P[slug]; if (!p) return ((window.EXT || {})[slug] || {}).img || ''; const ms = mediaIn(slug); const m = p.thumb || p.header || p.media || ms.find((k) => M[k].kind !== 'audio') || ms[0]; return m ? imgOfMedia(m) : ''; };
const LINKMAP = {};

/* ---------- relationships derived from content ---------- */
function mediaIn(slug) { const p = P[slug]; if (!p) return []; const b = p.body || ''; const out = new Set();
  if (p.header) out.add(p.header); if (p.media) out.add(p.media);
  for (const m of b.matchAll(/<x-media s="([^"]+)"/g)) out.add(m[1]);
  for (const m of b.matchAll(/items="([^"]+)"/g)) m[1].split(',').forEach((s) => M[s.trim()] && out.add(s.trim()));
  for (const m of b.matchAll(/[?&][ab]=([\w-]+)\.jpg/g)) { const k = Object.keys(M).find((k) => M[k].file === m[1] + '.jpg'); k && out.add(k); }
  for (const m of b.matchAll(/<x-widget type="audio" s="([^"]+)"/g)) out.add(m[1]);
  return [...out]; }
function firstMedia(slug) { return mediaIn(slug)[0]; }
function parentsOf(slug) { return Object.keys(P).filter((k) => (P[k].path || []).includes(slug)); }
/* ---------- navigation: every page sits under Monsoon Tigers, and Continue always leads on ---------- */
const SCALAR_BOOK = 'https://scalar.fas.harvard.edu/haa-81-art-of-monsoon-asia/';
/* the team path on the course site, in its order (teammates' temples are native Scalar pages) */
const TEAM = [['mt-trincomalee', 'Trincomalee'], ['konark-sun-temple', 'Konark Sun Temple'], ['shore-temple-mamallapuram', 'Shore Temple, Mamallapuram'], ['prambanan-temple-java', 'Prambanan Temple, Java'], ['jagannatha-temple-puri', 'Jagannatha Temple, Puri'], ['sri-kurmanatha-swamy-temple-srikurmam', 'Sri Kurmanatha Swamy Temple, Srikurmam'], ['ramanathaswamy-temple-rameswaram', 'Ramanathaswamy Temple, Rameswaram'], ['mt-nagapattinam', 'Nagapattinam: Kayarohanaswamy Temple and Chudamani Vihara']];
const TEAM_S = TEAM.map((t) => t[0]);
const EXTRAS = ['tour-water', 'tour-ramayana', 'tour-monsoon', 'soundwalk'].filter((k) => P[k]);
const SHORT = { 'ramanathaswamy-temple-rameswaram': 'Rameswaram', 'sri-kurmanatha-swamy-temple-srikurmam': 'Srikurmam', 'jagannatha-temple-puri': 'Puri' };
const GLOSS = {}; Object.keys(P).forEach((k) => { const g = (P[k].body || '').match(/type="glossary" terms="([^"]+)"/); if (g) GLOSS[k] = g[1].split(',').map((t) => 'term-' + t.trim()).filter((t) => P[t]); });
const navCtx = () => (window.MT && window.MT.ctx) || null;
const hrefIn = (slug, par) => (window.MT && window.MT.hrefIn ? window.MT.hrefIn(slug, par) : href(slug));
const navTitle = (s) => (P[s] ? P[s].title : ((TEAM.find((t) => t[0] === s) || [])[1] || titleOf(s) || s));
const navExt = (s) => !P[s] && !TEAM_S.includes(s);
const navOk = (s) => !!(P[s] || TEAM_S.includes(s) || (window.EXT || {})[s]);
const navHref = (s, par) => (P[s] ? hrefIn(s, par) : TEAM_S.includes(s) ? SCALAR_BOOK + s + '?path=' + HOME : (((window.EXT || {})[s] || {}).url || href(s)));
/* the list a page sits in: the team path for temples, the tours row for tours, a glossary for terms, else its path (the one in ?path= if it has several) */
function navParent(slug, ctx) {
  if (TEAM_S.includes(slug)) return { par: HOME, arr: TEAM_S };
  if (EXTRAS.includes(slug)) return { par: HOME, arr: EXTRAS, flat: true };
  if (/^term-/.test(slug)) { const gs = Object.keys(GLOSS).filter((g) => GLOSS[g].includes(slug)); const g = gs.includes(ctx) ? ctx : gs[0]; return g ? { par: g, arr: GLOSS[g] } : null; }
  const all = parentsOf(slug).filter((k) => k !== HOME), live = all.filter((k) => !P[k].stub), ps = live.length ? live : all;
  const par = ps.includes(ctx) ? ctx : ps[0]; return par ? { par, arr: P[par].path } : null; }
/* next page: the next item in the list, or else the item after the list itself (next section, then next temple) */
function navNext(slug, ctx) { const n = navParent(slug, ctx); if (!n) return null;
  const s = n.arr.slice(n.arr.indexOf(slug) + 1).find(navOk); if (s) return { s, par: n.par };
  if (n.par === HOME) return null;
  const u = navNext(n.par, null); return u ? { s: u.s, par: u.par, from: n.par } : null; }
function navNextOwn(slug, ctx) { let nx = navNext(slug, ctx); const side = [];
  for (let g = 0; g < 20 && nx && navExt(nx.s); g++) { side.push(nx); nx = navNext(nx.s, nx.par); }
  return { nx, side }; }
function navPrev(slug, ctx) { const n = navParent(slug, ctx); if (!n) return null;
  const s = n.arr.slice(0, n.arr.indexOf(slug)).reverse().find(navOk); if (s) return { s, par: n.par };
  if (n.par === HOME) return null; const up = navParent(n.par, null); return { s: n.par, par: up ? up.par : null }; }
function navChain(slug, ctx) { const out = []; let s = slug, c = ctx;
  for (let g = 0; g < 8; g++) { const n = navParent(s, c); if (!n) break; out.unshift({ s: n.par, i: n.arr.indexOf(s), len: n.arr.length, flat: n.flat }); if (n.par === HOME) break; s = n.par; c = null; }
  return out; }
function crumbLabel(s, up) { if (s === HOME) return (P[HOME] || {}).title || 'Monsoon Tigers'; if (SHORT[s]) return SHORT[s]; const t = navTitle(s); return up && SHORT[up] ? t.replace(new RegExp('^' + SHORT[up] + ':\\s*'), '') : t; }
/* every trail starts at the course's student-projects page, then the team page */
const SP = '2026-student-projects';
const crumbRoot = () => `<a href="${href(SP)}">HAA 81 Student Projects</a><span class="sep">/</span>`;
function crumbTrail(ch) { return (ch.length && ch[0].s === HOME ? crumbRoot() : '') + ch.map((e, k) => `<a href="${k ? navHref(e.s, ch[k - 1].s) : href(e.s)}">${esc(crumbLabel(e.s, k ? ch[k - 1].s : null))}</a>`).join('<span class="sep">/</span>'); }
function mediaCrumb(s) { const r = refsToMedia(s).find((k) => navChain(k, null).length);
  if (!r) return `<div class="crumb"><span class="trail">${crumbRoot()}<a href="${href(HOME)}">${esc(crumbLabel(HOME))}</a></span></div>`;
  const ch = navChain(r, null), up = ch[ch.length - 1].s;
  return `<div class="crumb"><span class="trail">${crumbTrail(ch)}<span class="sep">/</span><a href="${navHref(r, up)}">${esc(crumbLabel(r, up))}</a></span></div>`; }
function refsToMedia(ms) { return Object.keys(P).filter((k) => !P[k].stub && mediaIn(k).includes(ms)); }
function taggedWith(key) { const pages = Object.keys(P).filter((k) => (P[k].tags || []).includes(key) && !/^t\d\d$/.test(k)); const media = Object.keys(M).filter((k) => M[k].kind !== 'audio' && (M[k].tags || []).includes(key)); return { pages, media }; }

/* ---------- shell ---------- */
document.body.innerHTML = `
<div id="bg"></div>
<nav id="hdr" role="navigation">
  <button class="ic" id="mMenu" title="Main navigation for the project" style="background-image:url(ui/menu_icon.png)"></button>
  <button class="ic" id="mWay" title="Wayfinding: visualizations" style="background-image:url(ui/wayfinding_icon.png)"></button>
  <a class="ttl" href="#/index">${BOOK}</a><span class="sp"></span>
  <button class="ic" id="mSearch" title="Search" style="background-image:url(ui/search_icon.png)"></button>
  <button class="ic" id="mHelp" title="Help" style="background-image:url(ui/help_icon.png)"></button><span class="sep"></span>
  <button class="ic ed" title="New page" style="background-image:url(ui/new_icon.png)"></button>
  <button class="ic ed" title="Edit this page" style="background-image:url(ui/edit_icon.png)"></button>
  <button class="ic ed" title="Import media" style="background-image:url(ui/import_icon.png)"></button>
  <button class="ic ed" title="Delete" style="background-image:url(ui/delete_icon.png)"></button>
  <button class="ic ed" title="Dashboard" style="background-image:url(ui/options_icon.png)"></button>
  <button class="ic ed" title="Account" style="background-image:url(ui/user_icon.png)"></button>
</nav>
<aside id="toc"><button class="x" aria-label="Close"></button><h2>Table of Contents</h2><ol id="tocList"></ol></aside>
<main id="main"></main>
<div class="modal" id="vis"><div class="mbox"><header><h2>Visualization</h2><div class="vt" id="visTabs"></div><button class="cl" aria-label="Close"></button></header><div class="mb" id="visBody"></div></div></div>
<div class="modal search" id="srch"><div class="mbox" style="height:auto;max-height:80vh"><header><h2>Search</h2><button class="cl" aria-label="Close"></button></header><div class="mb" style="padding:14px 16px"><input id="q" placeholder="Search this book" autocomplete="off"><div class="res" id="qres"></div></div></div></div>
<div class="modal lb" id="lb"><div class="mbox"><header><h2 id="lbT"></h2><a id="lbL" style="color:#9ad3ef;font:700 12px Lato;margin-right:10px">Media page →</a><button class="cl" aria-label="Close" style="filter:invert(1)"></button></header><div class="mb"><img id="lbI" alt=""></div></div></div>
<div class="toast" id="toast"></div>`;
const toast = (t) => { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(toast.h); toast.h = setTimeout(() => e.classList.remove('on'), 2200); };
$$('.ed').forEach((b) => (b.onclick = () => toast('Editing is turned off in this local preview. Nothing here touches the real Scalar book.')));
$('#mHelp').onclick = () => toast('Local preview of Scalar 2 (Cantaloupe). Use ☰ for contents, the compass for visualizations.');
$('#mMenu').onclick = () => $('#toc').classList.toggle('on'); $('#toc .x').onclick = () => $('#toc').classList.remove('on');
$$('.modal').forEach((m) => { m.addEventListener('click', (e) => { if (e.target === m || e.target.classList.contains('cl')) m.classList.remove('on'); }); });
addEventListener('keydown', (e) => { if (e.key === 'Escape') { $$('.modal').forEach((m) => m.classList.remove('on')); $('#toc').classList.remove('on'); closeNote(); } });

function buildToc(cur) { const L = $('#tocList'); const li = (slug, n, lvl = 1, ico = '') => `<li class="l${lvl}"><a href="${href(slug)}" class="${slug === cur ? 'cur' : ''}">${n != null ? `<span class="n">${n}</span>` : ''}${ico}${esc(titleOf(slug))}</a></li>`;
  let h = `<li><a href="#/index"><span class="ico" style="background-image:url(ui/home_gray.png)"></span>Home</a></li>`;
  h += li('2026-student-projects', 1); h += li('monsoon-tigers', null, 2);
  P['monsoon-tigers'].path.forEach((s, i) => { h += li(s, i + 1, 3); });
  h += li('quest-board', 2);
  h += `<li><a href="#/index-all"><span class="ico" style="background-image:url(ui/index_gray.png)"></span>Index</a></li>`; L.innerHTML = h; }

/* ---------- body token rendering ---------- */
function renderBody(html, slug) {
  const tpl = document.createElement('template'); tpl.innerHTML = html;
  tpl.content.querySelectorAll('x-media').forEach((el) => el.replaceWith(inlineMedia(el.getAttribute('s'), el.getAttribute('size') || 'medium', el.getAttribute('align') || '', el.getAttribute('cap') || 'desc')));
  tpl.content.querySelectorAll('x-embed').forEach((el) => { const d = document.createElement('div'); d.className = 'emb';
    d.innerHTML = `<iframe src="${el.getAttribute('src')}" style="height:${el.getAttribute('h') || 360}px" loading="lazy" allow="autoplay; fullscreen" title="${esc(el.getAttribute('cap') || 'Interactive')}"></iframe><div class="cap"><span class="embtag">Interactive</span>${el.getAttribute('cap') || ''}</div>`; el.replaceWith(d); });
  tpl.content.querySelectorAll('x-note').forEach((el) => { const s = document.createElement('span'); s.className = 'note-link'; s.dataset.n = el.getAttribute('n'); s.innerHTML = el.innerHTML; el.replaceWith(s); });
  tpl.content.querySelectorAll('x-choices').forEach((el) => { const d = document.createElement('div'); d.innerHTML = `<h3 style="font:900 18px Lato;margin:1.6em 0 .2em">Where next?</h3>`; const g = document.createElement('div'); g.className = 'choices';
    el.getAttribute('items').split(',').forEach((s) => { s = s.trim(); const t = titleOf(s); if (!t) return; const p = P[s] || {}; const desc = s.startsWith('media/') ? 'Media' : (p.type === 'tag' ? 'Tag · glossary term' : (p.desc || '')); const E_ = (window.EXT || {})[s]; g.insertAdjacentHTML('beforeend', `<a href="${P[s] || s.startsWith('media/') ? href(s) : E_.url}"${E_ && !P[s] ? ' target="_blank" rel="noopener"' : ''}><img src="${thumbOf(s)}" alt=""><span><b>${esc(t)}</b><small>${esc(desc).slice(0, 90)}</small></span></a>`); });
    d.appendChild(g); el.replaceWith(d); });
  tpl.content.querySelectorAll('x-sail').forEach((el) => { const d = document.createElement('p'); d.className = 'sail'; el.getAttribute('items').split(';').forEach((it) => { const [k, label, kind] = it.split('|').map((z) => z.trim()); const E = window.EXT || {}; const url = P[k] ? href(k) : (E[k] ? E[k].url : '#'); d.insertAdjacentHTML('beforeend', `<a class="${kind === 'back' ? 'back' : ''}" href="${url}"${!P[k] && E[k] ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}${!P[k] && E[k] ? ' ↗' : ''}</a>`); }); el.replaceWith(d); });
  tpl.content.querySelectorAll('x-meta').forEach((el) => { const t = document.createElement('table'); t.className = 'meta-tbl'; Object.entries(P[slug].meta || {}).forEach(([k, v]) => t.insertAdjacentHTML('beforeend', `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`)); el.replaceWith(t); });
  tpl.content.querySelectorAll('x-widget').forEach((el) => el.replaceWith(widget(el)));
  return tpl.content; }

function inlineMedia(s, size, align, cap) { const m = M[s]; const d = document.createElement('div'); if (!m) { d.textContent = '[missing media ' + s + ']'; return d; }
  d.className = `im ${size} ${align}`;
  const capHtml = cap === 'none' ? '' : `<div class="cap"><a href="${href('media/' + s)}">${esc(m.title)}</a>${cap === 'desc' ? ' ' + esc(m.desc) : ''} <span style="color:#999">${esc(m.credit.by)}, ${esc(m.credit.lic)}.</span>${m.annotations ? ` <span style="color:#026697">· ${m.annotations.length} annotations</span>` : ''}</div>`;
  d.innerHTML = `<div class="frame"><img src="${mimg(s)}" alt="${esc(m.alt || m.title)}" loading="lazy"></div>${capHtml}`;
  const fr = d.querySelector('.frame'); if (m.annotations && size !== 'small') addAnnos(fr, m.annotations, fr.querySelector('img'));
  fr.addEventListener('click', (e) => { if (e.target.closest('.anno')) return; lightbox(s); }); return d; }

function addAnnos(frame, annos, img) { const place = () => { const r = img.getBoundingClientRect(), fr = frame.getBoundingClientRect(); const ox = r.left - fr.left, oy = r.top - fr.top;
    $$('.anno', frame).forEach((a, i) => { const n = annos[i]; Object.assign(a.style, { left: ox + n.x * r.width + 'px', top: oy + n.y * r.height + 'px', width: n.w * r.width + 'px', height: n.h * r.height + 'px' }); }); };
  annos.forEach((n, i) => { const a = document.createElement('div'); a.className = 'anno'; a.innerHTML = `<span class="num">${i + 1}</span><div class="tip"><b>${esc(n.t)}</b>${esc(n.d)}${n.link ? '<br><span style="color:#026697;font-weight:700">Click to go →</span>' : ''}</div>`;
    a.onclick = (e) => { e.stopPropagation(); if (n.link) location.hash = href(LINKMAP[n.link] || n.link); else a.classList.toggle('hot'); }; frame.appendChild(a); });
  if (img.complete) requestAnimationFrame(place); img.addEventListener('load', place); new ResizeObserver(place).observe(frame); }

function lightbox(s) { const m = M[s]; $('#lbI').src = mimg(s); $('#lbT').textContent = m.title; $('#lbL').href = href('media/' + s); $('#lbL').onclick = () => $('#lb').classList.remove('on'); $('#lb').classList.add('on'); }

/* ---------- notes ---------- */
let notePop = null;
function closeNote() { notePop && notePop.remove(); notePop = null; }
document.addEventListener('click', (e) => { const n = e.target.closest('.note-link'); if (!n) { if (!e.target.closest('.notepop')) closeNote(); return; }
  closeNote(); const slug = n.dataset.n, p = P[slug]; if (!p) return; const key = p.tagKey; const tw = key ? taggedWith(key) : { media: [] };
  notePop = document.createElement('div'); notePop.className = 'notepop';
  notePop.innerHTML = `<h4>${esc(p.title)}</h4>${p.alt ? `<div style="font:italic 13px Georgia;color:#888;margin-bottom:4px">${esc(p.alt)}</div>` : ''}<div>${key ? esc(T[key][2]) : p.body}</div>${tw.media.length ? `<div class="thumbs">${tw.media.slice(0, 4).map((m) => `<img src="${mimg(m)}" alt="">`).join('')}</div>` : ''}${p.type !== 'note' ? `<a class="go" href="${href(slug)}">Go to ${p.type === 'tag' ? 'tag' : 'note'} →</a>` : ''}`;
  document.body.appendChild(notePop); const r = n.getBoundingClientRect(); notePop.style.left = Math.min(innerWidth - 360, Math.max(10, r.left + scrollX - 20)) + 'px'; notePop.style.top = r.bottom + scrollY + 8 + 'px'; });

/* ---------- widgets ---------- */
function expandNodes(spec) { return spec.split(',').flatMap((x) => { x = x.trim(); if (x.endsWith('*')) { const p = P[x.slice(0, -1)]; return p && p.path ? p.path : []; } return [x]; }); }
function wrapW(inner, cap, foot = true) { const d = document.createElement('div'); d.className = 'wdg'; d.innerHTML = `<div class="box"></div>${cap ? `<div class="cap">${cap}</div>` : ''}`; d.querySelector('.box').appendChild(inner);
  if (foot) d.querySelector('.box').insertAdjacentHTML('beforeend', `<div class="foot">About this widget<span>|</span>Full screen</div>`); return d; }
function widget(el) { const type = el.getAttribute('type'), cap = el.getAttribute('cap') || '';
  if (type === 'map') return mapW(expandNodes(el.getAttribute('nodes')), cap);
  if (type === 'timeline') return timelineW(expandNodes(el.getAttribute('nodes')), cap);
  if (type === 'vis') { const box = document.createElement('div'); box.className = 'visw'; requestAnimationFrame(() => forceGraph(box, el.getAttribute('mode') || 'all')); return wrapW(box, cap); }
  if (type === 'carousel') return carouselW(el.getAttribute('items').split(','), cap, el.hasAttribute('tall'));
  if (type === 'cards') { const g = document.createElement('div'); g.className = 'cards'; el.getAttribute('items').split(',').forEach((s) => { const p = P[s]; g.insertAdjacentHTML('beforeend', `<a class="card" href="${href(s)}"><img src="${thumbOf(s)}" alt=""><div class="cb"><div class="ct">${esc(p.title)}</div><div class="cd">${esc(p.desc || '')}</div>${p.type === 'path' ? `<div class="cm">${p.path.length} stops</div>` : ''}</div></a>`); }); const d = document.createElement('div'); d.className = 'wdg'; d.appendChild(g); return d; }
  if (type === 'glossary') return glossaryW(el.getAttribute('terms') ? el.getAttribute('terms').split(',') : window.GLOSSARY);
  if (type === 'audio') return audioW(el.getAttribute('s'));
  if (type === 'audio-inline') { const s = el.getAttribute('s'), m = M[s]; const d = document.createElement('div'); d.className = 'audblock';
    d.innerHTML = `<div class="ab-head"><span class="ab-ic">♪</span><div><a class="ab-t" href="${href('media/' + s)}">${esc(m.title)}</a><div class="ab-by">${esc(m.credit.by)} · ${esc(m.credit.lic)}</div></div></div><audio controls preload="metadata" src="${mimg(s)}"></audio>${el.getAttribute('cap') ? `<div class="ab-cap">${el.getAttribute('cap')}</div>` : ''}`; return d; }
  if (type === 'gallery-grid') { const items = el.getAttribute('items').split(','); const par = Object.keys(P).find((k) => (P[k].path || []).length && P[k].path.every((c) => P[c] && P[c].media) && P[k].path.map((c) => P[c].media).join() === items.join());
    const g = document.createElement('div'); g.className = 'sg-grid'; g.style.margin = '6px 0 18px';
    items.forEach((m, i) => { const stop = par ? P[par].path[i] : null; g.insertAdjacentHTML('beforeend', `<a href="${stop ? href(stop) : href('media/' + m)}"><img src="${mimg(m)}" alt="${esc(M[m].alt || M[m].title)}" loading="lazy"><span>${i + 1}. ${esc(M[m].title)}</span></a>`); });
    const d = document.createElement('div'); d.className = 'wdg'; d.appendChild(g); return d; }
  if (type === 'credits') { const t = document.createElement('table'); t.className = 'meta-tbl'; Object.entries(M).forEach(([k, m]) => t.insertAdjacentHTML('beforeend', `<tr><td><a href="${href('media/' + k)}">${esc(m.title)}</a></td><td>${esc(m.credit.by)}, ${esc(m.credit.lic)}${m.credit.url.startsWith('http') ? `, <a href="${m.credit.url}" target="_blank" rel="noopener">source</a>` : ''}</td></tr>`)); return t; }
  const d = document.createElement('div'); d.textContent = '[widget ' + type + ']'; return d; }

function pinOf(k) { const E = window.EXT || {}; if (P[k] && P[k].meta && P[k].meta['dcterms:coverage']) { const [la, lo] = P[k].meta['dcterms:coverage'].split(',').map(Number); return { la, lo, t: P[k].title, img: thumbOf(k), link: href(k), approx: /approx/i.test(P[k].meta['dcterms:spatial'] || '') }; }
  if (E[k]) { const [la, lo] = E[k].coverage.split(',').map(Number); return { la, lo, t: E[k].title, img: E[k].img, link: E[k].url, ext: 1 }; } return null; }
function mapW(nodes, cap) { const box = document.createElement('div'); box.className = 'mapw'; const d = wrapW(box, cap); const pins = nodes.map(pinOf).filter(Boolean);
  const draw = () => { if (window.L) { const map = L.map(box, { scrollWheelZoom: false }); L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', { attribution: '© OpenStreetMap contributors', maxZoom: 18 }).addTo(map);
      pins.forEach((p) => { L.marker([p.la, p.lo]).addTo(map).bindPopup(`<b>${esc(p.t)}</b>${p.img ? `<img src="${p.img}" alt="">` : ''}<br>${p.la.toFixed(4)}, ${p.lo.toFixed(4)}${p.approx ? ' (approx.)' : ''}<br><a href="${p.link}"${p.ext ? ' target="_blank" rel="noopener"' : ''}>${p.ext ? 'Open ↗' : 'Open →'}</a>`); });
      if (pins.length > 1) map.fitBounds(pins.map((p) => [p.la, p.lo]), { padding: [40, 40] }); else map.setView([pins[0].la, pins[0].lo], 12); }
    else { box.style.background = '#cfe3ee'; box.insertAdjacentHTML('beforeend', '<div style="padding:12px;font:13px Lato">Map tiles unavailable offline.<br>' + pins.map((p) => `<a href="${p.link}">📍 ${esc(p.t)}</a> ${p.la}, ${p.lo}`).join('<br>') + '</div>'); } };
  requestAnimationFrame(() => requestAnimationFrame(draw)); return d; }

function tStart(t) { const m = String(t || '').match(/-?\d{3,4}/); return m ? +m[0] : 9999; }
function timelineW(nodes, cap) { const E = nodes.filter((k) => P[k] && P[k].meta && P[k].meta['dcterms:temporal']).map((k) => ({ k, y: P[k].meta['dcterms:date'] || P[k].meta['dcterms:temporal'], s: tStart(P[k].meta['dcterms:temporal']), t: P[k].title.replace(/^[^:]+:\s*/, ''), d: P[k].desc || '', m: P[k].media || mediaIn(k).find((x) => M[x].kind !== 'audio') })).sort((a, b) => a.s - b.s);
  const box = document.createElement('div'); box.className = 'tlw'; box.style.display = 'flex'; box.style.flexDirection = 'column';
  box.innerHTML = `<div class="tls" style="flex:1;display:flex;align-items:center;gap:26px;padding:20px 60px;position:relative"></div><div class="tln" style="height:120px;border-top:1px solid #ddd;background:#f4f4f4;position:relative;overflow:hidden"></div>`;
  const S = box.querySelector('.tls'), N = box.querySelector('.tln'); let i = 0; const lo = E[0].s, hi = E[E.length - 1].s, span = Math.max(1, hi - lo);
  const xs = E.map((e, k) => 3 + 0.5 * (94 * (e.s - lo) / span) + 0.5 * (k * 94 / Math.max(1, E.length - 1)));
  E.forEach((e, k) => { N.insertAdjacentHTML('beforeend', `<div class="mk" data-k="${k}" style="position:absolute;left:${xs[k]}%;top:${14 + (k % 3) * 28}px;transform:translateX(-4px);cursor:pointer;display:flex;align-items:center;gap:4px;max-width:130px"><span style="width:8px;height:8px;border-radius:50%;background:#999;flex:none"></span><span style="font:11px/1.15 Lato;color:#555;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${esc(e.t)}</span></div>`); });
  N.insertAdjacentHTML('beforeend', `<div style="position:absolute;left:0;right:0;bottom:22px;border-top:1px solid #ccc"></div>` + [lo, Math.round(lo + span / 2), hi].map((y, k) => `<div style="position:absolute;left:${3 + k * 47}%;bottom:6px;font:10px Lato;color:#888">${y}</div>`).join(''));
  const show = (k) => { i = (k + E.length) % E.length; const e = E[i]; S.innerHTML = `<button class="tp" style="position:absolute;left:8px;top:50%;transform:translateY(-50%);border:0;background:none;font:900 34px Lato;color:#555;cursor:pointer">‹</button>${e.m ? `<img src="${mimg(e.m)}" alt="${esc(M[e.m].alt || M[e.m].title)}" style="width:42%;max-height:330px;object-fit:contain;background:#eee">` : ''}<div style="flex:1"><div style="font:12px Lato;color:#777">${esc(e.y)}</div><a href="${href(e.k)}" style="font:400 28px/1.15 Lato;color:#026697;display:block;margin:4px 0 8px">${esc(e.t)}</a><div style="font:15px/1.5 Georgia;color:#444">${esc(e.d)}</div></div><button class="tn" style="position:absolute;right:8px;top:50%;transform:translateY(-50%);border:0;background:none;font:900 34px Lato;color:#555;cursor:pointer">›</button>`;
    S.querySelector('.tp').onclick = () => show(i - 1); S.querySelector('.tn').onclick = () => show(i + 1);
    $$('.mk', N).forEach((m, k) => { m.querySelector('span').style.background = k === i ? '#026697' : '#999'; m.querySelector('span+span').style.color = k === i ? '#026697' : '#555'; m.querySelector('span+span').style.fontWeight = k === i ? '700' : '400'; }); };
  N.addEventListener('click', (e) => { const m = e.target.closest('.mk'); m && show(+m.dataset.k); }); show(0); return wrapW(box, cap); }

function carouselW(items, cap, tall) { const c = document.createElement('div'); c.className = 'car'; if (tall) c.style.height = '520px'; let i = 0;
  c.innerHTML = items.map((s, k) => `<div class="sl${k ? '' : ' on'}"><img src="${mimg(s)}" alt="${esc(M[s].title)}" loading="lazy"><div class="ct"><a href="${href('media/' + s)}">${esc(M[s].title)}</a>, ${esc(M[s].desc).slice(0, 160)}${M[s].desc.length > 160 ? '…' : ''} <span style="opacity:.7">${esc(M[s].credit.by)}, ${esc(M[s].credit.lic)}</span></div></div>`).join('') + `<button class="pv" aria-label="Previous">‹</button><button class="nx" aria-label="Next">›</button><div class="dots">${items.map((_, k) => `<i class="${k ? '' : 'on'}"></i>`).join('')}</div>`;
  const go = (k) => { i = (k + items.length) % items.length; $$('.sl', c).forEach((s, j) => s.classList.toggle('on', j === i)); $$('.dots i', c).forEach((s, j) => s.classList.toggle('on', j === i)); };
  c.querySelector('.pv').onclick = () => go(i - 1); c.querySelector('.nx').onclick = () => go(i + 1); return wrapW(c, cap, false); }

function glossaryW(list) { const d = document.createElement('div'); d.className = 'wdg';
  d.innerHTML = `<div class="az">${list.map((k) => `<a href="#gl-${k}" onclick="event.preventDefault();document.getElementById('gl-${k}').scrollIntoView({behavior:'smooth',block:'start'})">${esc(T[k][0])}</a>`).join('')}</div>`;
  list.forEach((k) => { const [t, alt, def] = T[k]; const tw = taggedWith(k); const hero = tw.media[0];
    d.insertAdjacentHTML('beforeend', `<div class="gl-term" id="gl-${k}" style="scroll-margin-top:70px"><a href="${href('term-' + k)}">${hero ? `<img class="gimg" src="${mimg(hero)}" alt="">` : '<div class="gimg"></div>'}</a><div><h3><a href="${href('term-' + k)}" style="color:#333">${esc(t)}</a></h3><div class="alt">${esc(alt)}</div><p>${esc(def)}</p>
      <div class="mini">${tw.media.map((m) => `<a href="${href('media/' + m)}" title="${esc(M[m].title)}"><img src="${mimg(m)}" alt=""></a>`).join('')}</div>
      <div class="tagged" style="margin-top:6px">${tw.pages.length ? 'Used in: ' + tw.pages.map((p) => `<a href="${href(p)}">${esc(P[p].title)}</a>`).join('') : ''}</div></div></div>`); });
  return d; }

function audioW(s) { const m = M[s]; const d = document.createElement('div'); d.className = 'wdg';
  d.innerHTML = `<div class="aud"><div class="vis" id="av"><div class="ov" id="ao"></div></div><div class="side"><h4>Annotations</h4>${m.cues.map((c, k) => `<a data-k="${k}"><small>${fmt(c.s)}–${fmt(c.e)}</small>${esc(c.t)}</a>`).join('')}</div><audio controls preload="metadata" src="${mimg(s)}"></audio></div><div class="cap"><a href="${href('media/' + s)}">${esc(m.title)}</a> ${esc(m.desc)}</div>`;
  const au = d.querySelector('audio'), V = d.querySelector('#av'), O = d.querySelector('#ao'); let k = -1;
  const set = (j) => { if (j === k) return; k = j; const c = m.cues[j]; V.style.backgroundImage = `url(${mimg(c.img)})`; O.innerHTML = `<b>${esc(c.t)}</b>${esc(c.d)} <a href="${href(c.link)}" style="color:#9ad3ef;font:700 12px Lato">Open →</a>`; $$('.side a', d).forEach((a, i) => a.classList.toggle('on', i === j)); };
  au.addEventListener('timeupdate', () => { const t = au.currentTime; const j = m.cues.findIndex((c) => t >= c.s && t < c.e); if (j >= 0) set(j); });
  d.querySelector('.side').addEventListener('click', (e) => { const a = e.target.closest('a[data-k]'); if (!a) return; const c = m.cues[+a.dataset.k]; au.currentTime = c.s + 0.1; au.play(); set(+a.dataset.k); }); set(0); return d; }
const fmt = (s) => `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}`;

/* ---------- force-directed visualization (Scalar "connections") ---------- */
function graphData(mode) { const nodes = new Map(), links = []; const add = (id, kind, label) => { if (!nodes.has(id)) nodes.set(id, { id, kind, label }); };
  const sec = Object.keys(P).filter((k) => P[k].type !== 'tag' && P[k].type !== 'note' && !['index', '2026-student-projects', 'quest-board'].includes(k));
  if (mode === 'tags') { window.GLOSSARY.forEach((k) => { add('term-' + k, 'tag', T[k][0]); taggedWith(k).media.forEach((m) => { add('media/' + m, 'media', M[m].title); links.push(['term-' + k, 'media/' + m]); }); }); }
  else { sec.forEach((s) => { const p = P[s]; add(s, p.type === 'path' ? 'path' : p.type === 'tag' ? 'tag' : 'page', p.title); });
    sec.forEach((s) => { const p = P[s]; (p.path || []).forEach((c) => { if (!P[c]) { const e = (window.EXT || {})[c]; if (e) { add(c, 'ext', e.title); links.push([s, c]); } return; } add(c, P[c].type === 'path' ? 'path' : 'page', P[c].title); links.push([s, c]); });
      mediaIn(s).forEach((m) => { add('media/' + m, 'media', M[m].title); links.push([s, 'media/' + m]); });
      (p.tags || []).forEach((t) => { if (!T[t]) return; add('term-' + t, 'tag', T[t][0]); links.push([s, 'term-' + t]); }); }); }
  return { nodes: [...nodes.values()], links }; }
const KC = { page: '#5b8ec6', media: '#8cc36b', path: '#f0a13c', tag: '#9a6fc9', ext: '#bbbbbb' };
function forceGraph(box, mode) { const { nodes, links } = graphData(mode); const W = box.clientWidth || 800, H = box.clientHeight || 460; const idx = new Map(nodes.map((n, i) => [n.id, i]));
  nodes.forEach((n, i) => { const a = i * 2.39996, r = 20 + 9 * Math.sqrt(i); n.x = W / 2 + Math.cos(a) * r; n.y = H / 2 + Math.sin(a) * r; n.vx = n.vy = 0; n.deg = 0; });
  const L = links.map(([a, b]) => [idx.get(a), idx.get(b)]).filter(([a, b]) => a != null && b != null); L.forEach(([a, b]) => { nodes[a].deg++; nodes[b].deg++; });
  const NS = 'http://www.w3.org/2000/svg'; const svg = document.createElementNS(NS, 'svg'); box.innerHTML = ''; box.appendChild(svg); svg.setAttribute('viewBox', `0 0 ${W} ${H}`);
  const gl = document.createElementNS(NS, 'g'), gn = document.createElementNS(NS, 'g'); svg.append(gl, gn);
  const le = L.map(() => { const l = document.createElementNS(NS, 'line'); l.setAttribute('stroke', '#ccc'); gl.appendChild(l); return l; });
  const ne = nodes.map((n) => { const g = document.createElementNS(NS, 'g'); g.style.cursor = 'pointer'; const r = n.kind === 'media' ? 6 : 8 + Math.min(8, n.deg * 0.6);
    g.innerHTML = `<circle r="${r}" fill="${KC[n.kind]}" stroke="#fff" stroke-width="1.5"></circle><text x="${r + 3}" y="3">${esc(n.label.length > 26 ? n.label.slice(0, 24) + '…' : n.label)}</text><title>${esc(n.label)}</title>`; gn.appendChild(g); return g; });
  let drag = null, alpha = 1, moved = false;
  ne.forEach((g, i) => { g.addEventListener('pointerdown', (e) => { drag = i; moved = false; svg.setPointerCapture(e.pointerId); alpha = Math.max(alpha, .5); e.preventDefault(); });
    g.addEventListener('click', () => { if (!moved) { $('#vis').classList.remove('on'); const id = nodes[i].id; if (nodes[i].kind === 'ext') window.open(window.EXT[id].url, '_blank'); else location.hash = href(id); } }); });
  const pt = (e) => { const r = svg.getBoundingClientRect(); return [(e.clientX - r.left) * W / r.width, (e.clientY - r.top) * H / r.height]; };
  svg.addEventListener('pointermove', (e) => { if (drag == null) return; moved = true; const [x, y] = pt(e); nodes[drag].x = x; nodes[drag].y = y; nodes[drag].vx = nodes[drag].vy = 0; alpha = Math.max(alpha, .3); });
  svg.addEventListener('pointerup', () => (drag = null));
  (function tick() { if (!box.isConnected) return; if (alpha > 0.005) { const n = nodes.length;
      for (let i = 0; i < n; i++) for (let j = i + 1; j < n; j++) { const a = nodes[i], b = nodes[j]; let dx = a.x - b.x, dy = a.y - b.y, d2 = dx * dx + dy * dy + 0.01; if (d2 > 90000) continue; const f = 900 / d2 * alpha; a.vx += dx * f; a.vy += dy * f; b.vx -= dx * f; b.vy -= dy * f; }
      L.forEach(([i, j]) => { const a = nodes[i], b = nodes[j]; const dx = b.x - a.x, dy = b.y - a.y, d = Math.sqrt(dx * dx + dy * dy) || 1, f = (d - 60) * 0.02 * alpha; a.vx += dx / d * f; a.vy += dy / d * f; b.vx -= dx / d * f; b.vy -= dy / d * f; });
      nodes.forEach((p, i) => { if (i === drag) return; p.vx += (W / 2 - p.x) * 0.003 * alpha; p.vy += (H / 2 - p.y) * 0.003 * alpha; p.vx *= .6; p.vy *= .6; p.x = Math.max(12, Math.min(W - 12, p.x + p.vx)); p.y = Math.max(12, Math.min(H - 12, p.y + p.vy)); });
      alpha *= 0.985; }
    L.forEach(([i, j], k) => { le[k].setAttribute('x1', nodes[i].x); le[k].setAttribute('y1', nodes[i].y); le[k].setAttribute('x2', nodes[j].x); le[k].setAttribute('y2', nodes[j].y); });
    ne.forEach((g, i) => g.setAttribute('transform', `translate(${nodes[i].x},${nodes[i].y})`)); requestAnimationFrame(tick); })();
  box.insertAdjacentHTML('beforeend', `<div style="position:absolute;left:8px;bottom:34px;font:11px Lato;color:#555;display:flex;gap:10px;background:rgba(255,255,255,.85);padding:4px 6px">${Object.entries(KC).map(([k, c]) => `<span><i style="display:inline-block;width:9px;height:9px;border-radius:50%;background:${c};margin-right:4px"></i>${k}</span>`).join('')}</div>`); box.style.position = 'relative'; }

/* ---------- wayfinding modal ---------- */
const VT = [['Connections', 'icon_forcedir'], ['Tags', 'icon_tag'], ['Grid', 'icon_grid'], ['Map', 'icon_map'], ['Paths', 'icon_path']];
$('#visTabs').innerHTML = VT.map(([t, i], k) => `<button data-k="${k}"><img src="ui/${i}.png" alt="">${t}</button>`).join('');
$('#visTabs').onclick = (e) => { const b = e.target.closest('button'); b && openVis(+b.dataset.k); };
$('#mWay').onclick = () => openVis(0);
function openVis(k) { $('#vis').classList.add('on'); $$('#visTabs button').forEach((b, i) => b.classList.toggle('on', i === k)); const B = $('#visBody'); B.innerHTML = '';
  if (k === 0 || k === 1) { const box = document.createElement('div'); box.style.cssText = 'width:100%;height:100%'; B.appendChild(box); requestAnimationFrame(() => forceGraph(box, k ? 'tags' : 'all')); }
  if (k === 2) { const g = document.createElement('div'); g.className = 'gridv'; ['monsoon-tigers', ...P['monsoon-tigers'].path].forEach((s) => g.insertAdjacentHTML('beforeend', `<a class="pg" href="${href(s)}">${esc(P[s].title)}</a>`)); Object.keys(M).forEach((s) => g.insertAdjacentHTML('beforeend', `<a href="${href('media/' + s)}" title="${esc(M[s].title)}">${M[s].kind === 'audio' ? '<span style="display:grid;place-items:center;height:100%;font:700 12px Lato">♪ ' + esc(M[s].title) + '</span>' : `<img src="${mimg(s)}" alt="">`}</a>`)); B.appendChild(g); B.onclick = (e) => { if (e.target.closest('a')) $('#vis').classList.remove('on'); }; }
  if (k === 3) { const d = mapW(['ramanathaswamy-temple', 'sri-kurmanatha-swamy-temple', 'angkor'], ''); d.style.margin = '0'; d.querySelector('.mapw').style.height = '100%'; d.querySelector('.box').style.height = '100%'; d.style.height = '100%'; B.appendChild(d); }
  if (k === 4) { const ul = document.createElement('div'); ul.style.padding = '16px 24px'; ul.style.font = '15px Georgia'; const tree = (s, lvl) => `<div style="margin-left:${lvl * 22}px;padding:4px 0"><img src="ui/icon_path.png" style="width:12px;filter:invert(.5);margin-right:6px" alt=""><a href="${href(s)}">${esc(P[s].title)}</a></div>` + (P[s].path || []).map((c) => P[c].type === 'path' ? tree(c, lvl + 1) : `<div style="margin-left:${(lvl + 1) * 22}px;padding:2px 0;color:#555">· <a href="${href(c)}">${esc(P[c].title)}</a></div>`).join('');
    ul.innerHTML = tree('index', 0); B.appendChild(ul); B.onclick = (e) => { if (e.target.closest('a')) $('#vis').classList.remove('on'); }; } }

/* ---------- search ---------- */
$('#mSearch').onclick = () => { $('#srch').classList.add('on'); setTimeout(() => $('#q').focus(), 50); };
const strip = (h) => h.replace(/<[^>]+>/g, ' ').replace(/\s+/g, ' ');
$('#q').addEventListener('input', (e) => { const q = e.target.value.trim().toLowerCase(); const R = $('#qres'); if (q.length < 2) { R.innerHTML = ''; return; }
  const hits = [...Object.entries(P).filter(([k, p]) => !p.stub && p.type !== 'note').map(([k, p]) => [k, p.title, strip(p.body || '') + ' ' + (p.desc || '')]), ...Object.entries(M).map(([k, m]) => ['media/' + k, m.title, m.desc])]
    .filter(([, t, b]) => (t + ' ' + b).toLowerCase().includes(q)).slice(0, 30);
  R.innerHTML = hits.map(([k, t, b]) => { const i = b.toLowerCase().indexOf(q); return `<a href="${href(k)}">${esc(t)}<small>${k.startsWith('media/') ? 'Media · ' : ''}${esc(i >= 0 ? '…' + b.slice(Math.max(0, i - 60), i + 90) + '…' : '')}</small></a>`; }).join('') || '<p style="font:14px Lato;color:#888">No results.</p>';
  R.onclick = (ev) => { if (ev.target.closest('a')) $('#srch').classList.remove('on'); }; });

/* ---------- page rendering ---------- */
function crumbFor(slug) { const ctx = navCtx(), ch = navChain(slug, ctx); if (!ch.length) return slug === HOME || (P[slug] || {}).stub ? '' : `<div class="crumb"><span class="trail">${crumbRoot()}<a href="${href(HOME)}">${esc(crumbLabel(HOME))}</a></span></div>`; const last = ch[ch.length - 1];
  const pv = navPrev(slug, ctx), nx = navNextOwn(slug, ctx).nx;
  return `<div class="crumb"><span class="trail">${crumbTrail(ch)}${last.flat ? '' : ` (${last.i + 1}/${last.len})`}</span><span class="pn">${pv ? `<a href="${navHref(pv.s, pv.par)}" title="Previous: ${esc(navTitle(pv.s))}">‹</a>` : ''}${nx ? `<a href="${navHref(nx.s, nx.par)}" title="Next: ${esc(navTitle(nx.s))}">›</a>` : ''}</span></div>`; }
function relationships(slug) { const p = P[slug]; let h = '<section class="relationships">';
  if (p.type === 'path' && p.path) { const E = window.EXT || {}; const lk = (c) => P[c] ? `<a href="${href(c)}">${esc(P[c].title)}</a>` : `<a href="${E[c].url}" target="_blank" rel="noopener">${esc(E[c].title)} ↗</a>`;
    h += `<h1>Contents</h1><div class="ctoc">${p.path.map((c, i) => { const ext = !P[c], im = thumbOf(c); return `<a class="ctocard" href="${ext ? E[c].url : hrefIn(c, slug)}"${ext ? ' target="_blank" rel="noopener"' : ''}><span class="ctocard-img">${im ? `<img src="${im}" alt="" loading="lazy">` : ''}</span><span class="ctocard-b"><span class="ctocard-n">${i + 1}</span><span class="ctocard-t">${esc(ext ? E[c].title : P[c].title)}${ext ? ' ↗' : ''}</span></span></a>`; }).join('')}</div>`; }
  const { nx, side } = navNextOwn(slug, navCtx()), f = p.path && p.path.length ? p.path.find((c) => P[c]) : null;
  const go = (x, cls, pre) => `<a class="nav_btn${cls ? ' ' + cls : ''}" href="${navHref(x.s, x.par)}"${navExt(x.s) ? ' target="_blank" rel="noopener"' : ''}>${pre}"${esc(navTitle(x.s))}"${navExt(x.s) ? ' ↗' : ''}</a>`;
  h += `<div class="navrow">${f ? go({ s: f, par: slug }, '', 'Begin with ') + (nx ? go(nx, 'sec', 'Or, continue to ') : '') : (nx ? (nx.from ? `<span class="endnote">End of "${esc(navTitle(nx.from))}".</span>` : '') + go(nx, '', 'Continue to ') : '') + side.map((x) => go(x, 'sec', 'See ')).join('')}${nx ? '' : `<a class="nav_btn sec" href="${href(HOME)}">Return to "${esc(crumbLabel(HOME))}"</a>`}</div>`;
  if (p.tags && p.tags.length) { const tg = p.tags.filter((t) => T[t]); if (tg.length) h += `<h3 style="margin-top:26px">This page is tagged by:</h3><div class="tagged">${tg.map((t) => `<a href="${href('term-' + t)}"><img src="ui/icon_tag.png" style="width:12px;filter:invert(.55);vertical-align:-1px;margin-right:3px" alt="">${esc(T[t][0])}</a>`).join('')}</div>`; }
  h += '<div class="comment-ic" title="Comments (disabled in local preview)"></div></section>'; return h; }
function versionFoot(p) { return `<div class="versionfoot"><div><a>Version ${p.version || 1}</a> of this ${p.type === 'path' ? 'path' : p.type === 'tag' ? 'tag' : 'page'}, updated ${p.updated || ''} | <a>All versions</a> | <a>Metadata</a></div><div class="pw"><i></i>Powered by <a>Scalar</a> (2.6.12) | <a>Scalar Feedback</a> · <span style="color:#a33">local preview, not the course site</span></div></div>`; }

function setBg(p, slug) { const bg = p.bg || (slug.startsWith('media/') ? '' : (p.header ? mimg(p.header) : '')); $('#bg').style.backgroundImage = bg ? `url(${bg})` : 'none'; $('#bg').style.filter = p.bg ? 'none' : 'saturate(.7) brightness(.85)'; }

function renderPage(slug) { const p = P[slug]; const main = $('#main'); main.innerHTML = '';
  if (!p) { main.innerHTML = `<article class="page"><h1 class="title">Not found</h1><div class="body_copy"><p>No page "${esc(slug)}". <a href="#/${HOME}">Go to Monsoon Tigers</a>.</p></div></article>`; return; }
  setBg(p, slug); document.title = `${p.title}`;
  if (p.layout === 'splash') { const s = document.createElement('section'); s.className = 'splash'; s.style.backgroundImage = `url(${mimg(p.header)})`;
    s.innerHTML = `<div class="box"><div style="font:700 11px Lato;text-transform:uppercase;letter-spacing:.06em;color:#ddd;margin-bottom:10px">${crumbFor(slug).replace(/<[^>]+>/g, ' ').trim().split('  ')[0]}</div><h1>${esc(p.title)}</h1><p>${esc(p.desc)}</p><a class="nav_btn" href="#" id="scrollIn">Read on ↓</a> <a class="nav_btn sec" href="${href(p.path[0])}">Begin with "${esc(P[p.path[0]].title)}"</a></div>`;
    main.appendChild(s); s.querySelector('#scrollIn').onclick = (e) => { e.preventDefault(); main.querySelector('article').scrollIntoView({ behavior: 'smooth' }); }; }
  const a = document.createElement('article'); a.className = 'page';
  if (p.layout === 'image-header') { a.innerHTML = `<div class="imghead" style="background-image:url(${mimg(p.header)})"><div class="crumbw">${crumbFor(slug).replace('class="crumb"', '').replace(/<span class="pn">.*<\/span>/, '')}</div><h1>${esc(p.title)}</h1><a class="hcap" href="${href('media/' + p.header)}">${esc(M[p.header].title)} · ${esc(M[p.header].credit.by)}, ${esc(M[p.header].credit.lic)}</a></div>${p.desc ? `<div class="desc-line" style="padding-top:18px">${esc(p.desc)}</div>` : ''}`; }
  else if (p.layout !== 'splash') { a.innerHTML = crumbFor(slug) + `<h1 class="title">${esc(p.title)}</h1>` + (p.type === 'tag' ? `<div class="desc-line"><img src="ui/icon_tag.png" style="width:14px;filter:invert(.5);vertical-align:-2px" alt=""> Tag · glossary term</div>` : (p.desc && p.layout !== 'structured-gallery' ? `<div class="desc-line">${esc(p.desc)}</div>` : '')); }
  else { a.innerHTML = `<div style="height:18px"></div>`; }
  if (p.layout === 'media') { const m = M[p.media]; const fr = document.createElement('div'); fr.className = 'mstage'; fr.style.marginTop = '20px'; fr.innerHTML = `<div class="mwrap"><img src="${mimg(p.media)}" alt="${esc(m.title)}"></div>`; a.appendChild(fr); if (m.annotations) addAnnos(fr.querySelector('.mwrap'), m.annotations, fr.querySelector('img')); fr.querySelector('img').onclick = () => lightbox(p.media);
    a.insertAdjacentHTML('beforeend', `<div class="mpanel" style="padding-top:8px"><b>${esc(m.title)}.</b> ${window.MT_CREDIT ? window.MT_CREDIT({ credit: { by: esc(m.credit.by), lic: esc(m.credit.lic), url: m.credit.url } }) : `${esc(m.credit.by)}, ${esc(m.credit.lic)}`}.</div>`); }
  const bc = document.createElement('div'); bc.className = 'body_copy'; bc.appendChild(renderBody(p.body || '', slug)); a.appendChild(bc);
  if (p.layout === 'structured-gallery') a.appendChild(structuredGallery());
  /* every page gets a picture: if nothing visual rendered, add the page's own image (or its first child's / first tagged image) */
  if (!a.querySelector('img, iframe, .mapw, .tlw')) { let m = p.media || p.header; if (!m && p.path) { const c = p.path.find((x) => P[x] && (P[x].media || mediaIn(x).length)); if (c) m = P[c].media || mediaIn(c).find((k) => M[k].kind !== 'audio'); }
    if (!m && p.tagKey) m = taggedWith(p.tagKey).media[0]; if (m && M[m] && M[m].kind !== 'audio') bc.insertBefore(inlineMedia(m, 'medium', '', 'desc'), bc.firstChild); }
  if (p.type === 'tag') a.appendChild(tagListing(p.tagKey));
  a.insertAdjacentHTML('beforeend', relationships(slug) + versionFoot(p)); main.appendChild(a); }

function structuredGallery() { const d = document.createElement('div'); d.className = 'body_copy'; d.style.maxWidth = 'none';
  const groups = window.GALLERY_GROUPS; d.innerHTML = `<div class="sg-chips"><button class="on" data-g="*">All (${Object.keys(M).filter((k) => M[k].kind !== 'audio').length})</button>${groups.map(([k, t]) => `<button data-g="${k}">${esc(t)}</button>`).join('')}</div><a class="nav_btn" href="#/guided-tour" style="margin-bottom:20px">Take the guided tour →</a>`;
  groups.forEach(([k, t]) => { const ms = taggedWith(k).media.filter((m) => M[m].kind !== 'audio'); if (!ms.length) return;
    d.insertAdjacentHTML('beforeend', `<div class="sg-group" data-g="${k}"><h3><a href="${href('term-' + k)}">${esc(t)}</a> <span style="font:400 13px Lato;color:#999">${ms.length}</span></h3><div class="gd">${T[k] ? esc(T[k][2]).slice(0, 170) + (T[k][2].length > 170 ? '…' : '') : ''}</div><div class="sg-grid">${ms.map((m) => `<a href="${href('media/' + m)}"><img src="${mimg(m)}" alt="${esc(M[m].title)}" loading="lazy"><span>${esc(M[m].title)}</span></a>`).join('')}</div></div>`); });
  d.querySelector('.sg-chips').onclick = (e) => { const b = e.target.closest('button'); if (!b) return; $$('.sg-chips button', d).forEach((x) => x.classList.toggle('on', x === b)); $$('.sg-group', d).forEach((g) => (g.style.display = b.dataset.g === '*' || g.dataset.g === b.dataset.g ? '' : 'none')); };
  return d; }
function tagListing(key) { const { pages, media } = taggedWith(key); const d = document.createElement('div'); d.className = 'body_copy'; d.style.maxWidth = 'none';
  d.innerHTML = `<h3>This tag is applied to:</h3>${pages.length ? `<ul>${pages.map((p) => `<li><a href="${href(p)}">${esc(P[p].title)}</a></li>`).join('')}</ul>` : ''}<div class="sg-grid">${media.map((m) => `<a href="${href('media/' + m)}"><img src="${mimg(m)}" alt="" loading="lazy"><span>${esc(M[m].title)}</span></a>`).join('')}</div><p style="margin-top:16px"><a href="#/visual-glossary">← All glossary terms</a></p>`; return d; }

function renderMedia(s) { const m = M[s]; const main = $('#main'); main.innerHTML = ''; if (!m) return renderPage('missing'); setBg({}, 'media/' + s); $('#bg').style.backgroundImage = 'none'; document.title = m.title;
  const a = document.createElement('article'); a.className = 'page'; a.innerHTML = mediaCrumb(s) + `<h1 class="title" style="padding-bottom:24px">${esc(m.title)}</h1>`;
  const st = document.createElement('div'); st.className = 'mstage';
  if (m.kind === 'audio') { st.style.textAlign = 'left'; if (m.cues) st.appendChild(audioW(s)); else st.innerHTML = `<div style="padding:28px 72px;color:#eee;font:15px Georgia"><div style="font:700 12px Lato;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">♪ Audio</div><audio controls preload="metadata" src="${mimg(s)}" style="width:100%"></audio></div>`; } else { st.innerHTML = `<div class="mwrap"><img src="${mimg(s)}" alt="${esc(m.title)}"></div>`; if (m.annotations) addAnnos(st.querySelector('.mwrap'), m.annotations, st.querySelector('img')); st.querySelector('img').onclick = () => lightbox(s); }
  a.appendChild(st);
  const tabs = ['Description', ...(m.annotations ? ['Annotations'] : []), 'Details', 'Citations', 'Source file'];
  a.insertAdjacentHTML('beforeend', `<div class="mtabs">${tabs.map((t, i) => `<button class="${i ? '' : 'on'}" data-t="${t}">${t}</button>`).join('')}</div><div class="mpanel" id="mp"></div>`);
  const refs = refsToMedia(s);
  const panel = (t) => { const P_ = a.querySelector('#mp');
    if (t === 'Description') { const rn = window.MT_REPO ? window.MT_REPO(m.credit.url) : null; P_.innerHTML = `<p>${esc(m.desc)}</p><p style="color:#777">Source: ${esc(m.credit.by)}, ${esc(m.credit.lic)}${m.credit.url.startsWith('http') ? `, via <a href="${m.credit.url}" target="_blank" rel="noopener">${esc(rn || m.credit.url.split('/')[2])}</a>` : ''}.</p>`; }
    if (t === 'Annotations') P_.innerHTML = m.annotations.map((n, i) => `<a class="al" data-i="${i}"><b>${i + 1}. ${esc(n.t)}</b><br>${esc(n.d)}</a>`).join('');
    if (t === 'Details') P_.innerHTML = `<table>${[['dcterms:title', m.title], ['dcterms:description', m.desc], ['dcterms:date', m.date], ['dcterms:temporal', m.temporal], ['dcterms:spatial', m.spatial], ['dcterms:coverage', m.coverage], ['dcterms:creator', m.credit.by], ['dcterms:rights', m.credit.lic], ['dcterms:subject (tags)', (m.tags || []).join(', ')], ['Alt text', m.alt], ['Connects to', m.connects], ['scalar:url', 'media/' + m.file]].filter(([, v]) => v).map(([k, v]) => `<tr><td>${k}</td><td>${esc(v)}</td></tr>`).join('')}</table>`;
    if (t === 'Citations') P_.innerHTML = `<p>${esc(m.credit.by)}. "${esc(m.title)}." ${esc(m.date || '')}. ${esc(m.credit.lic)}. ${m.credit.url.startsWith('http') ? `<a href="${m.credit.url}" target="_blank" rel="noopener">${esc(m.credit.url)}</a>` : ''}</p>`;
    if (t === 'Source file') P_.innerHTML = `<p><a href="${mimg(s)}" target="_blank">${esc(m.file)}</a>${m.credit.url.startsWith('http') ? ` · original on <a href="${m.credit.url}" target="_blank" rel="noopener">${esc((window.MT_REPO && window.MT_REPO(m.credit.url)) || m.credit.url.split('/')[2])}</a>` : ''}</p>`;
    $$('.mtabs button', a).forEach((b) => b.classList.toggle('on', b.dataset.t === t));
    $$('.al', P_).forEach((al) => { al.onmouseenter = () => $$('.anno', st)[+al.dataset.i]?.classList.add('hot'); al.onmouseleave = () => $$('.anno', st)[+al.dataset.i]?.classList.remove('hot'); }); };
  a.querySelector('.mtabs').onclick = (e) => { const b = e.target.closest('button'); b && panel(b.dataset.t); }; panel('Description');
  a.insertAdjacentHTML('beforeend', `<section class="relationships"><h3>This media is referenced by:</h3>${refs.length ? `<ul>${refs.map((r) => `<li><a href="${href(r)}">${esc(P[r].title)}</a></li>`).join('')}</ul>` : '<p style="font:14px Lato;color:#888">Not yet placed on a page.</p>'}${(m.tags || []).filter((t) => T[t]).length ? `<h3>Tagged by:</h3><div class="tagged">${m.tags.filter((t) => T[t]).map((t) => `<a href="${href('term-' + t)}">${esc(T[t][0])}</a>`).join('')}</div>` : ''}<div class="comment-ic"></div></section>${versionFoot({ version: 1, updated: '11/30/2026', type: 'media' })}`);
  main.appendChild(a); }

function renderIndexAll() { const main = $('#main'); $('#bg').style.backgroundImage = 'none'; const pages = Object.keys(P).filter((k) => !P[k].stub && P[k].type !== 'note').sort((a, b) => P[a].title.localeCompare(P[b].title));
  main.innerHTML = `<article class="page"><h1 class="title">Index</h1><div class="body_copy" style="max-width:none"><h3>Pages, paths and tags (${pages.length})</h3><ul style="columns:2">${pages.map((k) => `<li><a href="${href(k)}">${esc(P[k].title)}</a> <span style="font:11px Lato;color:#999">${P[k].type}</span></li>`).join('')}</ul><h3>Media (${Object.keys(M).length})</h3><div class="sg-grid">${Object.keys(M).map((m) => `<a href="${href('media/' + m)}">${M[m].kind === 'audio' ? `<span style="opacity:1;display:grid;place-items:center;height:100%;color:#fff;font:700 12px Lato;background:#555">♪ ${esc(M[m].title)}</span>` : `<img src="${mimg(m)}" alt="" loading="lazy"><span>${esc(M[m].title)}</span>`}</a>`).join('')}</div></div></article>`; }

function route() { closeNote(); $('#toc').classList.remove('on'); $$('.modal').forEach((m) => m.classList.remove('on'));
  const h = decodeURIComponent(location.hash.replace(/^#\/?/, '')) || HOME;
  if (h.startsWith('media/')) renderMedia(h.slice(6)); else if (h === 'index-all') renderIndexAll(); else renderPage(h);
  buildToc(h); scrollTo(0, 0); }
addEventListener('hashchange', route); route();
})();
