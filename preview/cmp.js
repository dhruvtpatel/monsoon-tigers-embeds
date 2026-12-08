/* Compare the live skin (#mtw) with the hosted local preview (iframe at 1280x900). */
(function () {
  const PV = 'https://dhruvtpatel.github.io/monsoon-tigers-embeds/preview.html';
  let fr = null, seq = 0;
  function frame() {
    if (fr) return Promise.resolve(fr);
    return new Promise((res) => {
      fr = document.createElement('iframe'); fr.id = 'mt-cmp';
      fr.style.cssText = 'position:fixed;left:0;top:0;width:' + innerWidth + 'px;height:' + innerHeight + 'px;border:0;opacity:.01;pointer-events:none;z-index:2147483647';
      fr.src = PV + '?v=' + Date.now() + '#/index'; fr.onload = () => setTimeout(() => res(fr), 800); document.body.appendChild(fr);
    });
  }
  function mockSig(hash) {
    return frame().then((f) => new Promise((res) => {
      const id = ++seq; const on = (e) => { if (e.data && e.data.cmd === 'sig' && e.data.id === id) { removeEventListener('message', on); res(e.data.sig); } };
      addEventListener('message', on); f.contentWindow.postMessage({ cmd: 'sig', hash, id }, '*');
    }));
  }
  window.MTCMP = async function (hash, opt) {
    opt = opt || {};
    const [a, b] = await Promise.all([mockSig(hash), (opt.win || window).MTSIG(((opt.win || window).document.querySelector('#mtw').shadowRoot).querySelector('#main > article.page'))]);
    const out = { mock: a.n, live: b.n, rootBox: a.rootBox === b.rootBox ? 'same' : a.rootBox + ' vs ' + b.rootBox, bg: a.bg === b.bg ? 'same' : a.bg + ' VS ' + b.bg, diffs: [] };
    const F = ['k', 't', 'box', 'font', 'col', 'sp', 'bd', 'misc'];
    for (let i = 0; i < Math.max(a.n, b.n) && out.diffs.length < (opt.max || 40); i++) {
      const x = a.els[i] || {}, y = b.els[i] || {}; const d = {};
      F.forEach((f) => { if (x[f] !== y[f]) d[f] = [x[f], y[f]]; });
      if (Object.keys(d).length) { out.diffs.push(i + ' ' + (x.k || '-') + ' "' + (x.t || '').slice(0, 14) + '" ' + Object.entries(d).map(([f, v]) => f + ': ' + v[0] + ' ≠ ' + v[1]).join(' | ')); if (d.k && !opt.cont) break; }
    }
    return out;
  };
})();
