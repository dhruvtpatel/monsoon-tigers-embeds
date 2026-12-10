/* Final fixes, loaded last: media corrections, annotation targets, and the "Image:" credit line
   that teammates' pages put before their Sources line. */
(() => {
const M = window.MEDIA, P = window.PAGES;
M['tevaram-rameswaram'].credit.lic = 'Public Domain Mark 1.0';
// annotation targets (old slugs from the first build pointed nowhere)
const fixLinks = {
  'rm-gemini11': { 2: 'ramanathaswamy-temple-rameswaram', 3: 'sri-kurmanatha-swamy-temple-srikurmam' },
  'rm-adams-bridge': { 1: 'rameswaram-geography-and-water', 2: 'rm-h-1964', 3: 'tour-ramayana' },
  'corridor3': { 4: 'rm-d-corridors' },
  'sk-inscribed-pillar': { 1: 'sk-h-1990' },
  'sk-chakra-shankha': { 1: 'sk-d-tank' },
  'angkor': { 5: 'sk-d-kurma' },
};
Object.entries(fixLinks).forEach(([m, o]) => Object.entries(o).forEach(([i, l]) => { M[m].annotations[i - 1].link = l; }));
// Soundwalk rebuilt without the waves: one recording per temple
Object.assign(M.soundwalk, {
  title: 'Soundwalk: Rameswaram, Srikurmam, Puri',
  desc: 'A four-minute track built from three openly licensed recordings, one for each temple.',
  credit: { by: 'Monsoon Tigers, from Vis M (CC BY 4.0), Ramakrishnan Murthy et al. (CC BY-SA 4.0), and Prateek Pattanaik (CC BY-SA 4.0)', lic: 'CC BY-SA 4.0', url: '#/soundwalk' },
  date: '2026 (assembled)', spatial: 'Rameswaram, Srikurmam and Puri', tags: ['pilgrimage', 'coastal'],
  cues: [
    { s: 0, e: 80, t: 'Rameswaram', d: 'Nadaswaram and thavil, the reed and drum heard at Tamil temple rituals.', img: 'rm-prakaram-gitakart', link: 'rm-d-corridors' },
    { s: 80, e: 160, t: 'Srikurmam', d: 'Tyagaraja\'s Telugu kriti "Evvare Ramayya Nee Sari," a song to Rama, another avatar of Vishnu.', img: 'sk-vimana-side', link: 'srikurmam-history' },
    { s: 160, e: 240, t: 'Puri', d: 'Canto 17 of Upendra Bhanja\'s Odia Rama poem Baidehisha Bilasa, sung.', img: 'pu-temple-wall', link: 'puri-history' } ],
});

// media text cleanup
const set = (k, o) => Object.assign(M[k], o);
set('tevaram-rameswaram', { desc: 'A Tevaram hymn by the 8th-century saint Sundarar to Shiva at Tiruketheeswaram, near Mannar in Sri Lanka, the temple at the far end of the causeway from Rameswaram. Sung by Jaya Ramamurthy.' });
set('chant-srikurmam', { desc: M['chant-srikurmam'].desc.replace(/ Not recorded at Srikurmam[;.].*$/, '') });
set('soundwalk', { connects: 'Rameswaram, Srikurmam and Puri' });
set('rec-ocean', { desc: 'Two minutes of waves breaking, used as background sound in the Agni Tirtham and storm interactives.' });
set('pu-narendra-tank', { desc: 'Narendra Pokhari, a large tank in Puri where stand-in images of the gods are rowed during the summer Chandan Yatra.' });
set('mural', { desc: 'A painting from the temple corridors, apparently showing Krishna dancing on the hoods of the serpent Kaliya, with a serpent wife pleading at right. Kaliya had poisoned the Yamuna until Krishna subdued him.' });
delete M['rec-sama'];
// American spelling, as in the page text
const US = [[/colour/g, 'color'], [/Colour/g, 'Color'], [/centre/g, 'center'], [/travelled/g, 'traveled'], [/travellers/g, 'travelers'], [/Travellers/g, 'Travelers'], [/labelled/g, 'labeled'], [/draughtsman/g, 'draftsman'], [/north-east/g, 'northeast']];
const am = (t) => (typeof t === 'string' ? US.reduce((x, [a, b]) => x.replace(a, b), t) : t);
Object.values(M).forEach((m) => { ['title', 'desc', 'alt', 'connects'].forEach((f) => { m[f] = am(m[f]); }); (m.annotations || []).forEach((a) => { a.t = am(a.t); a.d = am(a.d); }); });
// Credit with a link to the repository that holds the file
const REPO = [['commons.wikimedia.org', 'Wikimedia Commons'], ['gutenberg.org', 'Project Gutenberg'], ['archive.org', 'Internet Archive'], ['wellcomecollection.org', 'Wellcome Collection']];
window.MT_REPO = (u) => { const r = REPO.find(([d]) => (u || '').includes(d)); return r ? r[1] : null; };
window.MT_CREDIT = (m) => {
  const u = m.credit.url || '', name = window.MT_REPO(u), by = m.credit.by, lic = m.credit.lic;
  if (!name) return `${by}, ${lic}`;
  const link = `<a href="${u}" target="_blank" rel="noopener">${name}</a>`;
  return by.includes(name) ? `${by.replace(name, link)}, ${lic}` : `${by}, ${lic}, via ${link}`;
};
// Image line before Sources, as on teammates' pages
Object.values(P).forEach((p) => {
  const m = M[p.media]; if (!m || m.kind === 'audio' || !p.body || !p.body.includes('<p class="srcs"><small>Sources: ')) return;
  if (p.type === 'path' || p.layout === 'image-header') return;
  p.body = p.body.replace('<p class="srcs"><small>Sources: ', `<p class="srcs"><small>Image: "${m.title}." ${window.MT_CREDIT(m)}.<br>Sources: `);
});
})();
