/* Layout signature used to compare the live skin with the local preview, element by element. */
window.MTSIG = async function (root) {
  const imgs = [...root.querySelectorAll('img')]; imgs.forEach((i) => { i.loading = 'eager'; });
  await Promise.all(imgs.map((i) => i.complete ? 0 : new Promise((r) => { i.onload = i.onerror = r; setTimeout(r, 8000); })));
  await new Promise((r) => setTimeout(r, 400));
  const R = root.getBoundingClientRect(); const out = [];
  const q = (n) => Math.round(n * 2) / 2;
  const walk = (el) => {
    for (const c of el.children) {
      if (c.closest('.leaflet-pane,.leaflet-control-container')) continue;
      if (c.parentElement.closest('.versionfoot')) continue;
      const cs = getComputedStyle(c); if (cs.display === 'none') continue;
      const r = c.getBoundingClientRect();
      const own = [...c.childNodes].filter((n) => n.nodeType === 3).map((n) => n.textContent).join('').trim().slice(0, 24);
      out.push({
        k: c.tagName.toLowerCase() + (c.className && typeof c.className === 'string' ? '.' + c.className.trim().split(/\s+/).join('.') : ''),
        t: own,
        box: [q(r.left - R.left), q(r.top - R.top), q(r.width), q(r.height)].join(','),
        font: [cs.fontFamily.split(',')[0].replace(/"/g, ''), cs.fontSize, cs.fontWeight, cs.fontStyle, cs.lineHeight, cs.letterSpacing, cs.textTransform].join(' '),
        col: cs.color + ' ' + cs.backgroundColor + ' ' + (cs.backgroundImage === 'none' ? '' : cs.backgroundImage.slice(-40)),
        sp: cs.margin + ' / ' + cs.padding,
        bd: cs.borderTopWidth + cs.borderTopStyle + cs.borderTopColor + ' ' + cs.borderLeftWidth + cs.borderLeftColor + ' ' + cs.borderRadius,
        misc: [cs.display, cs.position, cs.textAlign, cs.textDecorationLine, cs.opacity, cs.filter, cs.objectFit, cs.boxShadow === 'none' ? '' : 'sh', cs.listStyleType, cs.whiteSpace, cs.verticalAlign, cs.cursor].join(' '),
      });
      if (!['IFRAME', 'SVG', 'AUDIO', 'VIDEO'].includes(c.tagName.toUpperCase())) walk(c);
    }
  };
  walk(root);
  const bg = document.querySelector(root.closest('#mtw') ? '#mtw #bg' : '#bg'); const bs = getComputedStyle(bg);
  return { n: out.length, rootBox: [q(R.left), q(R.top + scrollY), q(R.width), q(R.height)].join(','), bg: bs.backgroundImage.split('/').pop() + ' ' + bs.filter + ' ' + bs.backgroundColor, els: out };
};
