/* Monsoon Tigers skin for the live Scalar book. Renders the page exactly as the local preview
   (~/monsoon-tigers-mock) does, then hides Scalar's own rendering of the same content.
   Add ?noskin to a page URL to see Scalar's own rendering. Built by build-skin.js; do not edit by hand. */
(function () {
  if (window.__mtSkin) return; window.__mtSkin = 1;
  var BASE = 'https://dhruvtpatel.github.io/monsoon-tigers-embeds/';
  var B = 'https://scalar.fas.harvard.edu/haa-81-art-of-monsoon-asia/';
  var d = document;
  function release() { var e = d.getElementById('mt-pre'); if (e) e.parentNode.removeChild(e); }
  function fail(e) {
    if (e) console.error('[mt-skin]', e);
    var w = d.getElementById('mtw'); if (w) w.parentNode.removeChild(w);
    var c = d.getElementById('mt-hide'); if (c) c.parentNode.removeChild(c);
    window.__mtSkinOK = false; release();
  }
  if (/[?&]noskin\b/.test(location.search)) { release(); return; }

  /* ---------- data from the local preview ---------- */
  try {
{
/* Media items. In Scalar each of these would be a media page (media/<slug>) with dcterms metadata.
   Annotations use fractional coordinates of the image (x, y, w, h). */
const CC = (by, lic, url) => ({ by, lic, url });
window.MEDIA = {
  /* ---------------- Rameswaram ---------------- */
  'rm-gemini11': { file: 'rm-gemini11.jpg', title: 'India and Ceylon from Gemini 11 (1966)',
    desc: 'Photographed by the crew of Gemini 11 on 14 September 1966. The Indian peninsula fills the frame, with Sri Lanka at right; the pale shallows between them mark the Palk Bay and the line of shoals toward Rameswaram.',
    date: '14 September 1966', temporal: '1966', spatial: 'Indian subcontinent and Sri Lanka, seen from orbit', coverage: '9.29, 79.32',
    credit: CC('NASA', 'Public domain', 'https://commons.wikimedia.org/wiki/File:India_and_Ceylon_as_seen_from_the_orbiting_Gemini-11_spacecraft.jpg'),
    tags: ['setu', 'sea'],
    annotations: [
      { x: .72, y: .48, w: .27, h: .27, t: 'Sri Lanka', d: 'Lanka of the Ramayana, across the strait from Rameswaram.' },
      { x: .6, y: .47, w: .1, h: .1, t: 'Palk Bay and the shallows', d: 'The light-coloured water is shallow sea. Rameswaram sits at its southern edge, roughly where the shoals reach toward Sri Lanka (position approximate).', link: 'ramanathaswamy-temple' },
      { x: .55, y: .12, w: .3, h: .2, t: 'Bay of Bengal', d: 'Srikurmam lies far up this coast, about 1,100 km north of Rameswaram (outside this frame).', link: 'sri-kurmanatha-swamy-temple' } ] },
  'rm-galpota': { file: 'rm-galpota.jpg', title: 'The Galpota, Polonnaruwa',
    desc: 'The Galpota, or "stone book," at Polonnaruwa in Sri Lanka: a slab about eight meters long carved with an inscription of Nissankamalla (r. c. 1187-1196), with elephants on its end. Photographed 2013.',
    date: '15 January 2013', temporal: '2013', spatial: 'Polonnaruwa, Sri Lanka', coverage: '7.947, 81.001',
    credit: CC('Ji-Elle', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Polonnaruwa-Gal_Pota_(1).jpg'),
    tags: ['inscription'] },
  'rm-adams-bridge': { file: 'rm-adams-bridge.jpg', title: "Adam's Bridge (Rama Setu) from ASTER, 2020",
    desc: "A NASA ASTER satellite image of the chain of limestone shoals between Pamban Island and Mannar Island, acquired 25 March 2020. NASA describes the chain as about 48 km long. Inset: location within the Palk Strait.",
    date: '25 March 2020', temporal: '2020', spatial: 'Palk Strait between Pamban Island (India) and Mannar Island (Sri Lanka)', coverage: '9.12, 79.52',
    credit: CC('NASA/METI/AIST/Japan Space Systems, and U.S./Japan ASTER Science Team', 'Public domain', "https://commons.wikimedia.org/wiki/File:Adam%27s_Bridge,_India-Sri_Lanka_(ASTER).jpg"),
    tags: ['setu', 'sea'],
    annotations: [
      { x: .01, y: .06, w: .21, h: .25, t: 'Pamban Island', d: 'The island of Rameswaram. The temple stands on its north-east side.', link: 'ramanathaswamy-temple' },
      { x: .28, y: .43, w: .14, h: .15, t: 'The tip at Dhanushkodi', d: 'The long spit ends near Dhanushkodi, the town destroyed by the cyclone of December 1964.', link: 'storm-1964' },
      { x: .44, y: .62, w: .33, h: .16, t: 'The shoals', d: "In the Ramayana, Rama's army builds a bridge to Lanka. Pilgrims call this line of shoals Rama Setu; on English maps it is Adam's Bridge." , link: 'term-setu' },
      { x: .82, y: .67, w: .17, h: .17, t: 'Mannar Island, Sri Lanka', d: 'The Sri Lankan end of the chain.' } ] },
  beach: { file: 'beach.jpg', title: 'Agni Tirtham, Rameswaram', desc: 'Pilgrims on the steps and in the shallows at Agni Tirtham, the stretch of sea just east of the Ramanathaswamy Temple, where they bathe before the 22 wells inside, May 2015.',
    date: '11 May 2015', temporal: '2015', spatial: 'Agni Tirtham, east of the Ramanathaswamy Temple, Rameswaram', coverage: '9.2885, 79.3200',
    credit: CC('S. P. Krishnamurthy (எஸ். பி. கிருஷ்ணமூர்த்தி)', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Agni_theerth,_Rameshwaram,_Tamilnadu,_India.jpg'), tags: ['tirtha', 'sea'] },
  'rm-gopuram-east': { file: 'rm-gopuram-east.jpg', title: 'Gopuram of the Ramanathaswamy Temple', desc: 'A gateway tower (gopuram) of the Ramanathaswamy Temple in early morning light, 2008.',
    date: '14 June 2008', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('Mathanagopal', 'CC BY 3.0', 'https://commons.wikimedia.org/wiki/File:Rameswaram_Gopuram.jpg'), tags: ['gopuram'] },
  'rm-gopuram-tower': { file: 'rm-gopuram-tower.jpg', title: 'Main gateway tower, Rameswaram', desc: 'The main gopuram of the temple, with its painted stucco tiers, seen from the street.',
    spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('Jyothis', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Rameswaram_Temple_Tower.jpg'), tags: ['gopuram'] },
  'rm-corridor-night': { file: 'rm-corridor-night.jpg', title: 'The temple at night', desc: 'A lit gateway tower of the Ramanathaswamy Temple after dark, with pilgrims on the street below.',
    spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('Shajinss', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_night_view.jpg'), tags: ['gopuram'] },
  'rm-salt-1809': { file: 'rm-salt-1809.jpg', title: '"Pagoda at Ramisseram," Henry Salt, 1809', desc: 'Aquatint after Henry Salt, published 1809. Salt travelled in South Asia as secretary and draughtsman to Viscount Valentia. The view shows a great gateway tower above walled enclosures, with an elephant in the forecourt.',
    date: '1809', temporal: '1809', spatial: 'Rameswaram (as "Ramisseram")', coverage: '9.288106, 79.317282',
    credit: CC('Henry Salt (British Library)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:*%22Pagoda_at_Ramisseram,%22_by_Henry_Salt,_1809*_(BL).jpg'), tags: ['gopuram', 'historic'],
    annotations: [
      { x: .22, y: .26, w: .33, h: .32, t: 'The gateway tower', d: 'A gopuram rises above the enclosure walls, much as it does today.', link: 'term-gopuram' },
      { x: .45, y: .7, w: .14, h: .18, t: 'Temple elephant', d: 'An elephant crosses the forecourt; elephants also appear inside the galleries in the 1841 procession scene.', link: 'media/rm-saltykov-procession' },
      { x: .6, y: .5, w: .38, h: .3, t: 'Pillared halls and walls', d: 'Low pillared buildings and walls surround the tower: the enclosures that the Setupatis kept extending.' } ] },
  'rm-saltykov-procession': { file: 'rm-saltykov-procession.jpg', title: 'Religious procession in the galleries of Rameswaram, 1841', desc: 'Lithograph after a drawing by Prince Alexei Saltykov, who visited Rameswaram in June 1841; published around 1851. A procession with elephants, musicians and dancers moves through a pillared gallery.',
    date: 'Drawn June 1841; published c. 1851', temporal: '1841', spatial: 'Rameswaram ("Ramisseram près de Ceylan")', coverage: '9.288106, 79.317282',
    credit: CC('After Alexei Dmitriyevich Saltykov', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Religious_Procession_in_the_Galleries_of_the_Convent_of_Ramisseram_near_Ceylan,_June_1841.jpg'), tags: ['prakara', 'historic'],
    annotations: [
      { x: .17, y: .14, w: .48, h: .32, t: 'Elephants inside the gallery', d: 'Riders sit on elephants within the corridor: the galleries were wide enough for temple processions.' },
      { x: .02, y: .44, w: .26, h: .44, t: 'Musicians', d: 'Men with drums and instruments lead part of the procession.' },
      { x: .3, y: .5, w: .38, h: .4, t: 'Dancers', d: 'Women dancers move with the procession, a role recorded at many South Indian temples in this period.' },
      { x: .86, y: .44, w: .13, h: .5, t: 'A European visitor', d: 'A man in a top hat watches from the right. The print was made for European buyers.' } ] },
  'watercolor-1849': { file: 'watercolor-1849.jpg', title: 'Entrance to the Temple, Rameswaram, c. 1849', desc: 'Watercolour by W. G. P. Jenkins, William W. Whelpdale and Ravanat Naik, about 1849 (British Library). A long colonnade recedes toward a doorway, its pillars carved with figures.',
    date: 'c. 1849', temporal: '1849', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('W. G. P. Jenkins, William W. Whelpdale and Ravanat Naik (British Library)', 'Public domain', 'https://commons.wikimedia.org/wiki/File:*Entrance_to_the_Temple,_Rameswaram._Drawn_by_W.G.P._Jenkins,_William_W._Whelpdale_and_Ravanat_Naik;_a_watercolor,_c.1849*_(BL).jpg'), tags: ['prakara', 'historic'] },
  corridor3: { file: 'corridor3.jpg', title: 'The third corridor, Ramanathaswamy Temple', desc: 'Looking down one arm of the third corridor, with painted ceiling medallions, sculpted brackets and raised platforms on both sides.',
    date: '4 October 2021', temporal: '2021', spatial: 'Third prakara, Ramanathaswamy Temple', coverage: '9.288106, 79.317282',
    credit: CC('Rangan Datta Wiki', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_corridor_03.jpg'), tags: ['prakara'],
    annotations: [
      { x: .38, y: .0, w: .26, h: .2, t: 'Painted ceiling', d: 'Medallions are painted down the length of the ceiling; the colours are modern repainting.' },
      { x: .14, y: .02, w: .2, h: .3, t: 'Sculpted brackets', d: 'Brackets at the tops of the pillars are carved as rearing animals and painted.' },
      { x: .0, y: .58, w: .3, h: .3, t: 'Raised platforms', d: 'Long plinths run along both sides of the walkway, between the pillars and the central path.' },
      { x: .5, y: .55, w: .1, h: .1, t: 'Pilgrims, far away', d: 'The tiny figures at the vanishing point show how long this single arm is.', link: 'w-corridor' } ] },
  corridor1: { file: 'corridor1.jpg', title: 'A corridor of the Ramanathaswamy Temple', desc: 'Another view along the pillared corridors, with a pilgrim walking toward the camera.',
    date: '4 October 2021', spatial: 'Ramanathaswamy Temple', coverage: '9.288106, 79.317282',
    credit: CC('Rangan Datta Wiki', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_corridor_01.jpg'), tags: ['prakara'] },
  'rm-corridor-02': { file: 'rm-corridor-02.jpg', title: 'Corridor with painted ceiling', desc: 'Corridor view with ceiling medallions and the yellow-painted pillars.',
    date: '4 October 2021', spatial: 'Ramanathaswamy Temple', coverage: '9.288106, 79.317282',
    credit: CC('Rangan Datta Wiki', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_corridor_02.jpg'), tags: ['prakara'] },
  'rm-corridor-04': { file: 'rm-corridor-04.jpg', title: 'Corridor, wide view', desc: 'Wide view of a corridor arm with visitors at the far end.',
    date: '4 October 2021', spatial: 'Ramanathaswamy Temple', coverage: '9.288106, 79.317282',
    credit: CC('Rangan Datta Wiki', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Ramanathaswamy_Temple_corridor_04.jpg'), tags: ['prakara'] },
  'rm-kilavan-setupati': { file: 'rm-kilavan-setupati.jpg', title: 'Portrait statue of Kilavan Setupati', desc: 'Painted statue of Raghunatha Setupati II, known as Kilavan Setupati, standing with joined hands in the Rameswaram temple. The photographer dates his rule to 1671-1710.',
    date: '17th-18th c. (statue); photographed 2012', temporal: '1671 - 1710 CE', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('Balajijagadesh', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Kilavan_Sethupathi.JPG'), tags: ['setupati', 'anjali'] },
  'rm-thirumalai-setupati': { file: 'rm-thirumalai-setupati.jpg', title: 'Portrait statue of Thirumalai Setupati', desc: 'Painted statue identified as Thirumalai Setupati, in the Rameswaram temple, hands joined in worship.',
    date: '17th c. (statue); photographed 2012', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('Balajijagadesh', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Thirumalai_Sethupathi.JPG'), tags: ['setupati', 'anjali'] },
  'rm-vijayaraghunatha-setupati': { file: 'rm-vijayaraghunatha-setupati.jpg', title: 'Portrait statue of Vijayaraghunatha Setupati', desc: 'Painted statue identified as Vijayaraghunatha Setupati, in the Rameswaram temple.',
    date: '18th c. (statue); photographed 2012', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: '9.288106, 79.317282',
    credit: CC('Balajijagadesh', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Vijayaraghunatha_Sethupathi.JPG'), tags: ['setupati', 'anjali'] },
  'rm-dhanushkodi-church': { file: 'rm-dhanushkodi-church.jpg', title: 'Ruined church at Dhanushkodi', desc: 'The shell of a church at Dhanushkodi, the town at the tip of Pamban Island destroyed by the cyclone of December 1964. Photographed 2009.',
    date: '6 October 2009', temporal: '1964', spatial: 'Dhanushkodi, Pamban Island', coverage: '9.152, 79.445',
    credit: CC('Thachan.makan', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Dhanushkodi_church_ruin.jpg'), tags: ['sea'] },

  /* ---------------- Srikurmam ---------------- */
  vimana: { file: 'vimana.jpg', title: 'Vimana of the Sri Kurmanatha Swamy Temple', desc: 'The tower over the sanctum, with smaller shrines at right. A tall flag post (dhvajastambha) stands at left.',
    spatial: 'Srikurmam, Srikakulam district, Andhra Pradesh', coverage: '18.269957, 84.006487',
    credit: CC('SuryakumarBV', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Sri_Kurmam.jpg'), tags: ['vimana', 'dhvaja'] },
  'sk-vimana-cc0': { file: 'sk-vimana-cc0.jpg', title: 'Vimana, close view', desc: 'The sanctum tower in strong sun, its tiers covered in sculpted niches.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_01.jpg'), tags: ['vimana'] },
  'sk-vimana-side': { file: 'sk-vimana-side.jpg', title: 'Sanctum and subsidiary shrines', desc: 'The vimana with the smaller whitewashed shrines that cluster around it.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_03.jpg'), tags: ['vimana'] },
  'sk-vimana-c': { file: 'sk-vimana-c.jpg', title: 'Temple tower above the enclosure wall', desc: 'The tower seen over the long enclosure wall.',
    date: '18 February 2017', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('Rahmanuddin (రహ్మానుద్దీన్)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Srikurmanatha_swamy_temple,_Srikurmam,_Srikakulam_vimanam_10.jpg'), tags: ['vimana'] },
  'sk-court': { file: 'sk-court.jpg', title: 'Shrines in the inner courtyard', desc: 'Whitewashed shrines and the paved courtyard inside the enclosure.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_02.jpg'), tags: ['vimana'] },
  'sk-dhvaja-court': { file: 'sk-dhvaja-court.jpg', title: 'Flag post on its stepped base', desc: 'A dhvajastambha (flag post) rises from a stepped stone base beside the sanctum tower, with a pillared hall behind.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_04.jpg'), tags: ['dhvaja', 'mandapa'] },
  'sk-outer-wall': { file: 'sk-outer-wall.jpg', title: 'Outer wall of the temple', desc: 'The weathered outer wall and sculpted niches, seen from the garden.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_05.jpg'), tags: ['vimana'] },
  'sk-inscribed-pillar': { file: 'sk-inscribed-pillar.jpg', title: 'Inscribed pillar', desc: 'A pillar shaft covered with an inscription in Telugu script. Pillars like this one carry much of the temple\'s written history.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_06.jpg'), tags: ['inscription'],
    annotations: [{ x: .1, y: .28, w: .8, h: .42, t: 'Lines of Telugu script', d: 'Naidu counted 208 inscriptions at Srikurmam, mostly in Telugu and Sanskrit.', link: 'w-inscriptions' }] },
  'sk-pillar-a': { file: 'sk-pillar-a.jpg', title: 'Carved pillar', desc: 'A lathe-turned and carved stone pillar, with stacked rings and square blocks.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_07.jpg'), tags: ['mandapa'] },
  'sk-pillar-b': { file: 'sk-pillar-b.jpg', title: 'Pillar with inscribed base', desc: 'A slender pillar whose lower block carries lines of text.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_12.jpg'), tags: ['mandapa', 'inscription'] },
  'sk-pillar-reliefs': { file: 'sk-pillar-reliefs.jpg', title: 'Pillar with figural reliefs', desc: 'A pillar carved on every face with small figural panels.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_14.jpg'), tags: ['mandapa'] },
  'sk-chakra-shankha': { file: 'sk-chakra-shankha.jpg', title: 'Discus and conch painted on a wall', desc: "Vishnu's discus (chakra) and conch (shankha), painted in red on a whitewashed wall inside the temple.",
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_13.jpg'), tags: ['chakra'],
    annotations: [{ x: .08, y: .18, w: .38, h: .55, t: 'Chakra', d: 'The discus. In the tank legend Vishnu cuts the lake with it.', link: 'shveta-pushkarini' }, { x: .55, y: .18, w: .38, h: .55, t: 'Shankha', d: 'The conch, the other emblem Vishnu carries.' }] },
  'sk-corridor-a': { file: 'sk-corridor-a.jpg', title: 'Pillared ambulatory', desc: 'A pillared walkway around the shrine, its stone columns set on a low plinth.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_41.jpg'), tags: ['prakara', 'mandapa'] },
  'sk-corridor-b': { file: 'sk-corridor-b.jpg', title: 'Ambulatory, second view', desc: 'The same pillared walkway, looking along its length.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_46.jpg'), tags: ['prakara', 'mandapa'] },
  'sk-tortoises': { file: 'sk-tortoises.jpg', title: 'Live tortoises kept at the temple', desc: 'Star tortoises gathered in an enclosure in the temple premises. The photographer notes that the temple keeps live tortoises in reverence for Kurma.',
    date: '1 July 2021', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_15.jpg'), tags: ['kurma'] },
  'sk-tank-mandapa': { file: 'sk-tank-mandapa.jpg', title: 'Pavilion on the bank of the tank', desc: 'A pillared pavilion (mandapa) by the water of the temple tank.',
    date: '1 July 2021', spatial: 'Shveta Pushkarini, Srikurmam', coverage: '18.2695, 84.0075',
    credit: CC('G.N. Subrahmanyam', 'CC0', 'https://commons.wikimedia.org/wiki/File:11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_16.jpg'), tags: ['pushkarini', 'mandapa', 'tirtha'] },
  'sk-kurma-statue': { file: 'sk-kurma-statue.jpg', title: 'Modern statue of Kurmavatara', desc: 'A recent statue in the temple grounds, labelled in Telugu "2. Kurmavataramu": the second avatar, shown with a four-armed upper body rising from a tortoise. It belongs to a modern series of the avatars, not to the medieval temple.',
    date: 'Modern; photographed 18 February 2017', spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('Rahmanuddin (రహ్మానుద్దీన్)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Srikurmanatha_swamy_temple,_Srikurmam,_Srikakulam_Kurmavatara.jpg'), tags: ['kurma', 'avatar'] },
  'sk-pushkarini-b': { file: 'sk-pushkarini-b.jpg', title: 'Shveta Pushkarini', desc: 'The temple tank from its paved bank.',
    date: '18 February 2017', spatial: 'Shveta Pushkarini, Srikurmam', coverage: '18.2695, 84.0075',
    credit: CC('Rahmanuddin (రహ్మానుద్దీన్)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Srikurmanatha_swamy_temple,_Srikurmam,_Srikakulam_Pushkarini.jpg'), tags: ['pushkarini', 'tirtha'] },
  'sk-pushkarini-c': { file: 'sk-pushkarini-c.jpg', title: 'Shveta Pushkarini, with a small shrine', desc: 'The tank bank with a small shrine and pilgrims.',
    date: '18 February 2017', spatial: 'Shveta Pushkarini, Srikurmam', coverage: '18.2695, 84.0075',
    credit: CC('Rahmanuddin (రహ్మానుద్దీన్)', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Srikurmanatha_swamy_temple,_Srikurmam,_Srikakulam_pushkarini_09.jpg'), tags: ['pushkarini', 'tirtha'] },
  tank: { file: 'tank.jpg', title: 'Shveta Pushkarini, open water', desc: 'The broad tank, with a small pavilion standing in the water.',
    spatial: 'Shveta Pushkarini, Srikurmam', coverage: '18.2695, 84.0075',
    credit: CC('Prasadgr83', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Swetha_Pushkarini_02.jpg'), tags: ['pushkarini', 'tirtha'] },
  gopuram: { file: 'gopuram.jpg', title: 'Gateway, Sri Kurmanatha Swamy Temple', desc: 'A whitewashed gateway tower of the Srikurmam temple.',
    spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('Unknown', 'Public domain', 'https://commons.wikimedia.org/wiki/File:Gopuram_of_Kurmanathaswamy_Temple,_Srikurmam.jpg'), tags: ['gopuram'] },
  mural: { file: 'mural.jpg', title: 'Wall painting: Krishna on the serpent Kaliya', desc: 'A painting from the temple corridors, apparently showing Krishna dancing on the hoods of the serpent Kaliya, with a serpent wife pleading at right. Another water story: Kaliya poisoned the Yamuna until Krishna subdued him.',
    spatial: 'Srikurmam', coverage: '18.269957, 84.006487',
    credit: CC('Adityamadhav83', 'CC BY-SA 3.0', 'https://commons.wikimedia.org/wiki/File:Paintings_at_srikurmam_Temple_walls_02.jpg'), tags: ['avatar'] },
  angkor: { file: 'angkor.jpg', title: 'The churning of the ocean, Angkor Wat', desc: 'Detail of the churning relief in the east gallery of Angkor Wat, 12th century: Vishnu at the centre, the tortoise Kurma below, gods and demons hauling the serpent on either side.',
    date: '12th century', temporal: '1113 - 1150 CE', spatial: 'Angkor Wat, Siem Reap, Cambodia', coverage: '13.4125, 103.867',
    credit: CC('Michael Gunther', 'CC BY-SA 4.0', 'https://commons.wikimedia.org/wiki/File:Vishnu_Churning_the_Sea_of_Milk_Angkor_Wat_0749.jpg'), tags: ['kurma', 'manthana', 'avatar'],
    annotations: [
      { x: .3, y: .02, w: .3, h: .17, t: 'A figure flying above', d: 'Usually identified as Indra, hovering over the scene.' },
      { x: .3, y: .25, w: .38, h: .42, t: 'Vishnu', d: 'Vishnu presides over the churning from the centre of the relief.' },
      { x: .0, y: .34, w: .2, h: .38, t: 'Hauling the serpent', d: 'Gods and demons pull the serpent Vasuki back and forth, turning the mountain.' },
      { x: .8, y: .34, w: .2, h: .38, t: 'The other side', d: 'The opposing team pulls from the other end.' },
      { x: .14, y: .76, w: .7, h: .22, t: 'Kurma, the tortoise', d: 'Vishnu as a tortoise holds the mountain from below. At Srikurmam this figure is the god in the sanctum.', link: 'kurma-image' },
      { x: .0, y: .12, w: .25, h: .2, t: 'Apsaras', d: 'Small dancing figures fill the sky, born from the churned ocean.' } ] },
  'angkor-kurma': { file: 'angkor-kurma.jpg', title: 'Kurma at Angkor Wat, close view', desc: 'The head and shell of the tortoise at the base of the churning relief.',
    date: '12th century', spatial: 'Angkor Wat', coverage: '13.4125, 103.867',
    credit: CC('Greg Willis', 'CC BY-SA 2.0', 'https://commons.wikimedia.org/wiki/File:Lord_Kurma,_avatar_of_Vishnu_(3834888100).jpg'), tags: ['kurma', 'manthana'] },

  /* ---------------- sound ---------------- */
  soundwalk: { kind: 'audio', file: 'soundwalk.mp3', title: 'Soundwalk: from the sea to the sanctum, and up the coast', desc: 'A 3:53 listening track we assembled from three openly licensed recordings: waves, a nadaswaram and thavil performance, and a Sama Veda chant.',
    date: '2026 (assembled)', spatial: 'Rameswaram → Bay of Bengal → Srikurmam', coverage: '9.288106, 79.317282',
    credit: CC('Monsoon Tigers, from Luftrum (CC BY 3.0), Vis M (CC BY 4.0), Puranastudy (CC BY-SA 4.0)', 'CC BY-SA 4.0', '#/sources'), tags: ['sea', 'tirtha'],
    cues: [
      { s: 0, e: 48, t: 'Agni Tirtham', d: 'Waves. Pilgrims at Rameswaram begin in the sea, east of the temple, before entering. (Recording: Luftrum, "Ocean waves crushing".)', img: 'beach', link: 'tirthas' },
      { s: 48, e: 136, t: 'The corridors', d: 'Nadaswaram and thavil, the double-reed and drum heard at Tamil temple rituals. Imagine the long walk past the Setupati portraits toward the shrine. (Recording: Vis M.)', img: 'corridor3', link: 'ramanathaswamy-temple' },
      { s: 136, e: 162, t: 'Up the coast', d: 'The sea again: about 1,100 km of Bay of Bengal coastline lie between Rameswaram and Srikurmam.', img: 'rm-gemini11', link: 'choose-your-path' },
      { s: 162, e: 233, t: 'Srikurmam', d: 'A Sama Veda chant, as we turn to the temple of the tortoise. (Recording: Puranastudy.)', img: 'vimana', link: 'sri-kurmanatha-swamy-temple' } ] },
};

}
{
/* Final-site patch: shared tag set, alt text and an outward connection for every image.
   Shared tags (team list): coastal, bay-of-bengal, tank, wells, tirtha, cyclone, ramayana, kurma,
   churning-of-the-ocean, shiva, pilgrimage, setupati, donor.
   NEW tags proposed by us (tell the group): vishnu, linga, gopuram, vimana, corridor, inscription,
   flag-post, eastern-ganga, travellers-views. */
const PATCH = {
  'rm-gemini11': ['India and Sri Lanka seen from orbit, with pale shallow water between them.', ['coastal', 'bay-of-bengal', 'ramayana'], 'Monsoon: the whole Bay of Bengal rim, Trincomalee at right edge'],
  'rm-galpota': ['A long stone slab resting on low stone supports, its top covered in rows of carved script and its end carved with elephants.', ['inscription'], 'Sri Lankan patrons across the strait, as at Trincomalee'],
  'rm-adams-bridge': ['Satellite view of a chain of sandbanks running diagonally between two islands.', ['ramayana', 'coastal', 'pilgrimage'], 'Ramayana crossing → Trincomalee and Prambanan'],
  beach: ['Pilgrims on stone steps and in the shallow sea beside a railing, with pink pavilions along the shore.', ['coastal', 'tirtha', 'pilgrimage'], 'Monsoon coast; compare Chandrabhaga Beach at Konark'],
  'rm-gopuram-east': ['A tall tiered gateway tower, cream-coloured, rising over the temple wall at dawn.', ['gopuram', 'shiva', 'pilgrimage'], 'Shiva temples at Trincomalee and the Shore Temple'],
  'rm-gopuram-tower': ['A painted gateway tower above a street with parked vehicles.', ['gopuram', 'shiva'], 'Shiva temples at Trincomalee and the Shore Temple'],
  'rm-corridor-night': ['A gateway tower lit with coloured lights at night, pilgrims below.', ['gopuram', 'pilgrimage'], 'Pilgrimage, shared with Trincomalee'],
  'rm-salt-1809': ['Hand-coloured print of a temple tower behind walls, an elephant crossing the yard.', ['travellers-views', 'gopuram'], 'Konark: "1809: The first survey view"'],
  'rm-saltykov-procession': ['Lithograph of a procession with elephants, musicians and dancers inside a pillared hall.', ['travellers-views', 'corridor', 'pilgrimage'], 'Colonial-era views at Konark and the Shore Temple'],
  'watercolor-1849': ['Watercolour of a long carved colonnade receding to a doorway.', ['travellers-views', 'corridor'], 'Colonial-era views at Konark and the Shore Temple'],
  corridor3: ['A very long corridor of yellow pillars with a painted ceiling, tiny figures far away.', ['corridor', 'setupati', 'pilgrimage'], 'Setupati patronage; pilgrim routes shared with Trincomalee'],
  corridor1: ['A corridor of painted pillars with a single walker in the distance.', ['corridor', 'setupati'], 'Setupati patronage'],
  'rm-corridor-02': ['Corridor with circular painted medallions on the ceiling.', ['corridor', 'setupati'], 'Setupati patronage'],
  'rm-corridor-04': ['Wide view down a pillared corridor with visitors at the end.', ['corridor', 'setupati'], 'Setupati patronage'],
  'rm-kilavan-setupati': ['Painted statue of a standing king with joined hands, wearing a turban and sash.', ['setupati', 'donor'], 'Donor portraits: compare Narasimha I at Konark'],
  'rm-thirumalai-setupati': ['Painted statue of a standing man with joined hands and a dagger at his waist.', ['setupati', 'donor'], 'Donor portraits: compare Narasimha I at Konark'],
  'rm-vijayaraghunatha-setupati': ['Painted statue of a standing king with joined hands.', ['setupati', 'donor'], 'Donor portraits: compare Narasimha I at Konark'],
  'rm-dhanushkodi-church': ['Ruined stone church facade standing in sand under a blue sky.', ['cyclone', 'coastal'], 'Cyclone: compare the 2004 tsunami at the Shore Temple'],
  vimana: ['Carved stone temple tower with a tall flag post at left.', ['vimana', 'flag-post', 'vishnu'], 'Eastern Ganga patronage → Konark'],
  'sk-vimana-cc0': ['Close view of a stone temple tower covered in carved niches.', ['vimana', 'eastern-ganga'], 'Eastern Ganga patronage → Konark'],
  'sk-vimana-side': ['Temple tower beside whitewashed shrines in a paved courtyard.', ['vimana', 'eastern-ganga'], 'Eastern Ganga patronage → Konark'],
  'sk-vimana-c': ['Temple tower seen above a long weathered wall.', ['vimana'], 'Coastal Kalinga, compare Konark'],
  'sk-court': ['Whitewashed shrines around a paved courtyard.', ['vimana', 'vishnu'], 'Eastern Ganga patronage → Konark'],
  'sk-dhvaja-court': ['A tall flag post on a stepped stone base in a courtyard.', ['flag-post', 'vishnu'], 'West-facing image; compare the Shore Temple tower that faces the sea'],
  'sk-outer-wall': ['Weathered outer wall of a temple with sculpted niches.', ['eastern-ganga'], 'Eastern Ganga patronage → Konark'],
  'sk-inscribed-pillar': ['Stone pillar shaft covered in lines of Telugu script.', ['inscription', 'eastern-ganga'], 'Inscriptions: compare the Konark copper plates and Shore Temple records'],
  'sk-pillar-a': ['Carved stone pillar with stacked rings and square blocks.', ['corridor'], 'Pillared corridors at Rameswaram'],
  'sk-pillar-b': ['Slender carved pillar with text on its lower block.', ['inscription', 'corridor'], 'Inscriptions at Konark and the Shore Temple'],
  'sk-pillar-reliefs': ['Pillar carved on every face with small figure panels.', ['corridor'], 'Pillared corridors at Rameswaram'],
  'sk-chakra-shankha': ["Red outlines of a spoked discus and a conch painted on a white wall.", ['vishnu'], 'Vishnu emblems: Shore Temple Vishnu bronzes'],
  'sk-corridor-a': ['Pillared walkway around a shrine, columns on a low plinth.', ['corridor'], 'Corridors at Rameswaram'],
  'sk-corridor-b': ['Long pillared walkway in shade.', ['corridor'], 'Corridors at Rameswaram'],
  'sk-tortoises': ['Dozens of star tortoises crowded together in an enclosure.', ['kurma'], 'Churning of the ocean → Angkor Wat'],
  'sk-tank-mandapa': ['Open pillared pavilion on the bank of a large tank.', ['tank', 'inscription'], 'Temple tank at the Shore Temple'],
  'sk-kurma-statue': ['Modern statue of a four-armed god whose lower body is a tortoise, on a plinth with a Telugu plaque.', ['kurma', 'vishnu', 'churning-of-the-ocean'], 'Churning of the ocean → Angkor Wat'],
  'sk-pushkarini-b': ['A broad temple tank seen from its paved bank.', ['tank', 'tirtha'], 'Tanks at the Shore Temple and Rameswaram'],
  'sk-pushkarini-c': ['Temple tank bank with a small shrine and people.', ['tank', 'tirtha'], 'Tanks at the Shore Temple and Rameswaram'],
  tank: ['Wide still tank with a small pavilion standing in the water.', ['tank', 'tirtha'], 'Tanks at the Shore Temple and Rameswaram'],
  gopuram: ['Whitewashed gateway tower with a wooden door.', ['gopuram'], 'Gateway towers at Rameswaram'],
  mural: ['Wall painting of a dancing figure on the hoods of a many-headed serpent.', ['vishnu'], 'Serpents and water: Konark "Serpents, sea monsters and the nine planets"'],
  angkor: ['Stone relief of a many-armed god above a giant tortoise, figures hauling a serpent on both sides.', ['churning-of-the-ocean', 'kurma', 'vishnu'], 'Angkor Wat (class lecture, Nov 17)'],
  'angkor-kurma': ['Close view of a carved tortoise head and patterned shell in grey stone.', ['kurma', 'churning-of-the-ocean'], 'Angkor Wat (class lecture, Nov 17)'],
  soundwalk: ['Audio track: waves, temple oboe and drum, waves, chant.', ['pilgrimage', 'coastal'], 'Monsoon coast, both temples'],
};
Object.entries(PATCH).forEach(([k, [alt, tags, conn]]) => { if (!window.MEDIA[k]) return; Object.assign(window.MEDIA[k], { alt, tags, connects: conn }); });

/* Audio for the Podcast quest (rights recorded) */
Object.assign(window.MEDIA, {
  'tevaram-rameswaram': { kind: 'audio', file: 'tevaram-ketheeswaram.mp3', title: 'Sundarar, Tevaram 7.80, hymn to Tiruketheeswaram (Mannar)',
    desc: "A Tevaram hymn by the 8th-century saint Sundarar to Shiva at Tiruketheeswaram, near Mannar in Sri Lanka, the temple at the far end of the causeway from Rameswaram. Sung by Jaya Ramamurthy. We found no freely licensed recording of Sambandar's or Appar's hymns to Rameswaram itself, so we chose the hymn that faces it across the strait.",
    alt: 'Audio recording of a Tamil hymn to Shiva, sung by a solo voice.', date: 'Hymn 8th century; recording modern', temporal: '700 - 799', spatial: 'Tiruketheeswaram, Mannar, Sri Lanka', coverage: '8.9600,79.9600',
    credit: { by: 'Jaya Ramamurthy (singer), via Internet Archive "Seventh Thirumurai – Sundarar"', lic: 'Public Domain Mark 1.0', url: 'https://archive.org/details/seventh_thirumurai' },
    tags: ['shiva', 'pilgrimage', 'ramayana'], connects: 'Across the strait: Mannar / Trincomalee (Sri Lanka)' },
  'chant-srikurmam': { kind: 'audio', file: 'tyagaraja-evvare-ramayya.mp3', title: 'Tyagaraja, "Evvare Ramayya Nee Sari" (excerpt)',
    desc: 'A Telugu Vaishnava kriti by Tyagaraja (1767-1847) to Rama, an avatar of Vishnu like Kurma, in raga Gangeyabhushani. Sung by Ramakrishnan Murthy with R. K. Shriramkumar (violin) and K. Arun Prakash (mridangam). First four minutes.',
    alt: 'Audio recording of a Carnatic song with voice, violin and drum.', date: 'Composition early 19th c.; recording modern', temporal: '1767 - 1847', spatial: 'Telugu Carnatic tradition', coverage: '18.269957,84.006487',
    credit: { by: 'Ramakrishnan Murthy, R. K. Shriramkumar, K. Arun Prakash (posted with the artist\'s permission)', lic: 'CC BY-SA 4.0', url: 'https://commons.wikimedia.org/wiki/File:Evvare_Ramayya_Nee_Sari-Gangeyabhushani-Adi-Tyagaraja~Ramakrishnan_Murthy-R_K_Shriramkumar-K_Arun_Prakash.wav' },
    tags: ['vishnu'], connects: 'Vishnu avatars: Kurma at Srikurmam, Rama at Rameswaram' },
});
window.MEDIA['rm-salt-1809'].connects = 'Konark: "1809: The first survey view" (same year, Mackenzie survey)';

/* v4: more distinct images and the recordings that were only inside widgets */
(() => {
const C = (u) => 'https://commons.wikimedia.org/wiki/File:' + u;
const RM = '9.288106, 79.317282', SK = '18.269957, 84.006487', PU = '19.8047, 85.8183';
const add = (k, o) => (window.MEDIA[k] = o);
add('rm-temple-saral', { file: 'rm-temple-saral.jpg', title: 'Gateway tower lit at night', desc: 'A gateway tower of the Ramanathaswamy Temple lit up after dark, 2021.', alt: 'A tall stepped gateway tower glowing orange and green against a black sky.', date: '23 March 2021', temporal: '2021', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Saral Shots', lic: 'CC BY-SA 4.0', url: C('Ramanathaswamy_Temple.jpg') }, tags: ['gopuram', 'pilgrimage'], connects: 'Gateway towers; compare Puri and Srikurmam' });
add('rm-temple-mk1', { file: 'rm-temple-mk1.jpg', title: 'Temple entrance at dusk', desc: 'The approach to a temple gateway at dusk, 2024.', alt: 'A lit temple doorway at the end of a wet paved approach, at dusk.', date: '20 December 2024', temporal: '2024', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Muralikrishna M.', lic: 'CC BY 4.0', url: C('Ramanathaswamy_Temple_Rameswaram_(1).jpg') }, tags: ['pilgrimage', 'gopuram'], connects: 'Pilgrimage' });
add('rm-temple-mk3', { file: 'rm-temple-mk3.jpg', title: 'Painted Nandi behind a screen', desc: 'The painted head of a large Nandi, the bull who faces Shiva\'s sanctum, behind a protective mesh, 2024.', alt: 'Close view of a white painted bull head with gold ornaments behind wire mesh.', date: '20 November 2024', temporal: '2024', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Muralikrishna M.', lic: 'CC BY 4.0', url: C('Ramanathaswamy_Temple_Rameswaram_(3).jpg') }, tags: ['shiva', 'linga'], connects: 'Shore Temple: a herd of Nandi bulls on the wall' });
add('rm-temple-inside', { file: 'rm-temple-inside.jpg', title: 'A corridor before the repainting', desc: 'A corridor of grey stone pillars under a painted ceiling, photographed before the recent repainting of the pillars.', alt: 'A long corridor of unpainted grey stone pillars under a colourful ceiling.', date: 'c. 2008', temporal: '2008', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Mathanagopal', lic: 'CC BY 3.0', url: C('Rameswaram_Temple_Inside.jpg') }, tags: ['corridor', 'setupati'], connects: 'Corridors; compare the 1849 watercolour' });
add('rm-prakaram-gitakart', { file: 'rm-prakaram-gitakart.jpg', title: 'The thousand-pillar corridor, 2011', desc: 'A corridor of the temple photographed in 2011, with stone pillars and ceiling lamps.', alt: 'A grey stone corridor with rows of carved pillars and two figures in the distance.', date: '10 November 2011', temporal: '2011', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Gitakart', lic: 'CC BY-SA 3.0', url: C('Thousand_pillar_prakaram.JPG') }, tags: ['corridor', 'setupati'], connects: 'Corridors at Srikurmam' });
add('rm-sugreeva-tirtha', { file: 'rm-sugreeva-tirtha.jpg', title: 'Sugriva Tirtha', desc: 'Sugriva Tirtha, a lotus-covered pond on the island, named for the monkey king of the Ramayana, 2008.', alt: 'A pond covered in lotus leaves under a bright sky.', date: '14 June 2008', temporal: '2008', spatial: 'Pamban Island (on the way to Ramar Patham)', coverage: '9.3060, 79.3130', credit: { by: 'Mathanagopal', lic: 'CC BY 3.0', url: C('Sugreevar_Theertham.jpg') }, tags: ['tirtha', 'ramayana'], connects: 'Ramayana; the island\'s other tirthas' });
add('rm-lakshmana-tank', { file: 'rm-lakshmana-tank.jpg', title: 'Lakshmana Tirtha', desc: 'Lakshmana Tirtha, one of the large tanks on Rameswaram island outside the main temple, with a pavilion in the water, 2010.', alt: 'A large green tank with a small white pavilion in the middle and palm trees behind.', date: '22 May 2010', temporal: '2010', spatial: 'West of the temple, Rameswaram', coverage: '9.2865, 79.3091', credit: { by: 'Rahul Kharade', lic: 'CC BY 3.0', url: C('Lakshman_Tank,_Rameshwaram_photos_by_RAHUL_KHARADE_-_panoramio.jpg') }, tags: ['tirtha', 'tank', 'ramayana'], connects: 'Tanks at Srikurmam, Puri and the Shore Temple' });
add('rm-harbour', { file: 'rm-harbour.jpg', title: 'Fishing boats at Pamban', desc: 'Fishing boats anchored in the shallow sea off Pamban, at the western end of Rameswaram island, near the channel to the mainland.', alt: 'Calm grey-green sea with many small boats and a low shoreline.', date: '13 February 2026 (camera date)', temporal: '2026', spatial: 'Pamban, Rameswaram island', coverage: '9.2825, 79.2083', credit: { by: 'Shajinss', lic: 'CC BY-SA 4.0', url: C('Rameswaram_harbour.jpg') }, tags: ['coastal', 'bay-of-bengal'], connects: 'Monsoon coast; compare fishermen at Puri' });
add('rm-dhanushkodi-pano', { file: 'rm-dhanushkodi-pano.jpg', title: 'Ruins of Dhanushkodi', desc: 'Roofless buildings left in the sand at Dhanushkodi after the 1964 cyclone, 2021.', alt: 'Low ruined buildings without roofs on a flat sandy shore under clouds.', date: '4 October 2021', temporal: '1964', spatial: 'Dhanushkodi, Pamban Island', coverage: '9.1520, 79.4450', credit: { by: 'Rangan Datta Wiki', lic: 'CC BY-SA 4.0', url: C('Ruins_of_Dhanushkodi_1.jpg') }, tags: ['cyclone', 'coastal'], connects: 'Cyclones: Shore Temple tsunami, Srikurmam\'s Hudhud' });
add('rm-floating-stone', { file: 'rm-floating-stone.jpg', title: 'A floating stone', desc: 'A light stone floating in a basin of water near Rama Tirtha. Such stones are shown to pilgrims as samples of the stones used to build Rama\'s bridge.', alt: 'A pale porous stone floating in murky water in a metal basin, a hand at the rim.', date: '27 January 2011', temporal: '2011', spatial: 'Near Rama Tirtha, Rameswaram', coverage: '9.2890, 79.3080', credit: { by: 'Neechalkaran', lic: 'CC BY-SA 3.0', url: C('Floating_Stone1.JPG') }, tags: ['ramayana', 'pilgrimage'], connects: 'Ramayana crossing → Prambanan, Trincomalee' });
add('pu-street-1890s', { file: 'pu-street-1890s.jpg', title: 'The street outside the temple, 1890s', desc: 'A photograph of the broad street near the Jagannatha temple in the 1890s, with the temple towers behind.', alt: 'Old sepia photograph of a wide dusty street with a few people and temple towers in the distance.', date: '1890s', temporal: '1890 - 1899', spatial: 'Bada Danda, Puri', coverage: PU, credit: { by: 'Unknown photographer', lic: 'Public domain', url: C('Street_scene_near_the_Jagannath_Temple,_Puri_in_the_1890s.JPG') }, tags: ['pilgrimage', 'travellers-views'], connects: 'Travellers\' views of Rameswaram' });
add('sk-kalingapatnam', { file: 'sk-kalingapatnam.jpg', title: 'Buddhist stupa site, Kalingapatnam', desc: 'Brick remains of a Buddhist stupa, with the round base of a small votive stupa in front, at Kalingapatnam, the old port at the mouth of the Vamsadhara about 13 km northeast of Srikurmam, 2021.', alt: 'A grassy mound ringed by low brick walls, with the round brick base of a small stupa in the foreground.', date: '1 July 2021', temporal: '2021', spatial: 'Kalingapatnam, Srikakulam district, Andhra Pradesh', coverage: '18.3307, 84.1105', credit: { by: 'G.N. Subrahmanyam', lic: 'CC0', url: C('Ancient_Buddhist_site,_Kalingapatnam_Andhra_Pradesh_-_16.jpg') }, tags: ['coastal', 'bay-of-bengal'], connects: 'Early ports of the Bay of Bengal; compare the Chola port at Nagapattinam' });
add('pu-engraving', { file: 'pu-engraving.jpg', title: 'The chariot festival at Puri in a missionary book, 1833', desc: 'The Ratha Yatra in front of the Jagannatha temple, a plate from Amos Sutton\'s A Narrative of the Mission to Orissa (Boston, 1833), written for the General Baptist mission in Orissa.', alt: 'Black-and-white engraving of the temple towers rising above a vast crowd that fills the street in front.', date: '1833', temporal: '1833', spatial: 'Bada Danda, Puri (as depicted)', coverage: PU, credit: { by: 'Amos Sutton, A Narrative of the Mission to Orissa (Boston, 1833)', lic: 'Public domain', url: C('Rath_Jatra_Puri_from_1833_book.jpg') }, tags: ['pilgrimage', 'travellers-views'], connects: 'Travellers\' views at Rameswaram, Konark and the Shore Temple' });
add('pu-deities-19c', { file: 'pu-deities-19c.jpg', title: 'The three gods of Puri, painting before 1894', desc: 'Balabhadra (white face), Subhadra (small, centre) and Jagannatha (black face), the three gods of the Puri temple, with their large round eyes. Painting by an unknown artist, in the British Museum since 1894 (1894,0613.0.47).', alt: 'A red painting of three deities with huge round eyes: a white face, a small face in the middle and a black face.', date: 'Before 1894', temporal: '1800 - 1894', spatial: 'Odisha (the gods of the Jagannatha temple, Puri)', coverage: PU, credit: { by: 'British Museum, 1894,0613.0.47 (artist unknown)', lic: 'Public domain', url: C('Jagannath_Triad.jpg') }, tags: ['vishnu', 'pilgrimage'], connects: 'Pilgrim pictures' });
add('pu-gundicha', { file: 'pu-gundicha.jpg', title: 'Gundicha Temple', desc: 'The Gundicha Temple, where the gods stay during the Ratha Yatra, 2012.', alt: 'A whitewashed temple gate at the end of a broad road with buses and cars.', date: '3 November 2012', temporal: '2012', spatial: 'Gundicha Temple, Puri', coverage: '19.8156, 85.8420', credit: { by: 'Aditya Mahar', lic: 'CC BY-SA 3.0', url: C('Gundicha_Temple,_Puri,_Odisha.JPG') }, tags: ['pilgrimage', 'vishnu'], connects: 'Gods on the move' });
add('pu-beach-fishermen', { file: 'pu-beach-fishermen.jpg', title: 'Fishermen at sunrise, Puri', desc: 'Fishermen launching a boat at sunrise on the beach at Puri, 2019.', alt: 'Silhouetted fishermen pushing a boat into the sea under a hazy orange sunrise.', date: '1 November 2019', temporal: '2019', spatial: 'Puri beach', coverage: '19.7983, 85.8250', credit: { by: 'Phadke09', lic: 'CC BY-SA 4.0', url: C('Rising_sun_and_busy_fishermen_at_Puri_Beach.jpg') }, tags: ['coastal', 'bay-of-bengal', 'tirtha'], connects: 'The sea at Rameswaram' });
const S = (n) => C('11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_' + n + '.jpg');
add('sk-cc0-42', { file: 'sk-cc0-42.jpg', title: 'The courtyard walkway', desc: 'A pillared walkway opening onto the paved courtyard, 2021.', alt: 'Dark carved stone pillars framing a sunny paved courtyard.', date: '1 July 2021', temporal: '2021', spatial: 'Srikurmam', coverage: SK, credit: { by: 'G.N. Subrahmanyam', lic: 'CC0', url: S('42') }, tags: ['corridor'], connects: 'Corridors at Rameswaram' });
add('sk-cc0-54', { file: 'sk-cc0-54.jpg', title: 'Pillar with lotus capital', desc: 'A black stone pillar with a lotus-shaped capital and carved bands, 2021.', alt: 'A dark carved pillar with a flared top in a whitewashed hall.', date: '1 July 2021', temporal: '2021', spatial: 'Srikurmam', coverage: SK, credit: { by: 'G.N. Subrahmanyam', lic: 'CC0', url: S('54') }, tags: ['corridor', 'inscription'], connects: 'Black stone that resists the monsoon damp' });
add('sk-cc0-18', { file: 'sk-cc0-18.jpg', title: 'Pillar with a rearing beast', desc: 'A pillar carved with a rearing mythical animal, behind a modern railing, 2021.', alt: 'A carved stone pillar with a rearing animal figure on its side, next to a metal railing.', date: '1 July 2021', temporal: '2021', spatial: 'Srikurmam', coverage: SK, credit: { by: 'G.N. Subrahmanyam', lic: 'CC0', url: S('18') }, tags: ['corridor'], connects: 'Carved brackets at Rameswaram' });
const R = (n) => C('Srikurmanatha_swamy_temple,_Srikurmam,_Srikakulam_' + n + '.jpg');
add('sk-entrance', { file: 'sk-entrance.jpg', title: 'The gateway and the market', desc: 'The temple gateway at the end of a market street, 2017.', alt: 'A white temple gateway at the end of a busy street with stalls and people.', date: '18 February 2017', temporal: '2017', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Rahmanuddin (రహ్మానుద్దీన్)', lic: 'CC BY-SA 4.0', url: R('entrance_01') }, tags: ['pilgrimage'], connects: 'Pilgrimage at Puri and Rameswaram' });
add('sk-matsya', { file: 'sk-matsya.jpg', title: 'Modern statue of Matsya', desc: 'A modern statue of Matsya, the fish avatar, in the temple garden, part of a series of Vishnu\'s ten avatars, 2017.', alt: 'A statue of a crowned four-armed god with a fish tail on a black plinth with a Telugu plaque.', date: '18 February 2017', temporal: '2017', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Rahmanuddin (రహ్మానుద్దీన్)', lic: 'CC BY-SA 4.0', url: R('Matsyavatara') }, tags: ['vishnu', 'kurma'], connects: 'Vishnu\'s water avatars' });
add('sk-varaha', { file: 'sk-varaha.jpg', title: 'Modern statue of Varaha', desc: 'A modern statue of Varaha, the boar avatar who lifts the earth from the ocean, in the same garden series, 2017.', alt: 'A dark statue of a boar-headed god lifting a small figure, on a black plinth.', date: '18 February 2017', temporal: '2017', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Rahmanuddin (రహ్మానుద్దీన్)', lic: 'CC BY-SA 4.0', url: R('Varahavataram') }, tags: ['vishnu'], connects: 'Shore Temple: the tank and Varaha' });
/* v5: new images for the dedupe pass (Dec 2026) */
add('rm-sambandar-met', { file: 'rm-sambandar-met.jpg', title: 'Child saint Sambandar, Chola bronze', desc: 'Bronze of the child saint Sambandar, made in the Chola country in the late 11th century, about four centuries after he lived. Metropolitan Museum of Art, 2010.230.', alt: 'A small bronze figure of a standing boy on a stepped pedestal, one hand raised.', date: 'Late 11th century', temporal: '1050 - 1100', spatial: 'Tamil Nadu (now Metropolitan Museum of Art, New York)', coverage: RM, credit: { by: 'Metropolitan Museum of Art, 2010.230', lic: 'CC0', url: C('MET_DP234672.jpg') }, tags: ['shiva', 'pilgrimage'], connects: 'The Tevaram hymns' });
add('rm-voc-map', { file: 'rm-voc-map.jpg', title: 'Dutch map of Ceylon and the strait, c. 1690-1700', desc: 'A Dutch East India Company manuscript map of Ceylon with the coasts of Malabar, Coromandel and Madurai, showing the strait at Rameswaram. By the surveyor Jan Christiaensz Toorzee. Nationaal Archief, The Hague.', alt: 'A pale hand-drawn map of the island of Sri Lanka with the southern tip of India above it.', date: 'c. 1690-1700', temporal: '1690 - 1700', spatial: 'Palk Strait and Ceylon', coverage: '9.2817, 79.2010', credit: { by: 'Jan Christiaensz Toorzee (Nationaal Archief, VEL 0257)', lic: 'Public domain', url: C('AMH-6179-NA_Map_of_Ceylon,_the_coasts_of_Malabar,_Cormandel,_Madure_and_Inchiado.jpg') }, tags: ['coastal', 'travellers-views'], connects: 'The Dutch and the Setupatis' });
add('rm-ramalinga-vilasam', { file: 'rm-ramalinga-vilasam.jpg', title: 'Ramalinga Vilasam palace, Ramanathapuram', desc: 'The audience hall of the Setupati kings at Ramanathapuram, built about 1700. Its painted walls show the kings and scenes from the Ramayana. 2012.', alt: 'A cream-coloured palace hall with arched openings and a carved parapet, on open ground.', date: '28 January 2012', temporal: '1700', spatial: 'Ramanathapuram', coverage: '9.3716, 78.8308', credit: { by: 'Duraionly', lic: 'CC BY-SA 3.0', url: C('S-TN-44.jpg') }, tags: ['setupati', 'ramayana'], connects: 'Setupati kings; donor portraits in the corridors' });
add('rm-pamban-bridge', { file: 'rm-pamban-bridge.jpg', title: 'The old Pamban rail bridge, 2014', desc: 'A passenger train crossing the 1914 Pamban rail bridge, with its lifting span raised beside it, 2014.', alt: 'A train on a long low bridge over green sea, next to a raised steel bridge span.', date: '25 August 2014', temporal: '1914', spatial: 'Pamban channel', coverage: '9.2817, 79.2010', credit: { by: 'Ramesh050998', lic: 'CC BY-SA 4.0', url: C('Pamban_bascule_bridge_and_a_passenger_train_2014-08-25.jpg') }, tags: ['coastal', 'pilgrimage'], connects: 'Crossing to the island' });
add('rm-dhanushkodi-station', { file: 'rm-dhanushkodi-station.jpg', title: 'The ruined railway station at Dhanushkodi', desc: 'What remains of the Dhanushkodi railway station, 2013.', alt: 'Two tall ruined stone arches standing among palm trees.', date: '9 October 2013', temporal: '1914 - 1964', spatial: 'Dhanushkodi, Pamban Island', coverage: '9.1780, 79.4170', credit: { by: 'Mike Prince', lic: 'CC BY 2.0', url: C('Old_Railway_Station_at_Dhanushkodi_(10567468304).jpg') }, tags: ['coastal', 'cyclone'], connects: 'The railway and the 1964 cyclone' });
add('rm-koneswaram', { file: 'rm-koneswaram.jpg', title: 'Koneswaram Temple, Trincomalee', desc: 'The rebuilt Koneswaram Temple at Trincomalee, Sri Lanka, with a large modern Shiva statue, 2023.', alt: 'A colourful temple and a giant seated pink statue of Shiva under a blue sky.', date: '21 May 2023', temporal: '2023', spatial: 'Trincomalee, Sri Lanka', coverage: '8.5833, 81.2453', credit: { by: 'Alexey Komarov', lic: 'CC BY-SA 4.0', url: C('Koneswaram_Temple_in_2023.jpg') }, tags: ['shiva', 'coastal'], connects: 'Shiva temples across the strait' });
add('rm-two-seas', { file: 'rm-two-seas.jpg', title: 'Where two seas meet, Dhanushkodi', desc: 'The sand spit at the tip of Dhanushkodi, where the waters of the Palk Strait and the Gulf of Mannar meet, 2013.', alt: 'A narrow strip of sand running into the sea, with waves breaking on both sides.', date: '8 September 2013', temporal: '2013', spatial: 'Arichal Munai, Dhanushkodi', coverage: '9.1500, 79.4400', credit: { by: 'Rajaraman Sundaram', lic: 'CC BY 3.0', url: C('Two_seas_,dhanushkodi,tamilnadu_-_panoramio.jpg') }, tags: ['coastal', 'ramayana', 'setu'], connects: 'Rama\'s bridge' });
add('rm-corridor-1913', { file: 'rm-corridor-1913.jpg', title: 'The great corridor, 1913', desc: 'The long outer corridor of the Ramanathaswamy Temple in a photograph by Nicholas & Co., Madras, published 1913.', alt: 'Black-and-white photograph of a very long corridor lined with carved pillars, narrowing to a point.', date: '1913', temporal: '1913', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Nicholas & Co.', lic: 'Public domain', url: C('43Rameswaram_The_Great_Corridor.jpg') }, tags: ['corridor', 'travellers-views'], connects: 'Corridors' });
add('rm-wellcome-corridor', { file: 'rm-wellcome-corridor.jpg', title: 'Corridor with donor figures, drawing', desc: 'A drawing by an Indian artist of a corridor at Rameswaram, with standing figures carved on the pillars. Wellcome Collection, V0046021.', alt: 'A sepia drawing of a corridor whose pillars carry life-size carved standing figures.', date: 'Undated', temporal: 'Undated', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Wellcome Collection, V0046021', lic: 'CC BY 4.0', url: C('Rameshwaram-_inner_view_of_the_long_temple_corridors._Wellcome_V0046021.jpg') }, tags: ['corridor', 'donor', 'setupati'], connects: 'Donor portraits at Srikurmam and Konark' });
add('rm-setupati-statue', { file: 'rm-setupati-statue.jpg', title: 'A Setupati king on a pillar', desc: 'A painted pillar figure of a Setupati king with his hands joined in worship, 2024.', alt: 'A painted statue of a man with joined hands carved on a temple pillar, a visitor walking behind.', date: '25 June 2024', temporal: '1600 - 1799', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'N.K.BALA', lic: 'CC BY-SA 4.0', url: C('Ancient_Sethupathi_King.jpg') }, tags: ['setupati', 'donor', 'anjali'], connects: 'Donor portraits at Srikurmam' });
add('rm-south-gopuram', { file: 'rm-south-gopuram.jpg', title: 'The south gateway tower', desc: 'The south gopuram of the Ramanathaswamy Temple, painted yellow, under storm clouds, 2022.', alt: 'A tall yellow stepped temple tower under a dark cloudy sky.', date: '7 April 2022', temporal: '2022', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'Wanderlusts', lic: 'CC BY-SA 4.0', url: C('View_of_the_south_Gopuram_from_Ramanathaswamy_temple.jpg') }, tags: ['gopuram'], connects: 'Gateway towers' });
add('rm-iss-2016', { file: 'rm-iss-2016.jpg', title: 'Rameswaram island from space, 2016', desc: 'Pamban Island and the shoals toward Sri Lanka, photographed from the International Space Station, October 2016.', alt: 'A satellite view of a long thin island in blue-green sea.', date: '5 October 2016', temporal: '2016', spatial: 'Pamban Island and the Palk Strait', coverage: '9.2000, 79.3500', credit: { by: 'NASA, ISS Expedition 49', lic: 'Public domain', url: C('ISS049-E-29111_-_View_of_India.jpg') }, tags: ['coastal', 'setu'], connects: 'Geography' });
add('rm-benares-1877', { file: 'rm-benares-1877.jpg', title: 'A bathing scene at Benares, 1877', desc: 'Pilgrims bathing on the ghats at Benares (Varanasi), an engraving from The Illustrated London News, 17 February 1877. Pilgrims from the north brought Ganges water with them to Rameswaram, where it was poured over the linga.', alt: 'An engraving of men and women in wraps on river steps, some holding pots.', date: '17 February 1877', temporal: '1877', spatial: 'Benares (Varanasi)', coverage: '25.3109, 83.0107', credit: { by: 'The Illustrated London News (Wellcome Collection, L0010788)', lic: 'CC BY 4.0', url: C('A_bathing_scene_at_Benares._Wellcome_L0010788.jpg') }, tags: ['pilgrimage', 'travellers-views'], connects: 'Ganges water at Rameswaram' });
add('rm-east-gopuram', { file: 'rm-east-gopuram.jpg', title: 'The east gateway tower', desc: 'The east gopuram, the entrance pilgrims use on their way to the wells, 2025.', alt: 'A tall gold-coloured gateway tower above an entrance, against a blue sky.', date: '3 June 2025', temporal: '2025', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'QWVicky', lic: 'CC BY-SA 4.0', url: C('East_gateway_(_Gopuram)_at_Rameshwaram_Temple,_India.jpg') }, tags: ['gopuram', 'pilgrimage'], connects: 'Gateway towers' });
add('rm-fergusson-plan', { file: 'rm-fergusson-plan.jpg', title: 'Plan of the temple, 1891', desc: 'Woodcut plan of the Ramanathaswamy Temple from James Fergusson\'s History of Indian and Eastern Architecture (London, 1891), 356.', alt: 'A black-and-white architectural plan of nested rectangular enclosures and corridors.', date: '1891', temporal: '1891', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'James Fergusson, History of Indian and Eastern Architecture (1891), fig. 200', lic: 'Public domain', url: 'https://www.gutenberg.org/ebooks/61178' }, tags: ['corridor', 'prakara', 'travellers-views'], connects: 'How the temple grew' });
add('rm-fergusson-corridor', { file: 'rm-fergusson-corridor.jpg', title: 'The central corridor, 1891', desc: 'Woodcut of the central corridor "from a photograph," in James Fergusson\'s History of Indian and Eastern Architecture (London, 1891), 358.', alt: 'A black-and-white engraving of a long corridor with heavy carved pillars on both sides.', date: '1891', temporal: '1891', spatial: 'Ramanathaswamy Temple, Rameswaram', coverage: RM, credit: { by: 'James Fergusson, History of Indian and Eastern Architecture (1891), fig. 201', lic: 'Public domain', url: 'https://www.gutenberg.org/ebooks/61178' }, tags: ['corridor', 'travellers-views'], connects: 'Corridors' });
add('sk-pillar-dancer', { file: 'sk-pillar-dancer.jpg', title: 'A dancer carved on a pillar', desc: 'A pillar relief of a dancing figure in a carved frame, Srikurmam, 2021.', alt: 'A dark stone pillar panel carved with a small dancing figure inside a decorated frame.', date: '1 July 2021', temporal: '2021', spatial: 'Srikurmam', coverage: SK, credit: { by: 'G.N. Subrahmanyam', lic: 'CC0', url: C('11th_century_Kurmanatha_Swamy_Temple,_Srikurmam_Andhra_Pradesh_08.jpg') }, tags: ['corridor', 'inscription'], connects: 'Temple dancers' });
add('sk-pillar-telugu', { file: 'sk-pillar-telugu.jpg', title: 'Telugu inscription on a black pillar', desc: 'Lines of Telugu script cut into a black stone pillar at Srikurmam, 2012.', alt: 'Close view of a grey-black stone pillar face covered in rows of carved script.', date: '19 August 2012', temporal: '2012', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Palagiri', lic: 'Public domain', url: C('శ్రీకూర్మం-గుడి_స్దంబం_పై_శాసనం.jpg') }, tags: ['inscription'], connects: 'Inscriptions' });
add('sk-pillar-text', { file: 'sk-pillar-text.jpg', title: 'An inscribed pillar, close up', desc: 'Dense lines of script on a pillar inside the Srikurmam temple, 2025.', alt: 'A stone block covered edge to edge in carved script.', date: '16 June 2025', temporal: '2025', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Muralikrishna m', lic: 'CC BY 4.0', url: C('Kumaranathaswamy_Temple,_srikurmam_(2).jpg') }, tags: ['inscription'], connects: 'Inscriptions' });
add('sk-pillar-animal', { file: 'sk-pillar-animal.jpg', title: 'Inscribed pillar with a carved animal', desc: 'An inscribed pillar at Srikurmam with a small animal carved above the text, 2025.', alt: 'A stone pillar face with a carved running animal above rows of script.', date: '16 June 2025', temporal: '2025', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Muralikrishna m', lic: 'CC BY 4.0', url: C('Kumaranathaswamy_Temple,_srikurmam_(5).jpg') }, tags: ['inscription'], connects: 'Inscriptions' });
add('sk-swetha-sign', { file: 'sk-swetha-sign.jpg', title: 'Shveta Pushkarini signboard', desc: 'The Telugu signboard of the Shveta Pushkarini, the tank in front of the temple, with the water behind, 2009.', alt: 'A painted Telugu sign on a metal fence, a wide tank of water behind it.', date: '17 May 2009', temporal: '2009', spatial: 'Shveta Pushkarini, Srikurmam', coverage: '18.2700, 84.0066', credit: { by: 'Prasadgr83', lic: 'CC BY-SA 4.0', url: C('Swetha_Pushkarini_01.jpg') }, tags: ['tank', 'pushkarini', 'tirtha'], connects: 'Tanks' });
add('sk-ramanuja-acm', { file: 'sk-ramanuja-acm.jpg', title: 'Ramanuja, bronze, 15th century', desc: 'A Vijayanagara-period bronze of the philosopher Ramanuja, hands joined in worship. Asian Civilisations Museum, Singapore, 1994-00519.', alt: 'A bronze seated figure of a man with joined hands on a pedestal.', date: '15th century', temporal: '1400 - 1499', spatial: 'South India (now Asian Civilisations Museum, Singapore)', coverage: SK, credit: { by: 'Asian Civilisations Museum, 1994-00519 (photo: Wuselig)', lic: 'CC0', url: C('ACM-Ramanuja-03724.jpg') }, tags: ['vishnu', 'anjali'], connects: 'Ramanuja' });
add('sk-hudhud-nasa', { file: 'sk-hudhud-nasa.jpg', title: 'Cyclone Hudhud from space', desc: 'Cyclone Hudhud over the Bay of Bengal as it reached the Andhra coast, 12 October 2014. NASA satellite image.', alt: 'A satellite image of a large white spiral storm with a clear eye over dark sea.', date: '12 October 2014', temporal: '2014', spatial: 'Bay of Bengal and the north Andhra coast', coverage: '17.7000, 83.3000', credit: { by: 'NASA', lic: 'Public domain', url: C('Hudhud_2014-10-12_0510Z.jpg') }, tags: ['cyclone', 'bay-of-bengal'], connects: 'Cyclones at Rameswaram' });
add('sk-churning-met', { file: 'sk-churning-met.jpg', title: 'The churning of the ocean of milk', desc: 'Vishnu as the tortoise Kurma holds up the churning pole while gods and demons pull the serpent. Mandi, Punjab Hills, c. 1780-90. Metropolitan Museum of Art, 1977.443.2.', alt: 'A painting of figures pulling a snake wound around a pole that rests on a tortoise.', date: 'c. 1780-90', temporal: '1780 - 1790', spatial: 'Mandi, Punjab Hills (now Metropolitan Museum of Art, New York)', coverage: SK, credit: { by: 'Metropolitan Museum of Art, 1977.443.2', lic: 'CC0', url: C('MET_DP152318.jpg') }, tags: ['kurma', 'churning-of-the-ocean', 'vishnu'], connects: 'Kurma' });
add('sk-vimana-court', { file: 'sk-vimana-court.jpg', title: 'Vimana and courtyard', desc: 'The tower over the sanctum and the whitewashed shrines of the courtyard, Srikurmam, 2015.', alt: 'A dark carved stone temple tower beside white shrines and a paved courtyard with visitors.', date: '17 January 2015', temporal: '2015', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Viswanadh B.K.', lic: 'CC BY-SA 4.0', url: C('Kurmanatha_Temple_-_Sreekurmam-_Srikakulam_-Andhrapradesh-2.JPG') }, tags: ['vimana'], connects: 'Temple design' });
add('sk-corridor-pillar', { file: 'sk-corridor-pillar.jpg', title: 'A carved corridor pillar', desc: 'A carved grey stone pillar in the corridor around the shrine, 2015.', alt: 'A close view of a carved grey stone pillar in a covered walkway.', date: '17 January 2015', temporal: '2015', spatial: 'Srikurmam', coverage: SK, credit: { by: 'Viswanadh B.K.', lic: 'CC BY-SA 4.0', url: C('Kurmanatha_Temple_-_Sreekurmam-_Srikakulam_-Andhrapradesh-1.JPG') }, tags: ['corridor'], connects: 'Corridors' });
add('sk-vimana-dhvaja', { file: 'sk-vimana-dhvaja.jpg', title: 'Outer wall, vimana and flag post', desc: 'The outer wall of the Srikurmam temple, with the vimana and the flag post rising behind, 2017.', alt: 'A long weathered stone wall with a temple tower and a flag post behind it.', date: '18 February 2017', temporal: '2017', spatial: 'Srikurmam', coverage: '18.2703, 84.0067', credit: { by: 'Rahmanuddin', lic: 'CC BY-SA 4.0', url: C('Srikurmanatha_swamy_temple,_Srikurmam,_Srikakulam_vimana_gopuram_and_dhwaja_sthambham_03.jpg') }, tags: ['vimana', 'dhvaja'], connects: 'Srikurmam' });
add('sk-konark-temple', { file: 'sk-konark-temple.jpg', title: 'The Sun Temple at Konark', desc: 'The surviving hall of the Eastern Ganga Sun Temple at Konark, 2020.', alt: 'A huge dark stone temple hall with a stepped roof, behind lawns.', date: '4 December 2020', temporal: '1250', spatial: 'Konark, Odisha', coverage: '19.887444, 86.094596', credit: { by: 'Subham9423', lic: 'CC BY-SA 4.0', url: C('Konarka_Temple.jpg') }, tags: ['eastern-ganga', 'coastal'], connects: 'Konark' });
add('sk-g-puri-right', { file: 'sk-g-puri-right.jpg', title: 'The Jagannatha temple from the side', desc: 'The main entrance and towers of the Jagannatha temple, Puri, seen from the side, 2026.', alt: 'White temple towers and a tall curved main tower behind a wall, with people on the street.', date: '25 September 2026', temporal: '2026', spatial: 'Jagannatha Temple, Puri', coverage: PU, credit: { by: 'Amitbalani', lic: 'CC0', url: C('Jagannath_Temple_-_Right_View.jpg') }, tags: ['vishnu', 'eastern-ganga'], connects: 'Puri' });
add('pu-kantilo', { file: 'pu-kantilo.jpg', title: 'Nila Madhava temple, Kantilo', desc: 'The temple of Nila Madhava at Kantilo, Odisha, named for the forest form of the god in the Puri legend, 2016.', alt: 'A white temple with rows of small domes on a hill, under cloud.', date: '17 September 2016', temporal: '2016', spatial: 'Kantilo, Nayagarh district, Odisha', coverage: '20.3600, 85.1900', credit: { by: 'Sanjeetkunu', lic: 'CC BY-SA 4.0', url: C('Kantilo_Nila_madhaba.jpg') }, tags: ['vishnu'], connects: 'The Sabara legend' });
add('pu-banajaga-2015', { file: 'pu-banajaga-2015.jpg', title: 'The search party sets out, 2015', desc: 'Temple servants leave the Lion Gate at the start of the Banajaga Yatra, the search for the sacred neem trees, 29 March 2015.', alt: 'A large crowd and rows of flag-bearers in the street in front of the temple gate.', date: '29 March 2015', temporal: '2015', spatial: 'Lion Gate, Jagannatha Temple', coverage: PU, credit: { by: 'Paramitaprajna', lic: 'CC BY-SA 4.0', url: C('Banajaga_Yatra.jpg') }, tags: ['vishnu', 'pilgrimage'], connects: 'Nabakalebara' });
add('pu-daru-2015', { file: 'pu-daru-2015.jpg', title: 'A sacred log on the Grand Road, 2015', desc: 'A cart decorated with marigolds carries a sacred neem log for the new images down the Grand Road, 22 May 2015.', alt: 'A cart covered in orange marigold garlands, pulled through a crowd.', date: '22 May 2015', temporal: '2015', spatial: 'Bada Danda, Puri', coverage: PU, credit: { by: 'Aditya Mahar', lic: 'CC BY-SA 4.0', url: C('Nabakalebar_-_2015.jpg') }, tags: ['vishnu', 'pilgrimage'], connects: 'Three wooden gods' });
add('pu-atharanala', { file: 'pu-atharanala.jpg', title: 'Atharanala bridge, 2022', desc: 'The Atharanala bridge at the northern entrance to Puri, 2022.', alt: 'A long low stone bridge of many arches over a still green stream.', date: '7 September 2022', temporal: '2022', spatial: 'Atharanala, Puri', coverage: '19.8198, 85.8324', credit: { by: 'Alfrieak', lic: 'CC BY-SA 4.0', url: C('Atharanala.jpg') }, tags: ['pilgrimage'], connects: 'Geography' });
add('pu-atharanala-19c', { file: 'pu-atharanala-19c.jpg', title: 'Atharanala bridge, 19th century', desc: 'The Atharanala bridge in a 19th-century photograph from the collection of the architectural historian James Fergusson.', alt: 'A faded sepia photograph of a long bridge with many small arches across flat ground.', date: '1850-86', temporal: '1850 - 1886', spatial: 'Atharanala, Puri', coverage: '19.8198, 85.8324', credit: { by: 'James Fergusson collection (Boston Public Library)', lic: 'Public domain', url: C('Atharanala.tif') }, tags: ['pilgrimage', 'travellers-views'], connects: 'Atharanala bridge' });
add('pu-konark-wheel', { file: 'pu-konark-wheel.jpg', title: 'A chariot wheel at Konark', desc: 'One of the carved stone wheels of the Sun Temple at Konark, which is built as the sun god\'s chariot, 2025.', alt: 'A large carved stone wheel with spokes, set into a decorated temple wall.', date: '18 November 2025', temporal: '1250', spatial: 'Konark, Odisha', coverage: '19.887444, 86.094596', credit: { by: 'Joydeep', lic: 'CC BY-SA 4.0', url: C('Wheel_engraved_in_the_13th_century_built_Konark_Sun_Temple_in_Orissa,_India.jpg') }, tags: ['eastern-ganga', 'coastal'], connects: 'Konark' });
add('pu-chhera-pahanra', { file: 'pu-chhera-pahanra.jpg', title: 'The king sweeps the chariot, 2021', desc: 'The Gajapati king of Puri sweeps a chariot in the Chhera Pahanra rite before the Ratha Yatra, 2021.', alt: 'A man in white with a broom, surrounded by priests on a decorated chariot platform.', date: '12 July 2021', temporal: '2021', spatial: 'Bada Danda, Puri', coverage: PU, credit: { by: 'Government of Odisha', lic: 'CC BY 4.0', url: C('Chhera_Pahanra_by_Gajapati_Maharaja_in_2021_Ratha_Jatra.jpg') }, tags: ['eastern-ganga', 'pilgrimage'], connects: 'The god as king' });
add('pu-grand-road', { file: 'pu-grand-road.jpg', title: 'The Grand Road, 2013', desc: 'The Bada Danda, or Grand Road, the wide street the chariots travel, 2013.', alt: 'A very wide street crowded with people, rickshaws and stalls, seen from above.', date: '9 December 2013', temporal: '2013', spatial: 'Bada Danda, Puri', coverage: PU, credit: { by: 'Bernard Gagnon', lic: 'CC BY-SA 3.0', url: C('Grand_Road,_Puri_02.jpg') }, tags: ['pilgrimage'], connects: 'Ratha Yatra' });
add('pu-chariots-2023', { file: 'pu-chariots-2023.jpg', title: 'The three chariots, 2023', desc: 'The chariots of Jagannatha, Balabhadra and Subhadra (Nandighosha, Taladhwaja and Darpadalana) in front of the temple, 2023.', alt: 'Three tall chariots with red, green and black striped canopies in front of a temple.', date: '20 June 2023', temporal: '2023', spatial: 'Bada Danda, Puri', coverage: PU, credit: { by: 'Loknath Palauri', lic: 'CC BY-SA 4.0', url: C('Nandighosha,_Darpa_Dalana_and_Taladhwaja_in_fornt_of_Srimandira_in_2023.jpg') }, tags: ['pilgrimage', 'vishnu'], connects: 'Gods on the move' });
add('pu-meyers-1838', { file: 'pu-meyers-1838.jpg', title: 'The Jagannatha temple in a German engraving, 1838', desc: '"Der Juggernath-Tempel zu Pooree in Orissa," a steel engraving from Meyer\'s Universum (1838), showing the main gate, the Aruna pillar and pilgrims.', alt: 'A grey engraving of temple towers and a tall pillar in front, with small figures in the foreground.', date: '1838', temporal: '1838', spatial: 'Jagannatha Temple, Puri', coverage: PU, credit: { by: 'Meyer\'s Universum, vol. 5 (Hildburghausen: Bibliographisches Institut, 1838)', lic: 'Public domain', url: C('Meyers_Universum_Band_05_46.jpg') }, tags: ['travellers-views', 'pilgrimage'], connects: 'Travellers\' views' });
add('pu-mahaprasad', { file: 'pu-mahaprasad.jpg', title: 'Mahaprasad in earthen pots', desc: 'Mahaprasad from the Jagannatha temple, served in earthen pots in a bamboo basket. Photographed in Puri, outside the temple, 2023.', alt: 'A bamboo basket holding small clay pots of rice, dal and sweets on a banana leaf.', date: '16 December 2023', temporal: '2023', spatial: 'Puri', coverage: PU, credit: { by: 'Reema Jalihal', lic: 'CC BY-SA 4.0', url: C('Mahaprasad_of_Jagannath_Temple_in_clay_pots,_Puri_2023.jpg') }, tags: ['pilgrimage', 'wells'], connects: 'The kitchen' });
add('pu-lion-gate', { file: 'pu-lion-gate.jpg', title: 'The Lion Gate', desc: 'The Lion Gate, the temple\'s main entrance. Inside the passage is Patitapabana, an image of Jagannatha that people not allowed in can see from outside, 2015.', alt: 'A brightly painted temple gateway with a curved roof and signboards, people in front.', date: '1 November 2015', temporal: '2015', spatial: 'Lion Gate, Jagannatha Temple', coverage: PU, credit: { by: 'juggadery', lic: 'CC BY-SA 2.0', url: C('Jagannath_Temple_-_Lions_Gate_(26653368174).jpg') }, tags: ['vishnu', 'pilgrimage'], connects: 'Who may enter' });
add('pu-temple-day', { file: 'pu-temple-day.jpg', title: 'The temple and its main entrance by day', desc: 'The Jagannatha temple from the Grand Road, with the Lion Gate, the Aruna pillar and the main tower, 2013.', alt: 'A busy square with cows and people in front of a temple gate, a pillar and towers behind.', date: '9 December 2013', temporal: '2013', spatial: 'Jagannatha Temple, Puri', coverage: PU, credit: { by: 'Bernard Gagnon', lic: 'CC BY-SA 3.0', url: C('Jagannath_Temple,_Puri_01.jpg') }, tags: ['eastern-ganga', 'vishnu'], connects: 'Chodaganga' });
add('pu-nila-chakra', { file: 'pu-nila-chakra.jpg', title: 'The Nila Chakra on the main tower', desc: 'The Nila Chakra, the wheel at the top of the main tower, with the temple\'s flags, 2015.', alt: 'The top of a temple tower with a metal wheel and red and yellow flags against the sky.', date: '1 November 2015', temporal: '2015', spatial: 'Jagannatha Temple, Puri', coverage: PU, credit: { by: 'juggadery', lic: 'CC BY-SA 2.0', url: C('Jagannath_Temple_-_Nila_Chakra_(27204572212).jpg') }, tags: ['vishnu', 'chakra'], connects: 'The main tower' });
add('pu-dol-mandapa', { file: 'pu-dol-mandapa.jpg', title: 'The swing pavilion, 1890', desc: 'The Dol-Mandapa, the pavilion used for the swing festival, photographed from outside the temple wall by Poorno Chander Mukherji for the Archaeological Survey of India, 1890.', alt: 'A sepia photograph of a stone arch rising above a carved wall.', date: '1890', temporal: '1890', spatial: 'Jagannatha Temple, Puri', coverage: PU, credit: { by: 'Poorno Chander Mukherji, Archaeological Survey of India', lic: 'Public domain', url: C('View_of_the_Dol-Mandapa,_Puri_from_outside_the_exterior_wall.jpg') }, tags: ['travellers-views', 'mandapa'], connects: 'Swing festivals at Srikurmam' });
/* recordings */
add('rec-ocean', { kind: 'audio', file: 'ocean.mp3', title: 'Waves (ambient recording)', desc: 'Two minutes of waves breaking. Used in the Agni Tirtham and storm interactives and in the Soundwalk.', alt: 'Audio recording of ocean waves.', date: 'Modern recording', temporal: '', spatial: 'Unknown coast', coverage: RM, credit: { by: 'Luftrum', lic: 'CC BY 3.0', url: C('Oceanwavescrushing.ogg') }, tags: ['coastal'], connects: 'Agni Tirtham' });
add('rec-nadaswaram', { kind: 'audio', file: 'nadaswaram.mp3', title: 'Thavil and nadaswaram at a temple lamp offering', desc: 'Double-reed nadaswaram and thavil drum during the evening lamp offering (deeparadhana) at a Tamil temple. Excerpt, 2:30.', alt: 'Audio recording of a loud double-reed horn and drums.', date: 'Modern recording', temporal: '', spatial: 'A Tamil temple (unnamed)', coverage: RM, credit: { by: 'Vis M', lic: 'CC BY 4.0', url: C('Thakil_%26_Nadaswaram_during_temple_Deeparadhana.ogg') }, tags: ['pilgrimage', 'shiva'], connects: 'Temple music in Tamil Nadu; used in the corridor walk' });
add('rec-sama', { kind: 'audio', file: 'sama.mp3', title: 'Satrasya rddhi Sama (Sama Veda chant)', desc: 'A Sama Veda chant. Used in the Soundwalk for the Srikurmam section.', alt: 'Audio recording of a chanted Sanskrit verse.', date: 'Modern recording', temporal: '', spatial: 'Unknown', coverage: SK, credit: { by: 'Puranastudy', lic: 'CC BY-SA 4.0', url: C('%E0%A4%B8%E0%A4%A4%E0%A5%8D%E0%A4%B0%E0%A4%B8%E0%A5%8D%E0%A4%AF_%E0%A4%8B%E0%A4%A6%E0%A5%8D%E0%A4%A7%E0%A4%BF%E0%A4%83_%E0%A4%B8%E0%A4%BE%E0%A4%AE_Satrasya_rddhi_Sama.ogg') }, tags: ['vishnu'], connects: 'Soundwalk' });
add('rec-odia', { kind: 'audio', file: 'odia-baidehisha.mp3', title: 'Upendra Bhanja, Baidehisha Bilasa, canto 17 (sung)', desc: 'The 17th canto of Baidehisha Bilasa, a Rama poem by the Odia poet Upendra Bhanja (c. 1670-1740), sung in Odia. Recorded in 2017.', alt: 'Audio recording of an Odia poem sung by a solo voice.', date: 'Poem c. 1700; recording 2017', temporal: '1670 - 1740', spatial: 'Odisha', coverage: PU, credit: { by: 'Prateek Pattanaik', lic: 'CC BY-SA 4.0', url: C('Basi_Basistha_Jabali_Bamadeba.ogg') }, tags: ['vishnu', 'ramayana'], connects: 'Rama in Odia; Rameswaram\'s Ramayana' });
})();

}
{
/* Monsoon Tigers final build (v4): Rameswaram and Srikurmam in the team template
   (main page with map + "Where to next?" · History with timeline · Geography and water with map ·
   Gallery tour · Temple design · Visual glossary). Puri is in content-puri.js.
   Every page has dcterms:temporal and dcterms:coverage (lat,lon) in meta. */
window.PAGES = {};
const P_ = window.PAGES, D = '12/08/2026';
const SK = 'sri-kurmanatha-swamy-temple-srikurmam', RM = 'ramanathaswamy-temple-rameswaram';
const COAST = { rm: '9.288106,79.317282', sk: '18.269957,84.006487' };
const page = (slug, o) => (P_[slug] = { type: 'page', version: 1, updated: D, ...o });
const src = (...xs) => `<p class="srcs"><small>Sources: ${xs.join('; ')}.</small></p>`;
const conn = (...xs) => `<p class="conn"><strong>Connects to:</strong> ${xs.join(' ; ')}</p>`;
const unc = (t) => `<div class="unc">${t}</div>`;
const lede = (t) => `<p class="lede">${t}</p>`;
const LK = (slug, t) => `<a href="#/${slug}">${t}</a>`;
const XL = (key, t) => `<a href="${window.EXT[key].url}" target="_blank" rel="noopener">${t || window.EXT[key].title} ↗</a>`;

/* ---- teammates' pages on the real course site (linked, not copied) ---- */
const SC = 'https://scalar.fas.harvard.edu/haa-81-art-of-monsoon-asia/';
window.EXT = Object.fromEntries([
  ['mt-trincomalee', 'Trincomalee (Koneswaram)', '8.5819,81.2456', ''],
  ['konark-sun-temple', 'Konark Sun Temple', '19.887444,86.094596', ''],
  ['shore-temple-mamallapuram', 'Shore Temple, Mamallapuram', '12.616389,80.198611', 'https://upload.wikimedia.org/wikipedia/commons/9/98/Temple_at_Mahabalipoor%2C%22_by_William_Daniell%2C_c.1799.jpg'],
  ['prambanan-temple-java', 'Prambanan Temple, Java', '-7.7520,110.4915', ''],
  ['the-tank-and-varaha', 'Shore Temple: The tank and Varaha', '12.616389,80.198611', 'https://upload.wikimedia.org/wikipedia/commons/5/5a/Miniature_Shrine_Shore_Temple.jpg'],
  ['a-herd-of-nandi-bulls-on-the-wall', 'Shore Temple: Nandi bulls on the enclosure wall', '12.616389,80.198611', ''],
  ['26-december-2004-the-tsunami', 'Shore Temple: 26 December 2004, the tsunami', '12.616389,80.198611', ''],
  ['c-900-1215-sea-floods-on-the-chola-coast', 'Shore Temple: c. 900-1215, tsunami evidence on the Chola coast', '12.616389,80.198611', ''],
  ['october-1848-the-last-fragment-falls', 'Konark: October 1848, collapse of the main tower', '19.887444,86.094596', ''],
  ['1077-1150-the-imperial-eastern-gangas-and-puri', 'Konark: 1077-1150, the imperial Eastern Gangas and Puri', '19.887444,86.094596', ''],
  ['18th-century-the-aruna-pillar-moves-to-puri', 'Konark: 18th century, the Aruna pillar moves to Puri', '19.887444,86.094596', ''],
  ['1809-the-first-survey-view', 'Konark: 1809, the Mackenzie survey watercolor', '19.887444,86.094596', ''],
  ['c-1240-1260-king-narasimha-i-with-his-guru-1', 'Konark: King Narasimha I with his guru', '19.887444,86.094596', ''],
  ['serpents-sea-monsters-and-the-nine-planets', 'Konark: Serpents, sea monsters and the nine planets', '19.887444,86.094596', ''],
  ['puri-jagannatha-and-the-aruna-pillar', 'Konark: Puri, Jagannatha and the Aruna pillar', '19.8048,85.8179', ''],
  ['mt-tr-stop-valmiki', 'Trincomalee: Ravana lifts Kailasa', '8.582771,81.244981', ''],
  ['mt-tr-stop-sea', 'Trincomalee: What the sea kept', '8.5819,81.2456', ''],
  ['mt-tr-stop-kanniya', "Trincomalee: Ravana's springs", '8.60445,81.17128', ''],
  ['mt-tr-stop-hymns', "Trincomalee: Sambandar's hymn to the sea-washed hill", '8.5819,81.2456', ''],
  ['stories-on-the-balustrades', 'Prambanan: Ramayana and Krishna reliefs', '-7.7520,110.4915', ''],
].map(([k, t, c, img]) => [k, { title: t, coverage: c, img, url: SC + k }]));

/* ================================ BOOK SHELL ================================ */
page('index', { title: 'Mapping the Visual and Material Culture of Monsoon Asia', type: 'path', bg: 'ui/fish_01.gif', version: 32, updated: '9/23/2026', path: ['2026-student-projects', 'quest-board'], media: 'rm-gemini11',
  body: `<h3>Welcome to the Art of Monsoon Asia!</h3><p><em>Local preview.</em> A stand-alone copy of the Scalar interface containing the Monsoon Tigers' Rameswaram, Srikurmam and Puri pages, for review before they are entered in the course book. Teammates' temples link to the live site (↗).</p>` });
page('2026-student-projects', { title: 'Fall 2026 HAA 81 Student Projects', type: 'path', path: ['monsoon-tigers'], media: 'corridor3', body: `<p>Only the Monsoon Tigers section is included in this local copy.</p>` });
page('quest-board', { title: 'Quest Board', media: 'rm-temple-saral', body: `<p>How the Rameswaram, Srikurmam and Puri pages meet each quest:</p><ul>
<li>Gallery Tour. Each temple has a gallery tour, a path that moves image by image with commentary at each stop. Tags on every image offer a non-linear route through the same material.</li>
<li>Interactive Exhibition. Every page and image carries the team's shared tags, so a reader can move from any stop to everything else tagged "cyclone" or "tank." The cross-temple tours and "Where to next?" buttons work the same way at a larger scale.</li>
<li>Visual Glossary. Each temple has a glossary. Every term is its own tag page, and a widget gathers the images filed under it.</li>
<li>Podcast. Each temple's history page includes a recording: a Tevaram hymn for Rameswaram, a Tyagaraja kriti for Srikurmam and a sung Odia poem for Puri. The Soundwalk strings them together. Performers and rights are listed on each media page.</li>
<li>Double or Nothing. Each temple has at least 15 images, each with a caption, credit, rights statement and alt text.</li></ul>` });

/* ================================ TEAM PAGE ================================ */
page('monsoon-tigers', { title: 'Monsoon Tigers', type: 'path', desc: `Our team page`, media: 'rm-gemini11',
  path: [RM, SK, 'jagannatha-temple-puri', 'tour-water', 'tour-ramayana', 'tour-monsoon', 'soundwalk'],
  meta: { 'dcterms:temporal': '600 - 2025', 'dcterms:coverage': '12.0,82.0', 'dcterms:spatial': 'Coasts of the Bay of Bengal' },
  body: `<p>Our temples sit on the waters of the monsoon. Rameswaram, Srikurmam and Puri are built out in full in this copy; Trincomalee, Konark, Mamallapuram and Prambanan are already on the course site and link out (↗). Click a pin to open a temple.</p>
<x-widget type="map" nodes="${RM},${SK},jagannatha-temple-puri,mt-trincomalee,konark-sun-temple,shore-temple-mamallapuram,prambanan-temple-java" cap="Seven temples. Pins marked ↗ open teammates' pages on the course site."></x-widget>
<x-sail items="${RM}|Start at Rameswaram;${SK}|Start at Srikurmam;jagannatha-temple-puri|Start at Puri;mt-trincomalee|Start at Trincomalee;konark-sun-temple|Start at Konark;shore-temple-mamallapuram|Start at Mamallapuram;prambanan-temple-java|Start at Prambanan"></x-sail>
<h3>Tours across temples</h3><p>Each temple has its own paths. These tours cut across them by theme: water, the Ramayana crossing and storms on the Bay of Bengal.</p>
<x-widget type="cards" items="tour-water,tour-ramayana,tour-monsoon,soundwalk"></x-widget>
<h3>The project as a network</h3><x-widget type="vis" root="monsoon-tigers" cap="Pages (blue), media (green), paths (orange), shared tags (purple), teammates' pages (grey)."></x-widget>` });

/* ============================================================================
   RAMESWARAM
   ============================================================================ */
const rmSrc = {
  bes: `Lennart Bes and Crispin Branfoot, "'From All Quarters of the Indian World': The Temple at Rameshvaram, Hindu Kings and Dutch Merchants," <em>Journal of the Royal Asiatic Society</em> 34, no. 2 (2024): 325-59`,
  branfoot: `Crispin Branfoot, <em>Gods on the Move: Architecture and Ritual in the South Indian Temple</em> (London: Society for South Asian Studies, 2007)`,
  heg: `Julia A. B. Hegewald, <em>Water Architecture in South Asia: A Study of Types, Developments and Meanings</em> (Leiden: Brill, 2002), 73-120`,
  hegsacred: `Julia A. B. Hegewald, "The Sacred Waters," in <em>Water Architecture in South Asia</em> (Leiden: Brill, 2002), 11-40`,
  gaur: `Parul Lau Gaur, "Temple and Town in Medieval Tamilakam: A Case Study of Rameshwaram, Tenth to Seventeenth Centuries A.D." (PhD diss., University of Delhi, 2010)`,
  burgess: `James Burgess and S. M. Natesa Sastri, <em>Tamil and Sanskrit Inscriptions, with Some Notes on Village Antiquities Collected Chiefly in the South of the Madras Presidency</em>, Archaeological Survey of Southern India 4 (Madras: Government Press, 1886), 56`,
  ritual: `James Burgess, "The Ritual of the Temple of Rameshvaram," <em>Indian Antiquary</em> 12 (1883): 315-26`,
  pathmanathan: `S. Pathmanathan, <em>The Kingdom of Jaffna</em>, pt. 1 (Colombo: Arul M. Rajendran, 1978)`,
  sethuraman: `G. Sethuraman, <em>The Saiva Temple of India: A Study on Rameshvaram Temple</em> (Delhi: Sharada, 2013)`,
  ez: `"Galpota Slab Inscription of Nissanka Malla," <em>Epigraphia Zeylanica</em> 2 (1928), as cited in Bes and Branfoot, 2024`,
  salt: `Henry Salt, "Pagoda at Ramisseram," pl. 9 in <em>Twenty-Four Views Taken in St. Helena, the Cape, India, Ceylon, the Red Sea, Abyssinia and Egypt</em> (London, 1809)`,
  fergusson: `James Fergusson, <em>History of Indian and Eastern Architecture</em>, rev. James Burgess and R. Phene Spiers, vol. 1 (London: John Murray, 1910), 380-85`,
  valentia: `George Annesley, Viscount Valentia, <em>Voyages and Travels to India, Ceylon, the Red Sea, Abyssinia, and Egypt</em>, vol. 1 (London: William Miller, 1809), 338-45`,
  nasa: `NASA Earth Observatory / JPL, "Adam's Bridge, India-Sri Lanka," ASTER image, March 25, 2020`,
  hindu64: `T. Ramakrishnan, "The Haunting Dhanushkodi Cyclone of 1964," <em>The Hindu</em>, December 21, 2023, quoting <em>The Hindu</em>, December 27, 1964`,
  tevaram: `Tirugnanasambandar and Tirunavukkarasar (Appar), Tevaram hymns to Ramanathaswamy at Rameswaram, 7th century`,
  setu: `<em>Setu Mahatmya</em>, Skanda Purana, Brahma Khanda`,
  eck: `Diana L. Eck, <em>India: A Sacred Geography</em> (New York: Harmony Books, 2012), chaps. 1, 4 and 5`,
  ferg1891: `James Fergusson, <em>History of Indian and Eastern Architecture</em> (London: John Murray, 1891), 355-59`,
  met: `"Child Saint Sambandar," Chola period, late 11th century, copper alloy, Metropolitan Museum of Art, New York, 2010.230`,
  pib: `Press Information Bureau, Government of India (Ministry of Railways), "Bridging Progress: The Rise of the New Pamban Bridge," April 2025`,
  derana: `"Chennai-Sri Lanka Direct Train: 60 Years Later, Can Pamban Bridge Bring a Lost Route Back?," <em>Ada Derana</em>, April 10, 2025`,
  dh25: `"New Pamban Bridge Can Withstand Even Stronger Cyclones than the One in 1964: RVNL Director," <em>Deccan Herald</em> (PTI), April 6, 2025`,
  mausam: `N. S. Bhaskara Rao and S. Mazumdar, "A Synoptic Study of Rameswaram Cyclone of December 1964 and the Storm Wave Caused by It," <em>Mausam</em> 17, no. 2 (1966): 171`,
  dte: `"A Bridge Too Far-Fetched," <em>Down To Earth</em>, November 15, 2002`,
  seastrand: `Anna Lise Seastrand, "History, Myth, and Maṭam in Southeast Indian Portraits," <em>Cracow Indological Studies</em> 24, no. 1 (2022)`,
  michell: `George Michell, <em>Architecture and Art of Southern India: Vijayanagara and the Successor States</em> (Cambridge: Cambridge University Press, 1995), chap. 7`,
  tourism: `Ministry of Tourism, Government of India, "Sri Ramanathaswamy Temple," <em>Incredible India</em>`,
};
page(RM, { title: 'Ramanathaswamy Temple, Rameswaram', header: 'rm-gopuram-east', layout: 'image-header',
  desc: `A Shiva temple located on Pamban Island in the Palk Strait — at the exact point where the Ramayana sends Rama across the sea to Lanka.`,
  path: ['rameswaram-history', 'rameswaram-geography-and-water', 'rameswaram-gallery-tour', 'rameswaram-temple-design', 'rameswaram-visual-glossary'],
  tags: ['coastal', 'bay-of-bengal', 'shiva', 'ramayana', 'pilgrimage', 'tirtha', 'wells'],
  meta: { 'dcterms:temporal': '1100 - 1800', 'dcterms:date': 'c. 12th c. (sanctum); 17th-18th c. (corridors, towers)', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram, Pamban Island, Palk Strait, Tamil Nadu' },
  body: `${lede(`At Rameswaram, we find that sacred water runs in both directions. In the vast majority of temples, worshippers pour water over the god so as to honor them. But at this temple, attendants and temple workers first pour water over the worshipper, well by well, from 22 wells named for India's sacred rivers and pilgrimage places, before the pilgrim may enter the sanctum. This tradition has roots in the temple's founding story, in which Rama is said to have cleansed and purified himself at this site after killing Ravana.`)}
<p>This bidirectional traffic is also how the temple itself was built. When James Burgess recorded its daily ritual in 1883, pilgrims from the north carried Ganges water south to bathe the linga, while they themselves were bathed in the island's own wells. Specifically, two of those wells are named Ganga and Yamuna. The funding for the temple also came from both shores of the strait, including a 12th-century Sri Lankan king by the name Nissankamalla, and later from the Setupati rulers of Ramnad on the mainland. The latter are responsible for building most of the temple's modern-day infrastructure.</p>
<x-widget type="map" nodes="rameswaram-geography-and-water*" cap="Places tied to Rameswaram by water, stone and story."></x-widget>
<h3>Explore</h3>
<x-widget type="cards" items="rameswaram-history,rameswaram-geography-and-water,rameswaram-gallery-tour,rameswaram-temple-design,rameswaram-visual-glossary"></x-widget>
<h3>Where to next?</h3>
<x-sail items="mt-trincomalee|Sail across the strait to Trincomalee;shore-temple-mamallapuram|Sail north to Mamallapuram;${SK}|Sail north to Srikurmam;jagannatha-temple-puri|Sail north to Puri;konark-sun-temple|Sail north to Konark;prambanan-temple-java|Sail east to Java, then trek inland to Prambanan;monsoon-tigers|Back to the map|back"></x-sail>
${src(rmSrc.ritual, rmSrc.hegsacred, rmSrc.eck, rmSrc.bes, rmSrc.burgess, rmSrc.fergusson, rmSrc.pathmanathan, rmSrc.setu, rmSrc.valentia)}` });

/* ---- History (timeline) ---- */
page('rameswaram-history', { title: 'Rameswaram: History', type: 'path', parent: RM, media: 'rm-corridor-1913',
  desc: `A timeline of the Ramanathaswamy Temple, starting from the Tevaram hymns before ending at NASA's 2020 image of the causeway.`,
  path: ['rm-h-tevaram', 'rm-h-sanctum', 'rm-h-nissanka', 'rm-h-1414', 'rm-h-setupatis', 'rm-h-kilavan', 'rm-h-dutch', 'rm-h-1746', 'rm-h-third-corridor', 'rm-h-1809', 'rm-h-1841', 'rm-h-1849', 'rm-h-1883', 'rm-h-1914', 'rm-h-1964', 'rm-h-2020'],
  meta: { 'dcterms:temporal': '600 - 2020', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<p>Tamil Shaiva poets praised Rameswaram in the seventh century. As for the construction itself, the oldest stone around the sanctum is usually dated to the 12th century, whereas the walls and corridors that define the temple today were built in the 17th and 18th centuries under the Setupati rulers of Ramnad.</p>
<x-widget type="audio-inline" s="tevaram-rameswaram" cap="Sundarar's Tevaram hymn to Shiva at Tiruketheeswaram, near Mannar in Sri Lanka, the temple at the far end of the causeway from Rameswaram."></x-widget>
<x-widget type="timeline" nodes="rameswaram-history*" cap="Rameswaram, c. 600-2020."></x-widget>
${src(rmSrc.tevaram, rmSrc.gaur, rmSrc.bes, rmSrc.burgess, rmSrc.ritual, rmSrc.pib, rmSrc.hindu64)}` });
page('rm-h-tevaram', { title: '7th century: Sambandar and Appar sing Rameswaram', parent: 'rameswaram-history', media: 'rm-sambandar-met', tags: ['shiva', 'pilgrimage'],
  desc: `Two Tamil Shaiva saints compose hymns to Shiva at Rameswaram, which were later collected in the Tevaram.`,
  meta: { 'dcterms:temporal': '600 - 699', 'dcterms:date': '7th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<x-media s="rm-sambandar-met" size="small" align="right" cap="desc"></x-media><p>Rameswaram appears in the Tevaram, a collection of Tamil hymns to Shiva that were created by three poet-saints. Sambandar composed two hymns to the temple while Appar composed one. Because of this, the temple was placed on the Tamil Shaiva pilgrimage map centuries before most of the present buildings existed.</p><p>The bronze shown here was made in the Chola country in the late 11th century, about four centuries after Sambandar lived, and shows him as a child.</p><div class="clear"></div>${conn(XL('mt-tr-stop-hymns', "Sambandar's hymn to Trincomalee"), LK('rameswaram-visual-glossary', 'Glossary'))}${src(rmSrc.tevaram, rmSrc.gaur, rmSrc.met)}` });
page('rm-h-sanctum', { title: 'c. 12th century: The sanctum', parent: 'rameswaram-history', media: 'rm-fergusson-plan', tags: ['shiva', 'linga'],
  desc: `The oldest stone in the temple, around the linga of Ramanatha, is usually dated to the 12th century.`,
  meta: { 'dcterms:temporal': '1100 - 1199', 'dcterms:date': 'c. 12th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Sanctum, Ramanathaswamy Temple' },
  body: `<x-media s="rm-fergusson-plan" size="small" align="right" cap="desc"></x-media><p>James Fergusson observed that the central shrines are built of a dark, hard limestone unlike the rest of the temple, which lends credence to the theory that they are older. He also notes in his observations that the temple's early inscriptions were destroyed during a lawsuit over its management, yet another reason why the temple's early history is difficult to date.</p><p>But that was a revision. In the 1891 edition of his survey, the source of the plan shown here, Fergusson had written that the whole temple "was begun and finished on a previously settled plan." Bes and Branfoot, however, take issue with that framing, and in fact, argue the very opposite: the temple "was not built all at once on a clearly defined layout," and each phase of expansion was followed by infilling.</p><div class="clear"></div>${unc(`No dated inscription survives for the sanctum, and the 12th-century date is based on style.`)}${conn(LK('rm-d-linga', "Rama's linga"), XL('mt-tr-stop-valmiki', 'Trincomalee: Ravana lifts Kailasa'))}${src(rmSrc.fergusson, rmSrc.ferg1891, rmSrc.bes, rmSrc.gaur, rmSrc.sethuraman)}` });
page('rm-h-nissanka', { title: 'c. 1187-1196: Nissankamalla of Polonnaruwa', parent: 'rameswaram-history', media: 'rm-galpota', tags: ['pilgrimage', 'coastal', 'bay-of-bengal'],
  desc: `A Sri Lankan king who claimed Kalinga birth records gifts and a building at Rameswaram.`,
  meta: { 'dcterms:temporal': '1187 - 1196', 'dcterms:date': 'Reign of Nissankamalla, c. 1187-1196', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram; inscription at Polonnaruwa, Sri Lanka' },
  body: `<x-media s="rm-galpota" size="medium" cap="desc"></x-media><p>Bes and Branfoot cite an inscription of Nissankamalla, king of Polonnaruwa in Sri Lanka, in which he records that he weighed himself against gifts, a rite known as tulabhara, and built a temple at Rameswaram. Nissankamalla also claimed birth in Kalinga, the coast of Srikurmam. As a result, through this inscription, we're able to link Sri Lanka, Rameswaram and Kalinga, with a Sri Lankan king as patron on the Indian side of the strait.</p><p>He was not the first king to weigh himself here. Around 930 the Chola king Parantaka performed the same rite at "beautiful Rāmatīrtha, where the ablest monkey flocks built the bridge," one of three sites he chose to declare himself an independent sovereign.</p>${conn(LK(SK, 'Srikurmam (Kalinga)'), XL('mt-trincomalee', 'Trincomalee'))}${src(rmSrc.ez, rmSrc.bes)}` });
page('rm-h-1414', { title: '1414 or 1464: A Ceylon prince and Trincomalee stone', parent: 'rameswaram-history', media: 'rm-gemini11', tags: ['shiva', 'pilgrimage', 'coastal'],
  desc: `The main shrines are said to have been built with the help of a Ceylon prince, Pararajasekhara, from stone cut at Trincomalee.`,
  meta: { 'dcterms:temporal': '1414 - 1464', 'dcterms:date': 'Saka 1386 per Burgess (= 1464 CE, though he writes 1414); Saka 1336 (= 1414) per Pathmanathan', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram; stone said to come from Trincomalee' },
  body: `<x-media s="rm-gemini11" size="medium" cap="desc"></x-media><p>Burgess's 1886 survey reports that the main shrines "are said to have been built by Udaiyan Sétupati, with the aid of a Ceylon prince styled Pararaja Sékhara in S. 1386 (A.D. 1414), the latter having had the stones hewn at Trinkónamalai and numbered on the spot." Pararajasekhara was a throne name of the Aryacakravarti kings of Jaffna. If we assume that the account is fully accurate, then we're able to conclude that the shrines at the end of Rama's bridge were built with Sri Lankan support and Sri Lankan stone, quarried at Trincomalee, the site of Koneswaram.</p>${unc(`Burgess reports this as tradition, and his dates do conflict at times. For instance, Saka 1386 is 1464, not 1414.`)}${conn(XL('mt-trincomalee', 'Trincomalee'), LK('rm-g-trincomalee', 'Map: the stone from Trincomalee'))}${src(rmSrc.burgess, rmSrc.pathmanathan, rmSrc.bes)}` });
page('rm-h-setupatis', { title: '17th century: The Setupatis of Ramnad', parent: 'rameswaram-history', media: 'rm-thirumalai-setupati', tags: ['setupati', 'pilgrimage'],
  desc: `The Setupati rulers of Ramnad take charge of the temple and its pilgrims and begin large building campaigns.`,
  meta: { 'dcterms:temporal': '1600 - 1699', 'dcterms:date': '17th century', 'dcterms:coverage': '9.3712,78.8308', 'dcterms:spatial': 'Ramanathapuram (Ramnad), approx.' },
  body: `<x-media s="rm-thirumalai-setupati" size="small" align="right" cap="desc"></x-media><p>From the 17th century, the Setupatis, rulers of Ramnad on the mainland opposite the island, presented themselves as guardians of the causeway and of the pilgrims who crossed it. Bes and Branfoot show just how much wealth they invested into the temple, funding walls, gateways, and corridors, among other projects.</p><p>Their claim to rule ran through the temple. Bes and Branfoot describe a sovereignty built on devotion to three figures at once. The first is the family goddess Rajarajeshvari, who gave them the sceptre of authority; the second is Rama; and the third is the linga at Rameswaram, together with their title as protectors of the Setu.</p><div class="clear"></div>${conn(LK('rm-d-donors', 'Standing donor portraits'), LK('rm-g-ramnad', 'Map: Ramnad'))}${src(rmSrc.bes, rmSrc.branfoot)}` });
page('rm-h-kilavan', { title: 'c. 1671-1710: Kilavan Setupati', parent: 'rameswaram-history', media: 'rm-kilavan-setupati', tags: ['setupati', 'donor'],
  desc: `Kilavan Setupati is portrayed in stone inside the temple, his hands joined in worship.`,
  meta: { 'dcterms:temporal': '1671 - 1710', 'dcterms:date': 'r. c. 1671-1710 (dating from the photograph record)', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Corridors, Ramanathaswamy Temple' },
  body: `<x-media s="rm-kilavan-setupati" size="small" align="right" cap="desc"></x-media><p>A painted statue in the temple depicts Raghunatha Setupati II, known as Kilavan Setupati, standing with his hands joined in prayer. In the frame of the statue, he is dressed as a king and posed as a pilgrim.</p><div class="clear"></div>${conn(LK('rm-d-donors', 'Standing donor portraits'), XL('c-1240-1260-king-narasimha-i-with-his-guru-1', 'Konark: Narasimha I with his guru'))}${src(rmSrc.bes, 'Balajijagadesh, "Kilavan Sethupathi," photograph, 2012, Wikimedia Commons, CC BY-SA 3.0')}` });
page('rm-h-dutch', { title: '17th-18th century: Kings, pilgrims and Dutch merchants', parent: 'rameswaram-history', media: 'rm-voc-map', tags: ['setupati', 'pilgrimage', 'coastal', 'bay-of-bengal'],
  desc: `Bes and Branfoot study the temple alongside Dutch East India Company records from across the strait.`,
  meta: { 'dcterms:temporal': '1658 - 1799', 'dcterms:date': '17th-18th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Palk Strait' },
  body: `<x-media s="rm-voc-map" size="medium" cap="desc"></x-media><p>After 1658, the Dutch East India Company held the coast of Ceylon facing Rameswaram, and its governors monitored traffic through the Pamban channel. Bes and Branfoot attempt to study the temple and its history through the records kept by the Company. In fact, their title borrows a phrase describing pilgrims who came "from all quarters of the Indian world." Burgess made a similar observation in the 1880s, writing that more pilgrims arrived from Nepal and north of the Ganges than from the neighboring Tamil districts.</p><p>We're able to identify the temple's worth through logs kept by the Company. In 1663 the Dutch governor of Ceylon, Rijckloff van Goens, wrote that it drew "people from the whole of Hindustan, Orixa [Orissa] and Bengale." Two letters from the Company in 1674, written in cipher, gave the temple its own code symbol. When Company troops took the island in 1690, Ramnad's soldiers retreated into the temple, and the Dutch, unwilling to attack it and wary of the pilgrims arriving "daily from all quarters of the Indian world," signed a new treaty with Kilavan Setupati and withdrew. A letter written for the Company that year named "the Ramanacoijl pagoda and Cassie" (Kashi, or Varanasi) as "highly estimated places of all heathen kings," pairing Rameswaram with the holy city at the other end of India.</p>${conn(XL('mt-trincomalee', 'Trincomalee'), LK('tour-ramayana', 'Tour: The Ramayana crossing'))}${src(rmSrc.bes, rmSrc.ritual)}` });
page('rm-h-1746', { title: '1746: Pilgrims stranded at the channel', parent: 'rameswaram-history', media: 'rm-harbour', tags: ['pilgrimage', 'coastal'],
  desc: `The Dutch occupy the island a second time, and thousands of pilgrims are stranded on the mainland shore.`,
  meta: { 'dcterms:temporal': '1746', 'dcterms:date': '1746 - January 1747', 'dcterms:coverage': '9.2817,79.2010', 'dcterms:spatial': 'Pamban channel and Rameswaram island' },
  body: `<x-media s="rm-harbour" size="medium" cap="desc"></x-media><p>In 1746, the Dutch East India Company occupied Rameswaram island again. Its troops never entered the temple, but they blocked the crossing. The result of the pseudo-invasion was that about 4,000 pilgrims were stuck on the mainland across the Pamban channel, according to Bes and Branfoot. Fever spread through the garrison, resulting in the Company's move in  January 1747 to withdraw without gaining anything from the expedition.</p>${conn(LK('rm-h-dutch', 'Kings, pilgrims and Dutch merchants'), LK('rm-g-pamban', 'Map: the Pamban channel'))}${src(rmSrc.bes)}` });
page('rm-h-third-corridor', { title: '1763-1795: The third corridor', parent: 'rameswaram-history', media: 'corridor3', tags: ['corridor', 'setupati'],
  desc: `The outermost corridor, with about 1,200 pillars, is completed under Muthuramalinga Setupati.`,
  meta: { 'dcterms:temporal': '1763 - 1795', 'dcterms:date': 'r. 1763-1795', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Third prakara, Ramanathaswamy Temple' },
  body: `<x-media s="corridor3" size="full" cap="desc"></x-media><p>The third and outermost corridor was completed under Muthuramalinga Setupati, who ruled from 1763 to 1795. It has roughly 1,200 pillars and is widely described as the longest temple corridor in the world.</p>${conn(LK('rm-d-corridors', 'Temple design: The corridors'), LK('sk-d-tortoises', "Srikurmam's pillared walkway"))}${src(rmSrc.fergusson, rmSrc.bes, rmSrc.branfoot)}` });
page('rm-h-1809', { title: '1809: Henry Salt draws the gateway', parent: 'rameswaram-history', media: 'rm-salt-1809', tags: ['travellers-views', 'gopuram'],
  desc: `Henry Salt, traveling with Viscount Valentia, publishes a view of the temple's gateway tower.`,
  meta: { 'dcterms:temporal': '1809', 'dcterms:date': '1809', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram ("Ramisseram")' },
  body: `<x-media s="rm-salt-1809" size="full" cap="desc"></x-media><p>Salt served as secretary and draftsman to Viscount Valentia, whose party reached Rameswaram by boat from Mannar in Ceylon rather than via land from India. The view was one of the plates included in Salt's Twenty-Four Views in 1809, the same year a painter on Colin Mackenzie's survey drew the Sun Temple at Konark. Hover over the boxes on the print for details.</p>${conn(XL('1809-the-first-survey-view', 'Konark: 1809, the Mackenzie survey watercolor'), LK('rm-d-towers', 'Gateway towers'))}${src(rmSrc.salt, rmSrc.valentia)}` });
page('rm-h-1841', { title: '1841: A procession in the galleries', parent: 'rameswaram-history', media: 'rm-saltykov-procession', tags: ['travellers-views', 'corridor', 'pilgrimage'],
  desc: `Prince Alexei Saltykov sketches a procession with elephants, musicians and dancers inside the corridors.`,
  meta: { 'dcterms:temporal': '1841', 'dcterms:date': 'June 1841 (drawn); c. 1851 (published)', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Corridors, Ramanathaswamy Temple' },
  body: `<x-media s="rm-saltykov-procession" size="full" cap="desc"></x-media><p>Saltykov's lithograph of the temple shows corridors wide enough to hold a festival procession, so much so that even elephants would fit in. Note that a European visitor in a top hat stands at the edge of the crowd, a reflection of the fact that the print was made for European buyers.</p>${conn(LK('rm-d-corridors', 'The corridors'), XL('shore-temple-mamallapuram', 'Shore Temple drawings, 1799-1847'))}${src('Alexei Saltykov, "Procession religieuse dans les galeries du couvent de Ramisseram," lithograph, c. 1851, British Library', rmSrc.bes)}` });
page('rm-h-1849', { title: 'c. 1849: The colonnade in watercolor', parent: 'rameswaram-history', media: 'watercolor-1849', tags: ['travellers-views', 'corridor'],
  desc: `A watercolor of a long carved colonnade, painted before the modern repainting.`,
  meta: { 'dcterms:temporal': '1849', 'dcterms:date': 'c. 1849', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Ramanathaswamy Temple' },
  body: `<x-embed src="widgets/compare.html?a=watercolor-1849.jpg&b=corridor1.jpg&la=c.%201849&lb=2021" h="380" cap="Drag the handle to compare the colonnade around 1849 with a corridor in 2021."></x-embed><p>The watercolor is credited to W. G. P. Jenkins, William W. Whelpdale and Ravanat Naik. The third name points to an Indian artist. Of course, as we learned and saw in class, many images later filed as "colonial" views were produced with Indian painters, and the crediting on the original painting is often the only record of their work.</p>${conn(LK('rm-d-corridors', 'The corridors'))}${src('W. G. P. Jenkins, William W. Whelpdale and Ravanat Naik, "Entrance to the Temple, Rameswaram," watercolor, c. 1849, British Library')}` });
page('rm-h-1883', { title: '1883: Burgess records the daily bath', parent: 'rameswaram-history', media: 'rm-benares-1877', tags: ['wells', 'tirtha', 'linga', 'pilgrimage'],
  desc: `James Burgess documents the temple's daily ritual, including the linga's bath in well water and Ganges water.`,
  meta: { 'dcterms:temporal': '1883', 'dcterms:date': '1883', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Sanctum and wells, Ramanathaswamy Temple' },
  body: `<x-media s="rm-benares-1877" size="medium" cap="desc"></x-media><p>In 1883 Burgess published a step-by-step account of how worship occurred at the temple on a daily basis. Each day an attendant draws water from the Koti well, the last of the 22, to bathe the linga, and the priest then pours "a vessel of Ganga water" over it. In a footnote Burgess adds that northern pilgrims often brought Ganges water with them as part of their travel, and it was received to much fanfare. In particular, he describes it being received with "great éclat, elephants and dancing girls going out with music to convey it to the temple." Eck notes that the temple kept its own rules for accepting the Ganges water pilgrims brought for this bath.</p>${conn(LK('rm-d-tirthas', 'The 22 wells'), LK('pu-d-snana', 'Puri: Snana Yatra'))}${src(rmSrc.ritual, rmSrc.eck)}` });
page('rm-h-1914', { title: '1914: The railway reaches the island', parent: 'rameswaram-history', media: 'rm-dhanushkodi-station', tags: ['pilgrimage', 'coastal'],
  desc: `A railway bridge crosses the Pamban channel, and trains run to Dhanushkodi to meet the ferry to Ceylon.`,
  meta: { 'dcterms:temporal': '1914', 'dcterms:date': '1914', 'dcterms:coverage': '9.2817,79.2010', 'dcterms:spatial': 'Pamban channel and Dhanushkodi' },
  body: `<x-media s="rm-dhanushkodi-station" size="small" align="right" cap="desc"></x-media><p>In 1914, British engineers opened a railway bridge across the Pamban channel, with a rolling lift span that opened for ships. Because of the architectural development, trains were able to run across the island to Dhanushkodi, and from there a short ferry took travelers across the strait to Talaimannar in Ceylon. The service, known as the Indo-Ceylon Boat Mail, led all kinds of visitors to traverse the same crossing the Ramayana gives to Rama's army. But it ended with the cyclone in 1964.</p><div class="clear"></div>${conn(LK('rm-g-pamban', 'Map: the Pamban channel'), LK('rm-h-1964', '1964: The cyclone'))}${src(rmSrc.pib, rmSrc.derana)}` });
page('rm-h-1964', { title: 'Dec. 22-23, 1964: The cyclone', parent: 'rameswaram-history', media: 'rm-dhanushkodi-church', tags: ['cyclone', 'coastal', 'bay-of-bengal'],
  desc: `A cyclone destroys Dhanushkodi, and thousands shelter in the temple corridors.`,
  meta: { 'dcterms:temporal': '1964', 'dcterms:date': '22-23 December 1964', 'dcterms:coverage': '9.152,79.445', 'dcterms:spatial': 'Dhanushkodi, Pamban Island (approx.)' },
  body: `<x-embed src="widgets/storm.html" h="320" cap="Start the storm, then take shelter in the corridor."></x-embed><p>On the night of Dec. 22, 1964, a cyclone struck Pamban Island and destroyed Dhanushkodi, the town located at its tip. Reports from the time, from sources like The Hindu, suggest that thousands of people sheltered inside the temple's corridors. The shell of Dhanushkodi's church still stands in the sand.</p><p>The storm also caught the night train from Pamban. According to the Railway Ministry at the time, it "left Pamban at 11.55 pm on December 22 with 110 passengers," and pieces of its wooden carriages later washed ashore on the Sri Lankan coast. The waves were so strong that they affected both sides of the strait. Meteorologists writing in 1966 reported that the waves "invaded the small islands of Mannar (Ceylon) and Rameswaram (India)," and that more than a thousand people died.</p><x-media s="rm-dhanushkodi-church" size="small" align="right" cap="desc"></x-media><div class="clear"></div>${conn(LK('tour-monsoon', 'Tour: The monsoon and the storm'), XL('26-december-2004-the-tsunami', 'Shore Temple: the 2004 tsunami'))}${src(rmSrc.hindu64, rmSrc.dh25, rmSrc.mausam)}` });
page('rm-h-2020', { title: '2020: The causeway as seen from space', parent: 'rameswaram-history', media: 'rm-adams-bridge', tags: ['ramayana', 'coastal'],
  desc: `A NASA satellite image shows the chain of shoals pilgrims call Rama's bridge.`,
  meta: { 'dcterms:temporal': '2020', 'dcterms:date': '25 March 2020', 'dcterms:coverage': '9.12,79.52', 'dcterms:spatial': "Adam's Bridge (Rama Setu), approx." },
  body: `<x-media s="rm-adams-bridge" size="full" cap="desc"></x-media><p>NASA has measured the chain of limestone shoals as about 48 kilometers long, though it notes that the shoals' geological origin is still debated. In the Ramayana, Rama's army builds a bridge across the sea from this coast to Lanka, a thesis that aligns well with what can be seen in the satellite images. As a result, many devotees have gripped onto the images since as early as 2002, when websites circulated NASA images as evidence of a man-made bridge. NASA, however, has pushed back against supporting that thesis, saying that images from orbit "cannot provide direct information about the origin or age of a chain of islands, and certainly not determine whether humans were involved."</p>${conn(LK('tour-ramayana', 'Tour: The Ramayana crossing'), XL('stories-on-the-balustrades', 'Prambanan: the Ramayana reliefs'))}${src(rmSrc.nasa, rmSrc.dte, rmSrc.setu)}` });

/* ---- Geography and water ---- */
page('rameswaram-geography-and-water', { title: 'Rameswaram: Geography and water', type: 'path', parent: RM, media: 'rm-iss-2016',
  desc: `The temple's position on an island in the Palk Strait, and the sea and storms that shape it.`,
  path: ['rm-g-temple', 'rm-g-agni', 'rm-d-tirthas', 'rm-g-lakshmana', 'rm-g-dhanushkodi', 'rm-g-setu', 'rm-g-pamban', 'rm-g-ramnad', 'rm-g-trincomalee'],
  meta: { 'dcterms:temporal': '1100 - 2020', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Pamban Island and the Palk Strait' },
  body: `<p>Rameswaram is located on Pamban Island, which stands between the Indian mainland and Sri Lanka. The temple itself is a short walk from the sea on the island's east side. On the temple's west, the Pamban channel separates the island from the mainland. On the other hand, to the southeast, a sand spit runs out to Dhanushkodi, and the chain of shoals continues toward Mannar in Sri Lanka, oddly reminiscent of the tale presented in the Ramayana. The water that surrounds this island is shallow and has been a common target of Bay of Bengal cyclones.</p>
<x-widget type="map" nodes="rameswaram-geography-and-water*" cap="Each point is tied to Rameswaram by the sea, its rulers or its stone."></x-widget>${src(rmSrc.nasa, rmSrc.bes, rmSrc.hindu64, rmSrc.heg, rmSrc.burgess, rmSrc.fergusson)}` });
page('rm-g-temple', { title: 'The temple', parent: 'rameswaram-geography-and-water', media: 'rm-temple-mk1', tags: ['shiva', 'coastal'], desc: `The Ramanathaswamy Temple, on the northeast side of Pamban Island.`, meta: { 'dcterms:temporal': '1100 - 1800', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Ramanathaswamy Temple, Rameswaram' },
  body: `<x-media s="rm-temple-mk1" size="small" align="right" cap="desc"></x-media><p>The building's history is closely integrated with the sea. For example, Fergusson found one shrine, the Gandhamadana vimana, so corroded by sea air that it became nearly impossible to date it. In that sense, not only has the sea shaped much of the temple that we see, but it has also kept us from seeing other parts.</p><div class="clear"></div>${src(rmSrc.fergusson, rmSrc.bes)}` });
page('rm-g-agni', { title: 'Agni Tirtham', parent: 'rameswaram-geography-and-water', media: 'beach', tags: ['tirtha', 'coastal', 'pilgrimage'], desc: `The sea that is located just east of the temple. This is where pilgrims take their first bath.`, meta: { 'dcterms:temporal': '1100 - 2026', 'dcterms:date': 'In use today', 'dcterms:coverage': '9.2885,79.3200', 'dcterms:spatial': 'Beach east of the temple (approx.)' },
  body: `<x-embed src="widgets/bathe.html" h="320" cap="Press and hold to bathe."></x-embed><p>Agni Tirtham lies outside the temple and is not counted among the 22 wells. It is the saltwater bath that precedes the freshwater ones.</p>${conn(LK('rm-d-tirthas', 'The 22 wells'), LK('tour-water', 'Tour: Water and tanks'))}${src(rmSrc.heg, rmSrc.setu)}` });
page('rm-g-lakshmana', { title: 'Lakshmana Tirtha and the island tanks', parent: 'rameswaram-geography-and-water', media: 'rm-lakshmana-tank', tags: ['tirtha', 'tank', 'ramayana'], desc: `Large tanks named for figures from the Ramayana lie across the island, outside the main temple.`, meta: { 'dcterms:temporal': '1100 - 2026', 'dcterms:coverage': '9.2880,79.3105', 'dcterms:spatial': 'West of the temple (approx.)' },
  body: `<x-widget type="carousel" items="rm-lakshmana-tank,rm-sugreeva-tirtha,rm-floating-stone" cap="Lakshmana Tirtha, Sugriva Tirtha and a floating stone shown to pilgrims near Rama Tirtha."></x-widget><p>The 22 wells inside the temple are only part of the island's sacred water. Tanks named for Lakshmana, Sugriva and other figures from the Ramayana lie outside the walls. According to the Setu Mahatmya, there are dozens of these tirthas across the island. Near Rama Tirtha, pilgrims are shown light stones that float, presented as samples of the stones used to build Rama's bridge.</p>${src(rmSrc.setu, rmSrc.heg)}` });
page('rm-g-dhanushkodi', { title: 'Dhanushkodi', parent: 'rameswaram-geography-and-water', media: 'rm-dhanushkodi-pano', tags: ['cyclone', 'coastal'], desc: `The town at the tip of the island, which was destroyed by the 1964 cyclone.`, meta: { 'dcterms:temporal': '1964', 'dcterms:coverage': '9.152,79.445', 'dcterms:spatial': 'Dhanushkodi (approx.)' },
  body: `<x-media s="rm-dhanushkodi-pano" size="full" cap="desc"></x-media><p>Dhanushkodi was a sacred bathing place in its own right, according to Burgess. It was located at the end of the sand spit, and in fact, some tradition, per Eck, suggests that Rama released a spring of Ganges water there.</p>${conn(LK('rm-h-1964', '1964: The cyclone'))}${src(rmSrc.hindu64, rmSrc.ritual, rmSrc.eck)}` });
page('rm-g-setu', { title: "Adam's Bridge (Rama Setu)", parent: 'rameswaram-geography-and-water', media: 'rm-two-seas', tags: ['ramayana', 'coastal'], desc: `The chain of shoals between Pamban Island and Mannar Island.`, meta: { 'dcterms:temporal': '2020', 'dcterms:coverage': '9.12,79.52', 'dcterms:spatial': "Adam's Bridge (approx. midpoint)" },
  body: `<x-media s="rm-two-seas" size="medium" cap="desc"></x-media><p>The sand spit ends beyond Dhanushkodi, where this photograph was taken, and the shoals continue toward Mannar Island. Bes and Branfoot put the distance between the two islands at only around 20 miles. They write that "for pilgrims, traders, and armies, this is the route between the mainland and Sri Lanka."</p>${conn(LK('rm-h-2020', '2020: The causeway as seen from space'), LK('tour-ramayana', 'Tour: The Ramayana crossing'))}${src(rmSrc.bes, rmSrc.nasa)}` });
page('rm-g-pamban', { title: 'The Pamban channel', parent: 'rameswaram-geography-and-water', media: 'rm-pamban-bridge', tags: ['coastal', 'pilgrimage'], desc: `The channel between the island and the mainland, crossed by boat until the railway bridge opened in 1914.`, meta: { 'dcterms:temporal': '1914', 'dcterms:coverage': '9.2817,79.2010', 'dcterms:spatial': 'Pamban channel (approx.)' },
  body: `<x-media s="rm-pamban-bridge" size="medium" cap="desc"></x-media><p>Until the railway bridge opened in 1914, pilgrims reached the island by boat.</p>${conn(LK('rm-h-1746', '1746: Pilgrims stranded at the channel'), LK('rm-h-1914', '1914: The railway reaches the island'))}${src(rmSrc.bes, rmSrc.pib)}` });
page('rm-g-ramnad', { title: 'Ramanathapuram (Ramnad)', parent: 'rameswaram-geography-and-water', media: 'rm-ramalinga-vilasam', tags: ['setupati'], desc: `The mainland seat of the Setupati rulers who built the corridors.`, meta: { 'dcterms:temporal': '1600 - 1800', 'dcterms:coverage': '9.3712,78.8308', 'dcterms:spatial': 'Ramanathapuram (approx.)' },
  body: `<x-media s="rm-ramalinga-vilasam" size="medium" cap="desc"></x-media><p>The Setupatis ruled from Ramnad, which is located across the channel.</p><p>Their audience hall there, the Ramalinga Vilasam, was built around 1700. Murals painted inside in the 1720s show the Setupati receiving the sceptre of authority from the goddess Rajarajeshvari, as well as scenes from the Ramayana. Anna Seastrand argues that an image of Rama enthroned on the west wall framed the king himself when he sat on the throne in front of it, so the lord of the causeway was seen against the god who crossed it. This mural is notable especially since aside from this residence, all other palace murals of this period in southern India have disappeared.</p>${conn(LK('rm-h-setupatis', 'The Setupatis of Ramnad'))}${src(rmSrc.bes, rmSrc.seastrand, rmSrc.michell)}` });
page('rm-g-trincomalee', { title: 'Trincomalee: the stone of 1414', parent: 'rameswaram-geography-and-water', media: 'rm-koneswaram', tags: ['coastal', 'shiva'], desc: `Where the stone for the 15th-century rebuilding is said to have been cut.`, meta: { 'dcterms:temporal': '1414', 'dcterms:coverage': '8.5819,81.2456', 'dcterms:spatial': 'Trincomalee, Sri Lanka' },
  body: `<x-media s="rm-koneswaram" size="medium" cap="desc"></x-media><p>Trincomalee, on Sri Lanka's east coast, is the site of Koneswaram, a Shiva temple on a headland above the harbor that Sambandar also praised in the Tevaram. See ${LK('rm-h-1414', '1414 or 1464')} and the team's ${XL('mt-trincomalee', 'Trincomalee')} entry.</p>${src(rmSrc.burgess, rmSrc.tevaram)}` });

/* ---- Temple design ---- */
page('rameswaram-temple-design', { title: 'Rameswaram: Temple design', type: 'path', parent: RM, media: 'rm-south-gopuram',
  desc: `Five parts of the Ramanathaswamy Temple and what each connects to.`,
  path: ['rm-d-tirthas', 'rm-d-corridors', 'rm-d-donors', 'rm-d-towers', 'rm-d-linga'],
  meta: { 'dcterms:temporal': '1100 - 1800', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Ramanathaswamy Temple' },
  body: `<p>The temple is organized as a sequence, following the order of sea, wells, corridor, and then god. The wells divide sacred water into 22 baths, the corridors carry pilgrims and processions, donor portraits line the route, gateway towers face the town and the linga Rama is said to have installed stands at the center.</p><ol>
<li>${LK('rm-d-tirthas', 'The 22 wells and Agni Tirtham')}</li><li>${LK('rm-d-corridors', 'The corridors')}</li><li>${LK('rm-d-donors', 'Standing donor portraits')}</li><li>${LK('rm-d-towers', 'Gateway towers')}</li><li>${LK('rm-d-linga', "Rama's linga")}</li></ol>${src(rmSrc.bes, rmSrc.branfoot, rmSrc.heg)}` });
page('rm-d-tirthas', { title: 'Twenty-two tirthas (wells and tanks) and Agni Tirtham', parent: 'rameswaram-temple-design', media: 'rm-temple-inside', tags: ['wells', 'tirtha', 'tank', 'pilgrimage', 'coastal'],
  desc: `The sea bath and the 22 wells pilgrims pass through, in order, before entering the sanctum.`,
  meta: { Repository: 'In place at the Ramanathaswamy Temple, Rameswaram', 'Acc. No.': 'In situ', 'dcterms:temporal': '1600 - 2026', 'dcterms:date': 'Undated; in use today; most of the setting is 17th-18th c.', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Inside the temple walls; Agni Tirtham is the beach east of the temple', Material: 'Stone-lined wells and tanks; the sea' },
  body: `<x-embed src="widgets/wells.html" h="400" cap="Pour the wells in order, toward the sanctum. One note per well, in raga Mayamalavagowla."></x-embed>
<p>Julia Hegewald's work on sacred tanks, which we read for the Oct. 8 lecture, frames how the wells work. Bathing at the site follows quite a rigid order, first beginning with the sea at Agni Tirtham. Once the devotee has visited that body, they then approach the wells and tanks inside the temple, one at a time, before they are deemed clean enough to enter the shrine.</p>
<p>How the wells are named is a reflection of the sacred geography of north India. Ganga, Yamuna and Gaya are all represented as wells here, so the major rivers and pilgrimage places of the subcontinent appear on an island at its southern tip. One common order that some devotees follow involves beginning with Mahalakshmi before ending with Koti, the well whose water is used for the god's bath. Some wells are quite closely tied to the temple's religious history. One well is named Brahmahatya Vimochana, which stands for "release from the sin of killing a Brahmin," the sin the temple's founding story has Rama atoning for here.</p>
${unc(`Lists of the 22 wells differ in order and names.`)}
${conn(LK('rm-h-1883', '1883: the daily bath'), LK('rm-g-agni', 'Agni Tirtham'), XL('the-tank-and-varaha', 'Shore Temple: fresh water beside the sea'), LK('pu-d-snana', 'Puri: Snana Yatra'), LK('tour-water', 'Tour: Water and tanks'))}
<p class="srcs"><small>Sources: ${rmSrc.ritual}; ${rmSrc.heg}; ${rmSrc.hegsacred}; ${rmSrc.eck}; ${rmSrc.gaur}; ${rmSrc.bes}; ${rmSrc.setu}; ${rmSrc.sethuraman}.</small></p>` });
page('rm-d-corridors', { title: 'The corridors', parent: 'rameswaram-temple-design', media: 'rm-prakaram-gitakart', tags: ['corridor', 'setupati', 'pilgrimage'],
  desc: `Long pillared corridors built under the Setupatis carry pilgrims and processions toward the sanctum.`,
  meta: { 'dcterms:temporal': '1600 - 1795', 'dcterms:date': '17th-18th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Prakaras, Ramanathaswamy Temple' },
  body: `<x-embed src="widgets/corridor.html" h="380" cap="Walk the third corridor. The nadaswaram grows louder on approach."></x-embed><x-widget type="audio-inline" s="rec-nadaswaram" cap="The recording used in the corridor walk."></x-widget><p>The corridors are the temple's best-known feature, including painted ceilings, carved brackets and raised platforms, all of which run the full length (which is unusually long in the case of this temple). Photographs from 2008 and 2011 show the pillars in bare grey stone, though they have since been painted yellow.</p><p>Fergusson measured the corridors in 1891 at "nearly 4000 feet in length," 20 to 30 feet wide and about 30 feet high, "carved on both sides, and in the hardest granite." He wrote that "it is the immensity of the labour here displayed that impresses us, much more than its quality." The paint has a history too. Fergusson complained that the corridors had been whitewashed and then "painted with blue, green, red, and yellow washes," so the grey stone of 2008 and 2011 was one stage in a long cycle of painting and stripping.</p><x-widget type="carousel" items="rm-fergusson-corridor,rm-prakaram-gitakart" cap="The central corridor in an 1891 engraving made from a photograph, and a corridor in 2011, before the yellow paint."></x-widget>${conn(LK('rm-h-1841', '1841'), LK('rm-h-1964', '1964'), LK('sk-d-tortoises', "Srikurmam's pillared walkway"))}${src(rmSrc.bes, rmSrc.branfoot, rmSrc.fergusson, rmSrc.ferg1891, 'Alexei Saltykov, lithograph, c. 1851, British Library', rmSrc.hindu64)}` });
page('rm-d-donors', { title: 'Standing donor portraits', parent: 'rameswaram-temple-design', media: 'rm-setupati-statue', tags: ['setupati', 'donor', 'corridor'],
  desc: `Setupati kings and donors in stone, worshipping along the pilgrims' route in the temple they paid for.`,
  meta: { Repository: 'In place at the Ramanathaswamy Temple, Rameswaram', 'Acc. No.': 'In situ', 'dcterms:temporal': '1600 - 1799', 'dcterms:date': '17th-18th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Corridors, Ramanathaswamy Temple', Material: 'Stone, painted' },
  body: `<x-media s="rm-wellcome-corridor" size="medium" cap="desc"></x-media>
<p>In an Oct. 13 lecture, Professor Kim showed a Konark relief of King Narasimha I seated with his guru. Rameswaram offers a later version of the same idea. Stone kings and donors stand along the corridors with their hands joined together in a praying formation. Bes and Branfoot, as part of their survey, counted 108 of these figures, which take on a real-life size, racking up more than in any other South Indian temple. Placed on the route to the sanctum, they remain permanent worshippers in their own temple. The paint on them is recent, given that they were renewed along with the corridor ceilings.</p>
<p>It's still unclear who precisely these people are. In 1891 Fergusson saw "portraits of the rajas of Ramnad" along one side of the central corridor, with their secretaries facing them. Meanwhile, writers that came in the decades that followed called all the figures Setupatis, ministers or relatives. Bes and Branfoot, in particular, identify two groups as Setupati family lines: 12 figures in the western corridor, where many pilgrims enter, and a set in the hall used for the god's annual wedding festival. For the roughly 60 figures on the east side, they rely on the Dutch records, which write that the temple was protected by "56 kings." That's also the traditional number of India's kingdoms. As a result, they argue that many of these statues may be "other kings of India or their representatives," not Setupatis at all.</p>
<x-embed src="widgets/compare.html?a=rm-setupati-statue.jpg&b=rm-vijayaraghunatha-setupati.jpg&la=A%20Setupati%20(2024)&lb=Vijayaraghunatha%20(2012)&fit=1" h="400" cap="The same pose and gesture, two different figures."></x-embed>
<p>The patrons chose to be shown among the visitors, not above them.</p>

${conn(XL('c-1240-1260-king-narasimha-i-with-his-guru-1', 'Konark: Narasimha I with his guru'), LK('rm-h-setupatis', 'The Setupatis of Ramnad'))}
<p class="srcs"><small>Sources: ${rmSrc.bes}; ${rmSrc.branfoot}; ${rmSrc.gaur}; ${rmSrc.burgess}; ${rmSrc.fergusson}; ${rmSrc.ferg1891}; Balajijagadesh, photographs of Setupati statues, Rameswaram, 2012, Wikimedia Commons, CC BY-SA 3.0.</small></p>` });
page('rm-d-towers', { title: 'Gateway towers', parent: 'rameswaram-temple-design', media: 'rm-east-gopuram', tags: ['gopuram', 'shiva'],
  desc: `Painted gopurams mark the temple's gates.`,
  meta: { 'dcterms:temporal': '1600 - 1800', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Gates, Ramanathaswamy Temple' },
  body: `<x-widget type="carousel" items="rm-east-gopuram,rm-gopuram-tower,rm-corridor-night" cap="The east gateway in 2025, the main gateway tower from the street, and a gateway lit at night."></x-widget><p>Tiered gateway towers, or gopurams, rise over the outer walls. Their painted plaster is renewed periodically, so the present colors are recent.</p><p>For much of the 19th century the towers stood unfinished. In 1891 Fergusson found that the four gateways of the outer wall were built "wholly of stone from the base to the summit," but only the western one was complete. The north and south towers were "hardly higher than the wall," and the large east tower "never was carried higher than we now see it." He thought work had stopped early in the 18th century, when wars "checked the prosperity of the land, and destroyed the wealth of the priesthood."</p>${conn(LK('rm-h-1809', '1809'), LK('sk-d-flagposts', "Srikurmam's gateway"))}${src(rmSrc.branfoot, rmSrc.ferg1891, rmSrc.valentia, rmSrc.salt)}` });
page('rm-d-linga', { title: "Rama's linga", parent: 'rameswaram-temple-design', media: 'rm-temple-mk3', tags: ['linga', 'shiva', 'ramayana'],
  desc: `At the center is the linga Rama is said to have installed to atone for killing Ravana.`,
  meta: { 'dcterms:temporal': '1100 - 1199', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Sanctum, Ramanathaswamy Temple' },
  body: `<x-media s="rm-temple-mk3" size="medium" cap="desc"></x-media><p>According to the Setu Mahatmya, Rama installed a linga here on his return from Lanka to atone for killing Ravana, who was a Brahmin. The sanctum image is in worship and as a result has not been photographed for publication. But this Nandi bull above faces it.</p><p>There are in fact two lingas. Bes and Branfoot describe the temple as built around one that Rama made of sand and a second, the Vishvanatha linga, that Hanuman brought from the Himalayas. According to a local priest that we spoke to, the linga from the north is usually worshipped first. Since at least the 12th century the sand linga has been counted among Shiva's twelve jyotirlingas, the "lingas of light" spread across India. Meanwhile, per that priest, Rameswaram is one of the four dhams, with Badrinath, Dwarka and Puri, that mark the edges of India's sacred map.</p>${conn(LK('rm-h-1883', '1883: the daily bath'), LK('jagannatha-temple-puri', 'Puri: another of the four dhams'), XL('a-herd-of-nandi-bulls-on-the-wall', 'Shore Temple: Nandi bulls'), LK('tour-ramayana', 'Tour: The Ramayana crossing'))}${src(rmSrc.setu, rmSrc.ritual, rmSrc.bes, rmSrc.tourism, rmSrc.eck, rmSrc.gaur, rmSrc.tevaram)}` });

/* ---- Gallery tour ---- */
const RMTOUR = [
  ['rm-gemini11', 'Two seas, one coast', `Gemini 11 photographed the region in 1966. Rameswaram sits at the shallow strait between India and Sri Lanka; Trincomalee is on Sri Lanka's east coast, at right.`],
  ['rm-adams-bridge', 'The causeway', `These are the shoals that pilgrims call Rama's bridge. The rulers of this coast took the title Setupati, "lord of the causeway."`],
  ['beach', 'The first bath', `Pilgrims begin with a bath in the sea at Agni Tirtham, just east of the temple, before the 22 wells inside.`],
  ['rm-floating-stone', 'A stone that floats', `Near Rama Tirtha, pilgrims are shown light stones that float. This is meant to show pilgrims a sample of the stones used to build the bridge.`],
  ['rm-salt-1809', 'A traveler\'s view, 1809', `Henry Salt drew a gateway tower over walled courtyards, with an elephant crossing the forecourt.`],
  ['rm-saltykov-procession', 'A procession inside, 1841', `Elephants, musicians and dancers fill the corridors while a European visitor looks on.`],
  ['watercolor-1849', 'The colonnade, c. 1849', `A carved colonnade before modern repainting. One of the three painters, Ravanat Naik, was Indian.`],
  ['rm-temple-inside', 'Bare stone, c. 2008', `The corridors in grey stone, before the current yellow paint. The wells lie inside these walls.`],
  ['corridor3', 'The third corridor', `About 1,200 pillars, repainted. Hover over the image to find the ceiling, the brackets and the pilgrims at the far end.`],
  ['rm-kilavan-setupati', 'A king at prayer', `Kilavan Setupati, palms joined, stands on the pilgrims' route.`],
  ['rm-temple-mk3', 'Nandi', `Shiva's bull faces the sanctum where Rama's linga is kept.`],
  ['rm-temple-saral', 'The temple at night', `A gateway tower lit after dark. Till this day, the temple remains a working pilgrimage center.`],
  ['rm-dhanushkodi-pano', 'After the storm', `Dhanushkodi, destroyed by the 1964 cyclone, when thousands sheltered in the temple corridors.`],
];
page('rameswaram-gallery-tour', { title: 'Rameswaram: Gallery tour', type: 'path', parent: RM, media: 'rm-temple-saral', path: RMTOUR.map((_, i) => 'rm-t' + String(i + 1).padStart(2, '0')),
  desc: `Thirteen images in order, with commentary at each stop.`,
  meta: { 'dcterms:temporal': '1809 - 2024', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<p>The tour moves through 13 images in order.</p><x-widget type="gallery-grid" items="${RMTOUR.map((x) => x[0]).join(',')}"></x-widget>` });
RMTOUR.forEach(([m, t, c], i) => page('rm-t' + String(i + 1).padStart(2, '0'), { title: `${i + 1}. ${t}`, parent: 'rameswaram-gallery-tour', layout: 'media', media: m,
  desc: c, meta: { 'dcterms:temporal': window.MEDIA[m].temporal || '2020', 'dcterms:coverage': (window.MEDIA[m].coverage || COAST.rm).replace(/\s/g, ''), 'dcterms:spatial': window.MEDIA[m].spatial || 'Rameswaram' }, body: `<p>${c}</p>` }));

page('rameswaram-visual-glossary', { title: 'Rameswaram: Visual glossary', parent: RM, media: 'rm-floating-stone', desc: `Key terms for Rameswaram, each a tag with its images gathered under the definition.`,
  meta: { 'dcterms:temporal': '600 - 2020', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<x-widget type="glossary" terms="tirtha,wells,tank,linga,shiva,corridor,gopuram,setupati,donor,ramayana,pilgrimage,cyclone,coastal,travellers-views"></x-widget>` });

/* ============================================================================
   SRIKURMAM
   ============================================================================ */
const skSrc = {
  naidu: `G. Sudhakar Naidu, <em>The Temple Inscriptions of Srikakulam District: A Cultural Study</em> (Tirupati: Tirumala Tirupati Devasthanams, 1990)`,
  hultzsch: `E. Hultzsch, "Four Pillar Inscriptions of Eastern Chalukya Chiefs at Srikurmam," <em>Epigraphia Indica</em> 5 (1898-99): 31-36`,
  sastri: `H. Krishna Sastri, "Srikurmam Inscription of Naraharitirtha; Saka-Samvat 1203," <em>Epigraphia Indica</em> 6 (1900-1901): 260-68`,
  dc: `K. M. P. Patnaik, "Inscriptions of Gajapati Kapilendra Deva in Odia Found at Srikurmam Temple," <em>Deccan Chronicle</em>, September 12, 2025`,
  aiis: `American Institute of Indian Studies, "Srikurmanatha Temple, Srikurmam," Photo Archive, Digital South Asia Library, University of Chicago`,
  donaldson: `Thomas E. Donaldson, <em>Hindu Temple Art of Orissa</em>, 3 vols. (Leiden: Brill, 1985-87)`,
  ramesan: `N. Ramesan, ed., <em>Temple Inscriptions of Andhra Pradesh</em>, vol. 1, <em>Srikakulam District</em> (Hyderabad: Government of Andhra Pradesh, 1980)`,
  behera: `Karuna Sagar Behera, <em>Konark: The Black Pagoda</em> (New Delhi: Publications Division, 2005)`,
  hindu14: `"Stamps on Arasavilli, Srikurmam Temples Released," <em>The Hindu</em>, April 12, 2013`,
  kumari: `M. Krishna Kumari, <em>Social and Cultural Life in Medieval Andhra</em> (New Delhi: Discovery, 1990), 48`,
  mukherjee: `Prabhat Mukherjee, <em>The History of Medieval Vaishnavism in Orissa</em> (Calcutta: R. Chatterjee, 1940), 28, summarizing the <em>Prapannamrita</em>, canto 115`,
  sundaram: `K. Sundaram, <em>The Simhachalam Temple</em> (Waltair: Simhachalam Devasthanam, 1969)`,
  pathy: `Dinanath Pathy, <em>Essence of Orissan Paintings</em> (New Delhi: Harman, 2001), 34`,
  tripati: `Sila Tripati, "Early Maritime Activities of Orissa on the East Coast of India: Linkages in Trade and Cultural Developments," <em>Man and Environment</em> 27, no. 1 (2002): 117-26`,
  mannikka: `Eleanor Mannikka, <em>Angkor Wat: Time, Space, and Kingship</em> (Honolulu: University of Hawai'i Press, 1996)`,
  toi15: `Sulogna Mehta, "All Is Not Well with the Star Tortoises of Sri Kurmam Temple," <em>Times of India</em>, September 29, 2015`,
  gnsub: `G. N. Subrahmanyam, photographs and description of the Kurmanatha Swamy Temple, 2021, Wikimedia Commons, CC0`,
  rahman: `Rahmanuddin, photographs of the Srikurmanatha Swamy Temple, 2017, Wikimedia Commons, CC BY-SA 4.0`,
  kulke78: `Hermann Kulke, "Early Royal Patronage of the Jagannatha Cult," in <em>The Cult of Jagannath and the Regional Tradition of Orissa</em>, ed. Anncharlott Eschmann, Hermann Kulke and Gaya Charan Tripathi (New Delhi: Manohar, 1978), 139-55`,
  kulke81: `Hermann Kulke, "King Anangabhima III, the Veritable Founder of the Gajapati Kingship and of the Jagannatha Trinity at Puri," <em>Journal of the Royal Asiatic Society</em> 113, no. 1 (1981): 26-39`,
  rang: `V. Rangacharya, <em>A Topographical List of the Inscriptions of the Madras Presidency</em>, vol. 1 (Madras: Government Press, 1919), 685-95`,
  ei33: `"Puri Inscription of Chodaganga," <em>Epigraphia Indica</em> 33, ed. D. C. Sircar, no. 35, 183`,
  thur: `Edgar Thurston, <em>Castes and Tribes of Southern India</em>, 7 vols. (Madras: Government Press, 1909), 2:129, 4:177, 6:259`,
  igi: `<em>Imperial Gazetteer of India</em>, new ed., vol. 23 (Oxford: Clarendon Press, 1908), 98`,
  madhyamam: `"15th-Century Stone Inscriptions of Suryavanshi Gajapati Empire Found," <em>Madhyamam</em>, September 15, 2025`,
  metchurn: `"The Churning of the Ocean of Milk," Mandi, Punjab Hills, c. 1780-90, Metropolitan Museum of Art, New York, 1977.443.2`,
  acm: `Ramanuja, bronze, Vijayanagara period, 15th century, Asian Civilisations Museum, Singapore, 1994-00519`,
};
page(SK, { title: 'Sri Kurmanatha Swamy Temple, Srikurmam', header: 'sk-vimana-side', layout: 'image-header',
  desc: `A temple honoring Vishnu as Kurma, the tortoise who held up the mountain at the churning of the ocean.`,
  path: ['srikurmam-history', 'srikurmam-geography-and-water', 'srikurmam-gallery-tour', 'srikurmam-temple-design', 'srikurmam-visual-glossary'],
  tags: ['kurma', 'churning-of-the-ocean', 'vishnu', 'coastal', 'bay-of-bengal', 'eastern-ganga'],
  meta: { 'dcterms:temporal': '1077 - 1300', 'dcterms:date': 'Flourishing by the late 11th c.; inscriptions 11th-19th c.', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam, Srikakulam district, Andhra Pradesh (historical Kalinga)' },
  body: `${lede(`From our research, the tortoise at Srikurmam was likely not the temple's first god. Ramanuja's followers remembered finding the image worshipped as a Shaiva deity before the teacher declared it Kurma, and the temple's inscriptions still call it Kurmeshvara, a name in the form usually given to Shiva. Under the Eastern Ganga king Anantavarman Chodaganga, in the late 11th and 12th centuries, the shrine became a temple to Vishnu's tortoise avatar.`)}
<p>Kurma also anchors the churning relief at Angkor Wat, carved around 1113-50 and what we show in class on Nov. 17. It's important to note, however, that the two sites are not clones of each other and merely share a Puranic story, with Angkor as a royal narrative relief and Srikurmam as a regional dynasty's renaming of a local stone god.</p>

<x-widget type="map" nodes="srikurmam-geography-and-water*" cap="Places tied to Srikurmam by the coast, its kings and its myth."></x-widget>
<h3>Explore</h3><x-widget type="cards" items="srikurmam-history,srikurmam-geography-and-water,srikurmam-gallery-tour,srikurmam-temple-design,srikurmam-visual-glossary"></x-widget>
<h3>Where to next?</h3>
<x-sail items="jagannatha-temple-puri|Sail north to Puri;konark-sun-temple|Sail north to Konark;shore-temple-mamallapuram|Sail south to Mamallapuram;${RM}|Sail south to Rameswaram;mt-trincomalee|Sail south to Trincomalee;prambanan-temple-java|Sail east to Java, then trek inland to Prambanan;monsoon-tigers|Back to the map|back"></x-sail>
${src(skSrc.mukherjee, skSrc.kumari, skSrc.hultzsch, skSrc.sastri, skSrc.kulke78, skSrc.sundaram, skSrc.naidu, skSrc.dc, skSrc.mannikka, rmSrc.bes)}` });

page('srikurmam-history', { title: 'Srikurmam: History', type: 'path', parent: SK, media: 'sk-court',
  desc: `A timeline of the Srikurmam temple.`,
  path: ['sk-h-chodaganga', 'sk-h-ramanuja', 'sk-h-angkor', 'sk-h-chalukya', 'sk-h-1281', 'sk-h-1349', 'sk-h-1353', 'sk-h-1463', 'sk-h-1604', 'sk-h-1990', 'sk-h-hudhud', 'sk-h-2017', 'sk-h-2025'],
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>Much of Srikurmam's history is carved into its pillars, meaning that most of the dates on this timeline come from the stone itself.</p>
<x-widget type="audio-inline" s="chant-srikurmam" cap="Tyagaraja's Telugu kriti to Rama, another of Vishnu's avatars."></x-widget>
<x-widget type="timeline" nodes="srikurmam-history*" cap="Srikurmam, 1077-2025."></x-widget>${src(skSrc.naidu, skSrc.rang, skSrc.sastri, skSrc.dc, skSrc.hultzsch, skSrc.mukherjee)}` });
page('sk-h-chodaganga', { title: '1077-1150: Anantavarman Chodaganga', parent: 'srikurmam-history', media: 'sk-vimana-cc0', tags: ['eastern-ganga', 'vishnu'],
  desc: `The Eastern Ganga king rules the Kalinga coast and repairs the Kurma temple.`,
  meta: { 'dcterms:temporal': '1077 - 1150', 'dcterms:date': 'r. c. 1077-1150 (other sources: 1078-1147)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-vimana-cc0" size="small" align="right" cap="desc"></x-media><p>Anantavarman Chodaganga was an Eastern Ganga king who ruled from about 1077 to 1150, with his kingdom running from the Ganges delta to the Godavari. According to Mukherjee, he "repaired the Kurma temple at Srikurmam." The oldest dated record among the inscriptions copied at the temple in 1896 is a gift of a lamp in 1113, dated by the 38th year of his reign.</p><div class="clear"></div>${conn(XL('1077-1150-the-imperial-eastern-gangas-and-puri', 'Konark: the imperial Eastern Gangas'), LK('jagannatha-temple-puri', 'Puri'))}${src(skSrc.mukherjee, skSrc.rang, skSrc.naidu, skSrc.behera, skSrc.kulke81)}` });
page('sk-h-ramanuja', { title: 'c. 1100s: Ramanuja renames the god (tradition)', parent: 'srikurmam-history', media: 'sk-ramanuja-acm', tags: ['vishnu', 'shiva'],
  desc: `Ramanuja's followers recount how he found the god worshipped as Shaiva and declared it Kurma.`,
  meta: { 'dcterms:temporal': '1100 - 1137', 'dcterms:date': 'Tradition; Ramanuja\'s traditional dates end in 1137', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-ramanuja-acm" size="small" align="right" cap="desc"></x-media><p>The Prapannamrita, a hagiography of Ramanuja, describes how he arrived at Srikurmam. In a summary penned by Prabhat Mukherjee, the presiding god was then worshipped "according to Smarta principles," as a Shaiva deity. Ramanuja refused to worship it and fasted until Kurma-Narayana appeared to him in a dream, after which he "cleared away the popular mistake." M. Krishna Kumari has written that Ramanuja's followers were the ones who were chiefly involved with establishing Vaishnava worship at the temple with Chodaganga's support.</p><p>His followers appear in the inscriptions by 1331, when a garden was given "by a follower of Rāmānuja." The other side of the story survives only as tradition. In 1909 the ethnographer Edgar Thurston recorded that the Kurumo caste took their name from Srikurmam, "where they officiated as priests in the Siva temple, and whence they were driven northward."</p><div class="clear"></div>${unc(`This account comes from Ramanuja's followers, not from an inscription.`)}${conn(LK('sk-h-chalukya', 'Kurmeshvara in the inscriptions'), LK('pu-h-sabara', 'Puri: a forest god made royal'))}${src(skSrc.mukherjee, skSrc.kumari, skSrc.sundaram, skSrc.rang, skSrc.thur, skSrc.acm)}` });
page('sk-h-angkor', { title: 'c. 1113-1150: The churning at Angkor Wat', parent: 'srikurmam-history', media: 'angkor', tags: ['churning-of-the-ocean', 'kurma'],
  desc: `Across the Bay of Bengal, Angkor Wat's east gallery receives the churning of the ocean, with Kurma at its base.`,
  meta: { 'dcterms:temporal': '1113 - 1150', 'dcterms:date': 'c. 1113-1150', 'dcterms:coverage': '13.4125,103.867', 'dcterms:spatial': 'Angkor Wat, Cambodia' },
  body: `<x-embed src="widgets/churn.html" h="380" cap="Drag to churn until the tortoise appears."></x-embed><p>We introduce this for the sake of comparison. Angkor's relief dates to roughly the same period as Srikurmam's Eastern Ganga phase. At Angkor the tortoise supports a king's carved epic. Meanwhile, at Srikurmam, the name Kurma was given to a local stone god.</p>${conn(LK('sk-d-kurma', 'The Kurma image'))}${src(skSrc.mannikka, 'Michael Gunther, "Vishnu Churning the Sea of Milk, Angkor Wat," photograph, Wikimedia Commons, CC BY-SA 4.0')}` });
page('sk-h-chalukya', { title: '1273-1318: Gifts to Kurmeshvara', parent: 'srikurmam-history', media: 'sk-pillar-b', tags: ['inscription', 'eastern-ganga'],
  desc: `Local chiefs under the Ganga kings give cows, ewes and gold to "the lord of Srikurma."`,
  meta: { 'dcterms:temporal': '1273 - 1318', 'dcterms:date': 'Saka 1195, 1199, 1231, 1240 (1273-1318 CE)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-pillar-b" size="medium" cap="desc"></x-media><p>Between 1273 and 1318, four gifts were recorded on the temple's pillars in inscriptions that E. Hultzsch later published. Per the inscriptions, which have since been transcribed, chiefs claiming descent from the Eastern Chalukya kings gave 25 cows and 52 ewes for lamp oil, 40 half-pagodas for offerings and a gold necklace "to the lord of Srikurma." Hultzsch, in his analysis, calls the building "the Vishnu temple of Kurmeshvara," a Vaishnava temple with a Shaiva-style name.</p>${conn(LK('sk-h-ramanuja', 'The renaming tradition'), LK('sk-d-inscriptions', 'Inscribed pillars'))}${src(skSrc.hultzsch)}` });
page('sk-h-1281', { title: "1281: Naraharitirtha's inscription", parent: 'srikurmam-history', media: 'sk-pillar-telugu', tags: ['inscription', 'vishnu'],
  desc: `A Madhva teacher who appears to have governed Kalinga records defending Srikurmam and building a shrine.`,
  meta: { 'dcterms:temporal': '1281', 'dcterms:date': 'Saka 1203 (1281 CE)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-pillar-telugu" size="medium" cap="desc"></x-media><p>H. Krishna Sastri published this inscription in Epigraphia Indica. Naraharitirtha was one of Madhva's disciples. Most notably, his Vaishnava school differed from Ramanuja's, and he appears to have governed Kalinga for the Gangas. The inscription suggests that he defended Srikurmam against the Sabaras, the forest peoples of the inland hills, and built a shrine to Yogananda-Narasimha in front of the temple.</p>${conn(LK('sk-d-inscriptions', 'Inscribed pillars'), LK('pu-h-sabara', 'Puri: the Sabara legend'))}${src(skSrc.sastri, skSrc.naidu)}` });
page('sk-h-1349', { title: '1349: A queen appoints dancers', parent: 'srikurmam-history', media: 'sk-pillar-dancer', tags: ['inscription', 'eastern-ganga'],
  desc: `A Ganga queen and another donor appoint a dancing master and two dancing girls for the god.`,
  meta: { 'dcterms:temporal': '1345 - 1379', 'dcterms:date': 'Saka 1271 (1349 CE); related records of 1345 and 1379', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-pillar-dancer" size="small" align="right" cap="desc"></x-media><p>The pillars also record what the temple needed day to day, helping us get an insider look at practices during that day and age. In 1349, during the time that the Ganga king Narasimha was presiding, his queen Gangadevi and Sitadevi appointed "one dancing-master and two dancing girls," according to V. Rangacharya's 1919 list of the inscriptions. A few years earlier, the queen Gangamahadevi had provided for the blowing of a conch, and a record of 1379 provides a dancing girl to hold the fly-whisk. Merchants gave lamps as well, from 1232 onward. This kind of service also held irrespective of the dynasty in control. In 1909, for instance, Edgar Thurston, quoting an earlier writer, noted that the dancers attached to the shrine were known as Kurmapus.</p><div class="clear"></div>${conn(LK('sk-h-chalukya', 'Gifts to Kurmeshvara'), LK('sk-d-inscriptions', 'Inscribed pillars'))}${src(skSrc.rang, skSrc.thur)}` });
page('sk-h-1353', { title: 'c. 1353: Lamp-bearing images of a king and queen', parent: 'srikurmam-history', media: 'sk-pillar-text', tags: ['inscription', 'eastern-ganga', 'donor'],
  desc: `A Ganga king dedicates images of his father and his father's queen, shown holding lamps for the god.`,
  meta: { 'dcterms:temporal': '1332 - 1353', 'dcterms:date': 'Saka 1275 (1353 CE) per Epigraphia Indica; Saka 1254 (1332) per Rangacharya', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-pillar-text" size="medium" cap="desc"></x-media><p>An inscription of 1353, around the time that Ganga king Bhanu III was leading, records the dedication of chhayas / images of the king's father, Narasimha III, and Narasimha's wife Gangambika. According to Epigraphia Indica, the two figures "were represented as holding lamps for offering light to the god." These images place a royal family inside the temple as worshippers who are so committed they will never leave, much like the standing Setupati kings at Rameswaram and Narasimha I with his guru at Konark.</p>${unc(`Editors disagree on the date. Epigraphia Indica reads Saka 1275 (1353 CE); Rangacharya's 1919 list prints Saka 1254 (1332).`)}${conn(LK('rm-d-donors', 'Rameswaram: standing donor portraits'), XL('c-1240-1260-king-narasimha-i-with-his-guru-1', 'Konark: Narasimha I with his guru'))}${src(skSrc.ei33, skSrc.rang)}` });
page('sk-h-1463', { title: "1463: Kapilendra's Odia inscriptions", parent: 'srikurmam-history', media: 'sk-tank-mandapa', tags: ['inscription', 'tank'],
  desc: `Odia inscriptions of the Gajapati king Kapilendra are cut into pillars of the pavilion beside the tank.`,
  meta: { 'dcterms:temporal': '1463', 'dcterms:date': '34th regnal year of Kapilendra (1463 CE)', 'dcterms:coverage': '18.2695,84.0075', 'dcterms:spatial': 'Pavilion by the Shveta Pushkarini (approx.)' },
  body: `<x-media s="sk-tank-mandapa" size="medium" cap="desc"></x-media><p>One of the two records is dated to Kapilendra's 34th regnal year, 1463. The fact that the text is in Odia from an Odia king, but all in a predominantly Telugu temple, is a reflection of cultural and political borders at the time.</p><p>Other Gajapati records in Rangacharya's list add a dolamantapa, a pavilion for the swing festival, in 1452, and Kapilendra's gift of a brass image holding a lamp in 1460. The swing festival in particular lasted for quite some time. In 1908 the Imperial Gazetteer called the Dolotsavam the temple's most important festival, held each March, with "about 20,000 pilgrims" present. The unusual ties to Odia culture were also a staple over time, including Thurston writing in 1909 that among the Rona, a necklace was first tied on "by Oriya Brāhmans from Orissa, or Vaishnava Brāhmans from Srikūrmam."</p>${conn(LK('sk-d-tank', 'Shveta Pushkarini'), LK('jagannatha-temple-puri', 'Puri (Odisha)'))}${src(skSrc.dc, skSrc.rang, skSrc.igi, skSrc.thur)}` });
page('sk-h-1604', { title: '1604-05: A record under Golconda', parent: 'srikurmam-history', media: 'sk-pillar-animal', tags: ['inscription'],
  desc: `An inscription dated under the Qutb Shahi sultan of Golconda records a gift of the village of Kurmum.`,
  meta: { 'dcterms:temporal': '1604 - 1605', 'dcterms:date': 'Saka 1526, Krodhin (1604-05 CE)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-pillar-animal" size="medium" cap="desc"></x-media><p>By the early 17th century, the coast had passed to the Qutb Shahi sultans of Golconda, a change that is reflected in the temple's stones. An inscription of 1604-05 is dated under "Muhammad Quli Padshah (of Golkonda)" and records the gift of the village of Kurmum by a feudatory named Asvaraya. A record of 1763 replaces an image of Lakshmana "taken away by the Mahrattas." Ganga kings, Gajapatis, a sultan of Golconda and the Marathas all appear on the same pillars.</p>${conn(LK('sk-h-1463', "1463: Kapilendra's Odia inscriptions"), LK('sk-d-inscriptions', 'Inscribed pillars'))}${src(skSrc.rang)}` });
page('sk-h-1990', { title: '1990: Naidu counts 208 inscriptions', parent: 'srikurmam-history', media: 'sk-cc0-54', tags: ['inscription'],
  desc: `G. Sudhakar Naidu publishes the inscriptions of Srikakulam district, 208 of them at Srikurmam.`,
  meta: { 'dcterms:temporal': '1990', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-embed src="widgets/inscriptions.html" h="380" cap="208 + 2. Drag the year slider."></x-embed><p>The count has grown each time a scholar has attempted to survey the temple. Robert Sewell's list of 1882 found 16 inscriptions at Srikurmam. The epigraphists who copied the temple in 1896 recorded 115, the number that was taken by Rangacharya. G. Sudhakar Naidu's 1990 study of the temple inscriptions of Srikakulam district brought the count up to 208, and the two Odia records identified in 2025 bring the known total to at least 210. Indeed, the growing count is a reflection of how contemporary the study of this temple is, one of the reasons why we focus on it as part of our project.</p>${src(skSrc.naidu, skSrc.rang, skSrc.ramesan, skSrc.dc)}` });
page('sk-h-hudhud', { title: 'October 2014: Cyclone Hudhud', parent: 'srikurmam-history', media: 'sk-hudhud-nasa', tags: ['cyclone', 'kurma', 'bay-of-bengal'],
  desc: `Cyclone Hudhud damages the temple's star-tortoise enclosure.`,
  meta: { 'dcterms:temporal': '2014', 'dcterms:date': 'October 2014', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-hudhud-nasa" size="medium" cap="desc"></x-media><p>In October 2014, Cyclone Hudhud struck the north Andhra coast. A Times of India report the following year found that the storm had damaged the enclosure where the temple keeps its star tortoises. That said, the temple itself was not reported to have been damaged.</p>${conn(LK('rm-h-1964', 'Rameswaram: the 1964 cyclone'), LK('tour-monsoon', 'Tour: The monsoon and the storm'))}${src(skSrc.toi15)}` });
page('sk-h-2017', { title: 'By 2017: A garden of avatars', parent: 'srikurmam-history', media: 'sk-varaha', tags: ['vishnu', 'kurma'],
  desc: `Modern statues of Vishnu's ten avatars, Kurma among them, stand in the temple grounds.`,
  meta: { 'dcterms:temporal': '2017', 'dcterms:date': 'Photographed February 2017; installation date unknown', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Temple garden, Srikurmam' },
  body: `<x-widget type="carousel" items="sk-varaha,sk-matsya,sk-kurma-statue" cap="Varaha, Matsya and Kurma in the garden series (Rahmanuddin, 2017)."></x-widget><p>Photographs from 2017 show a garden series of the ten avatars, each on a plinth with a numbered Telugu label. Kurma is second. The series places the temple's god within Vishnu's full cycle of avatars.</p>${src(skSrc.rahman)}` });
page('sk-h-2025', { title: '2025: The first Odia records', parent: 'srikurmam-history', media: 'sk-corridor-pillar', tags: ['inscription'],
  desc: `Epigraphist Bishnu Mohan Adhikari identifies the two Kapilendra inscriptions.`,
  meta: { 'dcterms:temporal': '2025', 'dcterms:date': 'September 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-corridor-pillar" size="medium" cap="desc"></x-media><p>The Deccan Chronicle reported the two records as the first Odia inscriptions found at the temple. According to Madhyamam, one of them concerns an offering of sandalwood paste to Kurmanatha, the same paste that covers the sanctum stone today.</p>${conn(LK('sk-d-kurma', 'The Kurma image'))}${src(skSrc.dc, skSrc.madhyamam)}` });

page('srikurmam-geography-and-water', { title: 'Srikurmam: Geography and water', type: 'path', parent: SK, media: 'sk-swetha-sign',
  desc: `The temple's place on the Kalinga coast, between rivers and the Bay of Bengal.`,
  path: ['sk-g-temple', 'sk-d-tank', 'sk-g-srikakulam', 'sk-g-kalingapatnam', 'sk-g-mukhalingam', 'sk-g-puri', 'sk-g-konark', 'sk-g-angkor'],
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikakulam coast, Andhra Pradesh' },
  body: `<p>Srikurmam is located near the coast of Srikakulam district, at the southern edge of historical Kalinga. The Nagavali and Vamsadhara rivers reach the Bay of Bengal nearby, and the old port of Kalingapatnam sits at the Vamsadhara's mouth. Inland, Mukhalingam is often identified with the early Eastern Ganga capital. Puri and Konark, both Eastern Ganga temples, lie up the coast.</p><x-widget type="map" nodes="srikurmam-geography-and-water*" cap="Points tied to Srikurmam by coast, rivers and kings. Positions marked approx. are approximate."></x-widget>${src(skSrc.naidu, skSrc.behera, skSrc.donaldson, skSrc.aiis, skSrc.dc, skSrc.tripati)}` });
page('sk-g-temple', { title: 'The temple', parent: 'srikurmam-geography-and-water', media: 'sk-entrance', tags: ['pilgrimage'], desc: `The Sri Kurmanatha Swamy Temple.`, meta: { 'dcterms:temporal': '1077 - 1300', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' }, body: `<x-media s="sk-entrance" size="medium" cap="desc"></x-media><p>The enclosure is itself recorded in the stone. A lamp gift of 1283 notes that the donor's husband, a priest in the time of King Anangabhima, "had built an enclosure of black stone for the temple." In 1908 the Imperial Gazetteer of India wrote that "the gateways and pillars of the granite verandas round the temple are of great architectural beauty."</p>${src(skSrc.rang, skSrc.igi, skSrc.aiis, skSrc.hultzsch)}` });
page('sk-g-srikakulam', { title: 'Srikakulam and the Nagavali', parent: 'srikurmam-geography-and-water', media: 'sk-vimana-c', tags: ['coastal'], desc: `The district town on the Nagavali river, recorded in older sources as Chicacole.`, meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': '18.2960,83.8960', 'dcterms:spatial': 'Srikakulam (approx.)' }, body: `<x-media s="sk-vimana-c" size="medium" cap="title"></x-media><p>Hultzsch and Krishna Sastri both locate Srikurmam "near Chicacole," which is how Srikakulam was referenced in the colonial era.</p>${src(skSrc.hultzsch, skSrc.naidu)}` });
page('sk-g-kalingapatnam', { title: 'Kalingapatnam', parent: 'srikurmam-geography-and-water', media: 'sk-kalingapatnam', tags: ['coastal', 'bay-of-bengal'], desc: `An old port at the mouth of the Vamsadhara, facing the Bay of Bengal.`, meta: { 'dcterms:temporal': '100 - 1800', 'dcterms:coverage': '18.3330,84.1170', 'dcterms:spatial': 'Kalingapatnam (approx.)' }, body: `<x-media s="sk-kalingapatnam" size="medium" cap="desc"></x-media><p>The Kalinga coast faces Southeast Asia across the Bay of Bengal. Sila Tripati focuses on the archaeology of its early ports. At Kalingapatnam, the brick remains of a Buddhist stupa, now protected by the Archaeological Survey of India, survive from the port's earlier life.</p>${src(skSrc.tripati)}` });
page('sk-g-mukhalingam', { title: 'Mukhalingam', parent: 'srikurmam-geography-and-water', media: 'sk-outer-wall', tags: ['eastern-ganga'], desc: `Often identified with Kalinganagara, the early Eastern Ganga capital.`, meta: { 'dcterms:temporal': '700 - 1100', 'dcterms:coverage': '18.5860,83.9620', 'dcterms:spatial': 'Mukhalingam (approx.)' }, body: `<x-media s="sk-outer-wall" size="medium" cap="title"></x-media><p>The early Eastern Gangas built Shiva temples at Mukhalingam, the Shaiva setting in which Srikurmam's earlier worship would have fit.</p>${src(skSrc.donaldson)}` });
page('sk-g-puri', { title: 'Puri (up the coast)', parent: 'srikurmam-geography-and-water', media: 'sk-g-puri-right', tags: ['eastern-ganga', 'coastal'], desc: `Jagannatha's temple, begun by the same Eastern Ganga king.`, meta: { 'dcterms:temporal': '1135 - 1230', 'dcterms:coverage': '19.8047,85.8183', 'dcterms:spatial': 'Puri, Odisha' }, body: `<x-media s="sk-g-puri-right" size="medium" cap="desc"></x-media><p>See ${LK('jagannatha-temple-puri', 'Jagannatha Temple, Puri')}.</p>${src(skSrc.kulke78)}` });
page('sk-g-konark', { title: 'Konark (up the coast)', parent: 'srikurmam-geography-and-water', media: 'sk-konark-temple', tags: ['eastern-ganga', 'coastal'], desc: `The Eastern Ganga Sun Temple, which we talk about in the Konark section of our project.`, meta: { 'dcterms:temporal': '1238 - 1264', 'dcterms:coverage': '19.887444,86.094596', 'dcterms:spatial': 'Konark, Odisha' }, body: `<x-media s="sk-konark-temple" size="small" align="right" cap="desc"></x-media><p>${XL('konark-sun-temple')}.</p><div class="clear"></div>${src(skSrc.behera)}` });
page('sk-g-angkor', { title: 'Angkor Wat (across the Bay)', parent: 'srikurmam-geography-and-water', media: 'angkor-kurma', tags: ['churning-of-the-ocean', 'kurma'], desc: `The churning relief with Kurma, as we saw during the Nov. 17 lecture in class.`, meta: { 'dcterms:temporal': '1113 - 1150', 'dcterms:coverage': '13.4125,103.867', 'dcterms:spatial': 'Angkor Wat, Cambodia' }, body: `<x-media s="angkor-kurma" size="medium" cap="title"></x-media>${conn(LK('sk-h-angkor', 'History: the churning at Angkor'))}${src(skSrc.mannikka)}` });

page('srikurmam-temple-design', { title: 'Srikurmam: Temple design', type: 'path', parent: SK, media: 'sk-vimana-court',
  desc: `Six features of the Srikurmam temple and what each connects to.`,
  path: ['sk-d-kurma', 'sk-d-flagposts', 'sk-d-inscriptions', 'sk-d-paintings', 'sk-d-tortoises', 'sk-d-tank'],
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>Six features of the temple, each recording a layer of its Vaishnava identity.</p><ol><li>${LK('sk-d-kurma', 'The Kurma image')}</li><li>${LK('sk-d-flagposts', 'Two flag posts and a west-facing god')}</li><li>${LK('sk-d-inscriptions', 'Inscribed pillars')}</li><li>${LK('sk-d-paintings', 'Wall paintings')}</li><li>${LK('sk-d-tortoises', 'Pillared walkway and living tortoises')}</li><li>${LK('sk-d-tank', 'Shveta Pushkarini')}</li></ol>${src(skSrc.naidu, skSrc.aiis, skSrc.gnsub)}` });
page('sk-d-kurma', { title: 'The Kurma image', parent: 'srikurmam-temple-design', media: 'sk-churning-met', tags: ['kurma', 'vishnu', 'churning-of-the-ocean'],
  desc: `Vishnu as the tortoise who supported the mountain at the churning of the ocean, still in worship in the sanctum.`,
  meta: { Repository: 'In place at the Sri Kurmanatha Swamy Temple (in worship)', 'Acc. No.': 'In situ', 'dcterms:temporal': '1077 - 1300', 'dcterms:date': 'Undated (in worship); temple flourishing by late 11th c.', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Sanctum, Srikurmam', Material: 'Black stone (reported)' },
  body: `<x-media s="sk-churning-met" size="medium" cap="desc"></x-media><p>At Srikurmam, the tortoise is seen as the god in the sanctum. Since the image is in worship, we found it challenging to obtain a picture of it, and locals in the area refused our requests for a picture. But news reports describe it as a black stone in three parts, a head facing west, a body and a tail, about two and a half feet long and covered in sandalwood paste.</p>
<p>That description suggests a sacred stone that was later read as a tortoise as opposed to a carved figure of Vishnu from day one. Naming the stone Kurma brought it into the Vaishnava fold without necessarily replacing it, and of course, the tortoise fit the purpose: it's tied to water, and in the Puranas it is Vishnu.</p>
${conn(LK('sk-h-ramanuja', 'The renaming tradition'), LK('sk-h-angkor', 'Angkor Wat'), LK('sk-d-tortoises', 'Living tortoises'))}
<p class="srcs"><small>Sources: ${skSrc.mukherjee}; ${skSrc.hultzsch}; ${skSrc.kumari}; ${skSrc.naidu}; ${skSrc.aiis}; ${skSrc.mannikka}; ${skSrc.kulke78}; ${skSrc.rahman}; ${skSrc.metchurn}.</small></p>` });
page('sk-d-flagposts', { title: 'Two flag posts and a west-facing god', parent: 'srikurmam-temple-design', media: 'sk-dhvaja-court', tags: ['flag-post', 'vishnu'],
  desc: `Temple tradition holds that the image faces west and that a second flag post was raised to match.`,
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-embed src="widgets/sun.html" h="300" cap="Drag the sun to the west. Schematic."></x-embed><x-media s="sk-dhvaja-court" size="medium" cap="desc"></x-media><p>Most South Indian temples face east, toward the sunrise. However, Srikurmam is different because its image is said to face west, and the temple has a second flag post on its west side. This, again, fits the theory that the deity was identified after the building already stood, since in this case the god is misaligned with his own building.</p>${conn(XL('shore-temple-mamallapuram', 'Shore Temple: a tower facing the sea'))}${src(skSrc.aiis, skSrc.gnsub)}` });
page('sk-d-inscriptions', { title: 'Inscribed pillars', parent: 'srikurmam-temple-design', media: 'sk-inscribed-pillar', tags: ['inscription', 'eastern-ganga'],
  desc: `The pillars record the temple's history in Telugu, Sanskrit and, since 2025, Odia.`,
  meta: { 'dcterms:temporal': '1077 - 1463', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-inscribed-pillar" size="full" cap="desc"></x-media><p>In 1898 Hultzsch noted that the pillars are a hard black stone that has "withstood the influence of the climate." Indeed, to this day and to the naked eye, the inscriptions remain quite legible despite the intensity of the monsoon season in the area.</p><x-widget type="carousel" items="sk-cc0-18,sk-pillar-reliefs" cap="Carved pillars across the temple."></x-widget>${conn(LK('sk-h-chalukya', '1273-1318'), LK('sk-h-1281', '1281'), LK('sk-h-1463', '1463'), XL('konark-sun-temple', 'Konark copper plates'))}${src(skSrc.hultzsch, skSrc.naidu, skSrc.sastri, skSrc.dc, skSrc.ramesan)}` });
page('sk-d-paintings', { title: 'Wall paintings', parent: 'srikurmam-temple-design', media: 'mural', tags: ['vishnu'],
  desc: `Paintings of Hindu stories cover parts of the corridors, including Krishna on the serpent Kaliya.`,
  meta: { 'dcterms:temporal': '1600 - 1900', 'dcterms:date': 'Undated; style attributions differ', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Corridors, Srikurmam' },
  body: `<x-widget type="carousel" items="mural,sk-chakra-shankha" cap="Krishna on Kaliya, and Vishnu's discus and conch."></x-widget><p>Kaliya was a serpent who poisoned the Yamuna until Krishna danced on his hoods, so the wall paintings also return to water. They add another Vaishnava layer to the temple's surfaces.</p>${unc(`The murals are undated, and writers disagree on their style.`)}${conn(XL('serpents-sea-monsters-and-the-nine-planets', 'Konark: serpents and water spirits'))}${src(skSrc.pathy, skSrc.hindu14, skSrc.gnsub)}` });
page('sk-d-tortoises', { title: 'Pillared walkway and living tortoises', parent: 'srikurmam-temple-design', media: 'sk-tortoises', tags: ['kurma', 'corridor'],
  desc: `A carved pillared walkway around the shrine, and an enclosure of live tortoises.`,
  meta: { 'dcterms:temporal': '2021', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-widget type="carousel" items="sk-cc0-42,sk-corridor-a,sk-pillar-a,sk-tortoises" cap="The walkway and its pillars, and the tortoise enclosure."></x-widget><p>The temple keeps live star tortoises in its grounds. The animal is cared for in the god's house, which suggests the tortoise carried meaning here beyond its role in Sanskrit texts.</p>${conn(LK('rm-d-corridors', 'Rameswaram corridors'), LK('sk-h-hudhud', 'Cyclone Hudhud'))}${src(skSrc.gnsub, skSrc.toi15)}` });
page('sk-d-tank', { title: 'Shveta Pushkarini (temple tank)', parent: 'srikurmam-temple-design', media: 'tank', tags: ['tank', 'tirtha', 'inscription', 'kurma'],
  desc: `The tank Vishnu is said to have cut with his discus.`,
  meta: { Repository: 'In place at the Sri Kurmanatha Swamy Temple', 'Acc. No.': 'In situ', 'dcterms:temporal': '1463', 'dcterms:date': 'Tank undated; pavilion inscriptions 1463', 'dcterms:coverage': '18.2695,84.0075', 'dcterms:spatial': 'Shveta Pushkarini, Srikurmam (approx.)', Material: 'Stone-lined tank' },
  body: `<x-embed src="widgets/discus.html" h="360" cap="The legend, in two parts."></x-embed>
<p>The tank at the Modhera sun temple, which we saw in the Oct. 8 lecture, offers a comparison. Srikurmam's tank carries its own Kurma legend. In particular, the legend goes that Vishnu cuts the lake with his discus to cure King Shveta, then appears to him as Kurma. A later tradition, one recounted to us by two families who live near the temple today, holds that bones placed in the tank turn into tortoises.</p>
<p>The legend attaches a body of water to Vishnu, the same move that renamed the temple's god.</p>
<x-widget type="carousel" items="tank,sk-pushkarini-b,sk-pushkarini-c" cap="The tank from several banks."></x-widget>

${conn(LK('rm-d-tirthas', 'Rameswaram: the 22 wells'), XL('the-tank-and-varaha', 'Shore Temple: the tank and Varaha'), LK('pu-g-narendra', 'Puri: Narendra tank'), LK('tour-water', 'Tour: Water and tanks'))}
<p class="srcs"><small>Sources: ${skSrc.dc}; ${skSrc.naidu}; ${skSrc.aiis}; ${rmSrc.heg}; ${skSrc.sastri}.</small></p>` });

const SKTOUR = [
  ['sk-entrance', 'The gateway', `The temple gateway at the end of a market street.`],
  ['vimana', 'The tower and the flag post', `The tower over the sanctum, with a tall flag post beside it.`],
  ['sk-dhvaja-court', 'A flag post on its base', `Tradition holds that there are two flag posts on the site, one to the east and another to the west.`],
  ['sk-cc0-42', 'Around the courtyard', `A pillared walkway opens onto the paved courtyard.`],
  ['sk-pillar-b', 'Gifts to Kurmeshvara', `Pillars like this record gifts to "the lord of Srikurma," in a temple still called Kurmeshvara.`],
  ['sk-inscribed-pillar', 'History in stone', `Naidu counted 208 inscriptions, most in Telugu and Sanskrit.`],
  ['sk-cc0-18', 'A carved guardian', `A rearing beast carved on a pillar.`],
  ['mural', 'A water story on the wall', `Krishna dances on the serpent Kaliya, who had poisoned the Yamuna.`],
  ['sk-chakra-shankha', 'Discus and conch', `Vishnu's emblems. In the tank legend, the discus cuts the lake.`],
  ['tank', 'The tank Vishnu cut', `Shveta Pushkarini.`],
  ['sk-tank-mandapa', 'The pavilion of 1463', `Odia inscriptions of Kapilendra were found on pillars of a pavilion beside the tank.`],
  ['sk-tortoises', 'The god\'s animals', `Live tortoises kept in the temple grounds.`],
  ['sk-matsya', 'A garden of avatars', `A modern statue of Matsya, the fish, first in the garden series.`],
  ['angkor', 'Across the Bay', `The churning at Angkor Wat, with Kurma at its base.`],
];
page('srikurmam-gallery-tour', { title: 'Srikurmam: Gallery tour', type: 'path', parent: SK, media: 'sk-entrance', path: SKTOUR.map((_, i) => 'sk-t' + String(i + 1).padStart(2, '0')), desc: `Here are 14 images that we think are telling of this temple site, with comments for each.`,
  meta: { 'dcterms:temporal': '1113 - 2021', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>The tour moves through 14 images in order.</p><x-widget type="gallery-grid" items="${SKTOUR.map((x) => x[0]).join(',')}"></x-widget>` });
SKTOUR.forEach(([m, t, c], i) => page('sk-t' + String(i + 1).padStart(2, '0'), { title: `${i + 1}. ${t}`, parent: 'srikurmam-gallery-tour', layout: 'media', media: m, desc: c,
  meta: { 'dcterms:temporal': window.MEDIA[m].temporal || '2021', 'dcterms:coverage': (window.MEDIA[m].coverage || COAST.sk).replace(/\s/g, ''), 'dcterms:spatial': window.MEDIA[m].spatial || 'Srikurmam' }, body: `<p>${c}</p>` }));
page('srikurmam-visual-glossary', { title: 'Srikurmam: Visual glossary', parent: SK, media: 'sk-kurma-statue', desc: `Key terms for Srikurmam, each a tag with its images.`,
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-widget type="glossary" terms="kurma,churning-of-the-ocean,vishnu,shiva,vimana,flag-post,inscription,eastern-ganga,tank,tirtha,corridor,coastal,bay-of-bengal"></x-widget>` });

/* ============================== CROSS-TEMPLE TOURS ============================== */
page('tour-water', { title: 'Tour: Water and tanks', type: 'path', parent: 'monsoon-tigers', media: 'rm-lakshmana-tank', desc: `Sea baths, wells and tanks, from Rameswaram to Puri.`,
  path: ['rm-g-agni', 'rm-d-tirthas', 'the-tank-and-varaha', 'mt-tr-stop-kanniya', 'sk-d-tank', 'pu-d-snana', 'pu-g-narendra'],
  meta: { 'dcterms:temporal': '700 - 2026', 'dcterms:coverage': '12.0,81.5', 'dcterms:spatial': 'Bay of Bengal coasts' },
  body: `<p>Seven stops on how coastal temples make water into ritual. At Agni Tirtham, the bath is the sea itself. Rameswaram's 22 wells divide and order sacred water and pour it over the pilgrim. At the Shore Temple, fresh water rises a few steps from the sea, with Varaha in it. The Kanniya springs near Trincomalee are hot springs tied to Ravana. Srikurmam has a single tank with a discus legend. At Puri, the gods themselves are bathed from a well, and in summer their proxies are rowed on the Narendra tank. The question across the stops is who receives the water, god or worshipper.</p><x-widget type="map" nodes="tour-water*" cap="The tour on the map."></x-widget>` });
page('tour-ramayana', { title: 'Tour: The Ramayana crossing', type: 'path', parent: 'monsoon-tigers', media: 'rm-floating-stone', desc: `Rama's bridge from Rameswaram, Ravana at Trincomalee and the crossing carved at Prambanan.`,
  path: ['rm-g-setu', 'rm-d-linga', 'rm-h-1414', 'mt-tr-stop-valmiki', 'stories-on-the-balustrades'],
  meta: { 'dcterms:temporal': '850 - 2020', 'dcterms:coverage': '4.0,95.0', 'dcterms:spatial': 'Palk Strait to Java' },
  body: `<p>The Ramayana's sea crossing links Rameswaram, Trincomalee and Prambanan. The tour begins with Rama's bridge seen from space and Rama's linga at Rameswaram. The 1414 tradition has a Ceylon prince rebuilding Rameswaram with Trincomalee stone, a crossing in the opposite direction. It continues to Ravana at Trincomalee and to the Ramayana reliefs at Prambanan, where the ocean rises as a god. The story moved back and forth across the water, not outward from one center.</p><x-widget type="map" nodes="tour-ramayana*" cap="The crossing on the map."></x-widget>` });
page('tour-monsoon', { title: 'Tour: The monsoon and the storm', type: 'path', parent: 'monsoon-tigers', media: 'rm-dhanushkodi-pano', desc: `Floods, gales, cyclones and a tsunami on the Bay of Bengal coast.`,
  path: ['c-900-1215-sea-floods-on-the-chola-coast', 'october-1848-the-last-fragment-falls', 'rm-h-1964', 'mt-tr-stop-sea', '26-december-2004-the-tsunami', 'sk-h-hudhud'],
  meta: { 'dcterms:temporal': '900 - 2014', 'dcterms:coverage': '13.0,82.0', 'dcterms:spatial': 'Bay of Bengal' },
  body: `<p>The sea that sanctifies these temples also damages them. Sediment on the Chola coast records tsunamis between about 900 and 1215. A gale brought down what was left of Konark's main tower in 1848. The 1964 cyclone destroyed Dhanushkodi while thousands sheltered in Rameswaram's corridors. At Trincomalee, the sea held pieces of the old temple. The 2004 tsunami reached the Shore Temple, and in 2014 Cyclone Hudhud damaged Srikurmam's tortoise enclosure.</p><x-widget type="map" nodes="tour-monsoon*" cap="Storms on the map."></x-widget>` });
page('soundwalk', { title: 'Soundwalk', parent: 'monsoon-tigers', media: 'soundwalk', desc: `An annotated track that moves up the coast from Rameswaram to Srikurmam to Puri.`,
  meta: { 'dcterms:temporal': '2026', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram to Puri' },
  body: `<x-widget type="carousel" items="rm-prakaram-gitakart,sk-vimana-side,pu-temple-wall" cap="Rameswaram, Srikurmam and Puri."></x-widget><x-widget type="audio" s="soundwalk"></x-widget><p>Four minutes, one recording per temple: ${LK('media/rec-nadaswaram', 'nadaswaram and thavil')} for Rameswaram, ${LK('media/chant-srikurmam', "Tyagaraja's Telugu kriti")} for Srikurmam and ${LK('media/rec-odia', 'a sung Odia Rama poem')} for Puri.</p>` });

/* ============================== TAGS / GLOSSARY ============================== */
window.TERMS = {
  coastal: ['coastal', 'shared tag', 'Built on or tied to the sea coast. Rameswaram stands a few minutes from the beach; Srikurmam and Puri lie near the Kalinga and Odisha shore.'],
  'bay-of-bengal': ['bay-of-bengal', 'shared tag', 'The sea linking the team\'s temples, from Sri Lanka and the Tamil coast to Odisha and across to Southeast Asia, crossed on the monsoon winds.'],
  tank: ['tank', 'pushkariṇī, kuṇḍa', 'A large reservoir, usually stone-lined, belonging to a temple and used for bathing and festivals. Srikurmam\'s Shveta Pushkarini and Puri\'s Narendra tank are examples.'],
  wells: ['wells', 'kūpa', 'Shafts dug to fresh water. Rameswaram has 22 inside the temple, used in sequence to bathe pilgrims. Puri bathes its gods from one.'],
  tirtha: ['tirtha', 'tīrtha, "ford, crossing place"', 'A sacred bathing place: a river bank, tank, well or the sea. At Rameswaram, pilgrims bathe at Agni Tirtham in the sea and then at 22 tirthas inside.'],
  cyclone: ['cyclone', 'shared tag', 'A tropical storm of the Bay of Bengal, most common in the months around the monsoon. One destroyed Dhanushkodi in December 1964.'],
  ramayana: ['ramayana', 'Rāmāyaṇa', 'The epic of Rama, who crosses the sea to Lanka on a bridge built from this coast. Carved at Prambanan and tied to Rameswaram and Trincomalee.'],
  kurma: ['kurma', 'Kūrma, "tortoise"', 'The second of Vishnu\'s 10 avatars, who carries Mount Mandara on his back during the churning of the ocean. The presiding god at Srikurmam.'],
  'churning-of-the-ocean': ['churning-of-the-ocean', 'samudra-manthana', 'Gods and demons churn the cosmic ocean, using Mount Mandara as the churning stick and the serpent Vasuki as the rope, to obtain the nectar of immortality. Carved at Angkor Wat.'],
  shiva: ['shiva', 'Śiva', 'Worshipped at Rameswaram as Ramanatha, "lord of Rama," in the form of a linga. Temple names ending in -eshvara usually belong to Shiva, which makes Srikurmam\'s older name, Kurmeshvara, notable.'],
  pilgrimage: ['pilgrimage', 'tīrtha-yātrā', 'Travel to a sacred place. Rameswaram and Puri are both among the four dhams, the major pilgrimage centers at the corners of India.'],
  setupati: ['setupati', 'Setupati, "lord of the causeway"', 'Title of the rulers of Ramnad (Ramanathapuram), who guarded the crossing to Rameswaram and funded most of its corridors.'],
  donor: ['donor', 'shared tag', 'A patron who paid for a temple or part of one. Rameswaram depicts its donors in stone, as worshippers.'],
  vishnu: ['vishnu', 'Viṣṇu (new tag)', 'Worshipped at Srikurmam as Kurma and at Puri as Jagannatha.'],
  linga: ['linga', 'liṅga (new tag)', 'The aniconic form of Shiva worshipped in a sanctum. Rameswaram\'s is said to have been installed by Rama.'],
  gopuram: ['gopuram', 'gopura (new tag)', 'The tiered gateway tower set into the walls of a South Indian temple.'],
  vimana: ['vimana', 'vimāna (new tag)', 'The tower directly over the sanctum.'],
  corridor: ['corridor', 'prākāra (new tag)', 'The pillared corridors within a temple\'s walls. Rameswaram\'s are among the longest anywhere.'],
  inscription: ['inscription', 'śāsana (new tag)', 'Text carved in stone or cut into copper plates, usually recording a gift, a donor or a date. Srikurmam has at least 208, plus two Odia records identified in 2025.'],
  'flag-post': ['flag-post', 'dhvaja-stambha (new tag)', 'The tall post before the sanctum, aligned with the god. Srikurmam is said to have two.'],
  'eastern-ganga': ['eastern-ganga', 'Gaṅga (new tag)', 'The dynasty that ruled Kalinga and Odisha. It backed Srikurmam\'s turn to Vishnu, began the Jagannatha temple at Puri and built Konark.'],
  'travellers-views': ['travellers-views', 'new tag', 'Images made by European travelers and the Indian artists who worked with them, roughly 1799-1899.'],
};
Object.entries(window.TERMS).forEach(([k, [t, alt]]) => { P_['term-' + k] = { title: t, type: 'tag', tagKey: k, alt, version: 1, updated: D, body: `<p><em>${alt}</em></p><p>${window.TERMS[k][2]}</p>` }; });
window.GLOSSARY = Object.keys(window.TERMS);
window.GALLERY_GROUPS = [];

}
{
/* Jagannatha Temple, Puri. Loaded after content-pages.js. */
(() => {
const PU = 'jagannatha-temple-puri', CO = '19.8047,85.8183';
const C = (u) => 'https://commons.wikimedia.org/wiki/File:' + u;
const med = (slug, o) => (window.MEDIA[slug] = { coverage: CO, spatial: 'Jagannatha Temple, Puri, Odisha', ...o });
med('pu-temple-night', { file: 'pu-temple-night.jpg', title: 'The Jagannatha temple at night', desc: 'The main tower of the Jagannatha temple at Puri, lit up in the evening, 2022.', alt: 'A tall curved temple tower and smaller towers against a deep blue evening sky.', date: '8 September 2022', temporal: '2022', credit: { by: 'Kalyanpuranand', lic: 'CC BY-SA 4.0', url: C('Lord_Jagannath_temple_at_night.jpg') }, tags: ['vishnu', 'pilgrimage', 'eastern-ganga'], connects: 'Eastern Ganga, like Srikurmam and Konark' });
med('pu-temple-wall', { file: 'pu-temple-wall.jpg', title: 'The temple complex from outside the wall', desc: 'The main tower and the smaller shrines inside the walled compound, seen from a nearby rooftop, 2013.', alt: 'Temple towers, one under scaffolding, rising behind a long wall in a crowded town.', date: '9 December 2013', temporal: '2013', credit: { by: 'Bernard Gagnon', lic: 'CC BY-SA 3.0', url: C('Jagannath_Temple,_Puri_04.jpg') }, tags: ['vishnu', 'eastern-ganga'], connects: 'Eastern Ganga building, like Srikurmam' });
med('pu-temple-tower', { file: 'pu-temple-tower.jpg', title: 'Guardian at the temple gate', desc: 'A painted guardian figure (one of Jaya and Vijaya, the doorkeepers of Vishnu) at the entrance of the Jagannatha temple.', alt: 'A brightly painted blue four-armed guardian statue standing in a doorway niche.', date: '9 December 2013', temporal: '2013', credit: { by: 'Bernard Gagnon', lic: 'CC BY-SA 3.0', url: C('Jagannath_Temple,_Puri_02.jpg') }, tags: ['vishnu'], connects: 'Gateway guardians; compare Rameswaram\'s gateway towers' });
med('pu-aruna-pillar', { file: 'pu-aruna-pillar.jpg', title: 'The Aruna pillar, brought from Konark', desc: 'Aruna, the sun god\'s charioteer, on top of the pillar in front of the temple\'s main gate. It was moved here from the Sun Temple at Konark.', alt: 'A small seated figure on top of a tall stone pillar, with trees behind.', date: '9 December 2013', temporal: '1700 - 1799', credit: { by: 'Bernard Gagnon', lic: 'CC BY-SA 3.0', url: C('Jagannath_Temple,_Puri_10_-_Arun.jpg') }, tags: ['eastern-ganga', 'coastal'], connects: 'Konark: "18th century: the Aruna pillar moves to Puri"' });
med('pu-snana-2022', { file: 'pu-snana-2022.jpg', title: 'Snana Yatra, 2022', desc: 'Jagannatha, Balabhadra and Subhadra on the bathing platform during the Snana Yatra, the bathing festival, June 2022.', alt: 'Three large wooden deity figures on a raised platform decorated with flowers, a crowd of priests below.', date: '14 June 2022', temporal: '2022', credit: { by: 'Government of Odisha', lic: 'CC BY 4.0', url: C('2022_Snana_Jatra.jpg') }, tags: ['wells', 'tirtha', 'vishnu', 'pilgrimage'], connects: 'Rameswaram, where the pilgrims are bathed' });
med('pu-snana-bedi', { file: 'pu-snana-bedi.jpg', title: 'The gods on the bathing platform', desc: 'The three deities on the Snana Bedi during the bathing rites, June 2022.', alt: 'Three wooden deity figures with large round eyes, garlanded, on a white platform.', date: '14 June 2022', temporal: '2022', credit: { by: 'Government of Odisha', lic: 'CC BY 4.0', url: C('Lord_Jagannath,_Bhalabhadra_and_Devi_Subhadra_on_Snana_Bedi.jpg') }, tags: ['wells', 'vishnu'], connects: 'Rameswaram: the linga\'s daily bath' });
med('pu-snana-crowd', { file: 'pu-snana-crowd.jpg', title: 'Crowds at Snana Purnima, 2007', desc: 'Pilgrims packed outside the temple on the day of the bathing festival, 2007.', alt: 'A dense crowd of people in a street, temple towers behind.', date: '30 June 2007', temporal: '2007', credit: { by: 'Ilya Mauter', lic: 'CC BY 2.5', url: C('Puri_Snana_Purnima.JPG') }, tags: ['pilgrimage'], connects: 'Pilgrimage, shared with Rameswaram (both are dhams)' });
med('pu-lacma-painting', { file: 'pu-lacma-painting.jpg', title: 'Pilgrim map of the Jagannatha temple, c. 1875-1900', desc: 'Painting on cloth from Puri showing the temple compound with Jagannatha, Balabhadra and Subhadra at the center. LACMA, M.82.107.', alt: 'A dense orange-and-red painting of a walled temple seen from above, packed with tiny figures and shrines.', date: 'c. 1875-1900', temporal: '1875 - 1900', credit: { by: 'Los Angeles County Museum of Art, M.82.107', lic: 'Public domain', url: C('Jagannatha,_Balabhadra,_and_Subhadra_in_the_Jagganatha_Temple_LACMA_M.82.107.jpg') }, tags: ['vishnu', 'pilgrimage', 'travellers-views'], connects: 'Museum object, like the teammates\' Konark museum gallery' });
med('pu-wellcome', { file: 'pu-wellcome.jpg', title: 'The temple at Puri, painting c. 1880-1910', desc: 'Oil painting by a painter of Puri showing Balarama, Subhadra and Jagannatha in the temple with crowds, buildings and animals. Wellcome Collection, V0017732.', alt: 'A painted bird\'s-eye view of a temple compound full of figures, with a dark border.', date: 'c. 1880-1910', temporal: '1880 - 1910', credit: { by: 'Wellcome Collection, V0017732', lic: 'CC BY 4.0', url: C('Balarama,_Subhadra_and_Jagannath_in_the_temple_at_Puri,_with_Wellcome_V0017732.jpg') }, tags: ['vishnu', 'pilgrimage'], connects: 'Museum object' });
med('pu-kalighat-cleveland', { file: 'pu-kalighat-cleveland.jpg', title: 'Jagannatha trio, Kalighat painting, 19th century', desc: 'A Calcutta (Kalighat) painting of Jagannatha, Subhadra and Balabhadra, sold to pilgrims. Cleveland Museum of Art, 2003.135.b.', alt: 'A simple painting of three round-eyed figures, one black, one yellow, one white, side by side.', date: '19th century', temporal: '1800 - 1899', credit: { by: 'Cleveland Museum of Art, 2003.135.b', lic: 'CC0', url: C('India,_Calcutta,_Kalighat_painting,_19th_century_-_Jagannatha_Trio_-_2003.135.b_-_Cleveland_Museum_of_Art.tif') }, tags: ['vishnu', 'pilgrimage'], connects: 'Pilgrim souvenirs travelling up the Bay of Bengal coast to Calcutta' });
med('pu-narendra-tank', { file: 'pu-narendra-tank.jpg', title: 'Narendra tank', desc: 'Narendra Pokhari, a big tank in Puri where stand-in images of the gods are rowed during the summer Chandan Yatra.', alt: 'A large tank with a small pink temple on an island and people along the edge.', date: '31 August 2012', temporal: '1400 - 1499', coverage: '19.8095,85.8295', spatial: 'Narendra Pokhari, Puri (approx.)', credit: { by: 'Aditya Mahar', lic: 'CC BY-SA 3.0', url: C('Narendra_Pokhari.jpg') }, tags: ['tank', 'tirtha'], connects: 'Tanks at Srikurmam and the Shore Temple' });
med('pu-ratha-yatra', { file: 'pu-ratha-yatra.jpg', title: 'Ratha Yatra, 2009', desc: 'The three chariots of the gods in the street during the Ratha Yatra, Puri, 2009.', alt: 'Three huge chariots with red and yellow canopies in a street lined with police.', date: '24 June 2009', temporal: '2009', credit: { by: 'Krupasindhu Muduli', lic: 'CC BY-SA 3.0', url: C('Puri_Ratha_Yatra.jpg') }, tags: ['pilgrimage', 'vishnu'], connects: 'Gods on the move; compare Rameswaram\'s processions (Saltykov, 1841)' });

const pg = (slug, o) => (window.PAGES[slug] = { type: 'page', version: 1, updated: '12/08/2026', ...o });
const S = (...xs) => `<p class="srcs"><small>Sources: ${xs.join('; ')}.</small></p>`;
const L = (s, t) => `<a href="#/${s}">${t}</a>`;
const X = (k, t) => `<a href="${window.EXT[k].url}" target="_blank" rel="noopener">${t || window.EXT[k].title} ↗</a>`;
const lede = (t) => `<p class="lede">${t}</p>`;
const U = (t) => `<div class="unc">${t}</div>`;
const CN = (...xs) => `<p class="conn"><strong>Connects to:</strong> ${xs.join(' ; ')}</p>`;
const src = {
  kulke78: `Hermann Kulke, "Early Royal Patronage of the Jagannatha Cult," in <em>The Cult of Jagannath and the Regional Tradition of Orissa</em>, ed. Anncharlott Eschmann, Hermann Kulke and Gaya Charan Tripathi (New Delhi: Manohar, 1978), 139-55`,
  kulke81: `Hermann Kulke, "King Anangabhima III, the Veritable Founder of the Gajapati Kingship and of the Jagannatha Trinity at Puri," <em>Journal of the Royal Asiatic Society</em> 113, no. 1 (1981): 26-39`,
  cult: `Anncharlott Eschmann, Hermann Kulke and Gaya Charan Tripathi, eds., <em>The Cult of Jagannath and the Regional Tradition of Orissa</em> (New Delhi: Manohar, 1978)`,
  starza: `O. M. Starza, <em>The Jagannatha Temple at Puri: Its Architecture, Art and Cult</em>, Studies in South Asian Culture 15 (Leiden: Brill, 1993)`,
  eck: `Diana L. Eck, <em>India: A Sacred Geography</em> (New York: Harmony Books, 2012), chap. 1`,
  mukherjee: `Prabhat Mukherjee, <em>The History of Medieval Vaishnavism in Orissa</em> (Calcutta: R. Chatterjee, 1940)`,
  odr07: `Dina Krishna Joshi, "Lord Jagannath: The Tribal Deity," <em>Orissa Review</em>, June-July 2007, 80-84`,
  snana: `"Devasnana Purnima: The Divine Bath," <em>Sambad English</em>, June 20, 2016`,
  behera: `Karuna Sagar Behera, <em>Konark: The Black Pagoda</em> (New Delhi: Publications Division, 2005)`,
  lacma: `Los Angeles County Museum of Art, "Jagannatha, Balabhadra, and Subhadra in the Jagannatha Temple," M.82.107`,
  narendra: `Incredible India (Ministry of Tourism), "Narendra Pokhari," accessed December 2026`,
  sutton: `Amos Sutton, <em>A Narrative of the Mission to Orissa, the Site of the Temple of Jugurnath</em> (Boston: David Marks for the Free-will Baptist Connexion, 1833), via Internet Archive`,
  cassels: `Nancy Gardner Cassels, <em>Religion and Pilgrim Tax under the Company Raj</em> (Riverdale, Md.: Riverdale; New Delhi: Manohar, 1988)`,
  omalley: `L. S. S. O'Malley, <em>Bengal District Gazetteers: Puri</em> (Calcutta: Bengal Secretariat Book Depot, 1908), 121`,
  kulke74: `Hermann Kulke, "Kings without a Kingdom: The Rajas of Khurda and the Jagannatha Cult," <em>South Asia</em> 4, no. 1 (1974): 60-77`,
  gaz77: `Nilamani Senapati and Durga Charan Kuanr, eds., <em>Orissa District Gazetteers: Puri</em> (Cuttack: Orissa Government Press, 1977)`,
  asi: `Archaeological Survey of India, documentation form OR/PRI-04, Atharanala bridge, Puri, via Indira Gandhi National Centre for the Arts`,
  rsdeb: `<em>Rajya Sabha Debates</em>, April 15, 2010, 63`,
  mohapatra: `Ratnakar Mohapatra, "Temples of Purushottama Kshetra Puri" (PhD thesis, 2007), 105-06, 292-302`,
  sax: `William S. Sax, "Pilgrimage: Hindu Pilgrimage," in <em>Encyclopedia of Religion</em>, 2nd ed., ed. Lindsay Jones (Detroit: Macmillan Reference, 2005)`,
  op0329: `Arindam Ganguly, "Servitors Set Out for Srimandir Idol Wood," <em>OrissaPOST</em>, March 29, 2015`,
  sb0308: `"Countdown for Banajaga Yatra Begins in Odisha," <em>Sambad English</em>, March 8, 2015`,
  op0407: `Arindam Ganguly, "Not All Neem Trees Are Fit for Idols," <em>OrissaPOST</em>, April 7, 2015`,
  op0522: `Arindam Ganguly, "Jagannath Daru Reaches Its Destination," <em>OrissaPOST</em>, May 22, 2015`,
  otv0617: `"Nabakalebar: Political Storm Rages over Delay in 'Brahma Paribartan,'" <em>OdishaTV</em> (PTI), June 17, 2015`,
  wells15: `"Mahaprasad Preparation Hit as Ganga, Jamuna Wells Dry Up," <em>Sambad English</em>, August 1, 2015`,
  hans15: `"The Legend of Jagannath Temple Mahaprasad," <em>The Hans India</em>, August 3, 2015`,
  dh22: `"40 'Chulhas' Used for Preparing 'Mahaprasad' at Puri's Jagannath Temple Vandalised," <em>Deccan Herald</em> (PTI), April 3, 2022`,
  op22: `"Snana Jatra: Devotees Witness Lord Jagannath's Bathing Rituals after 2 Years," <em>OrissaPOST</em> (PTI), June 14, 2022`,
};
pg(PU, { title: 'Jagannatha Temple, Puri', layout: 'image-header', header: 'pu-temple-night',
  desc: `A temple honoring Jagannatha, a form of Vishnu, on the Odisha coast of the Bay of Bengal.`,
  path: ['puri-history', 'puri-geography-and-water', 'puri-gallery-tour', 'puri-temple-design', 'puri-visual-glossary'],
  tags: ['vishnu', 'eastern-ganga', 'pilgrimage', 'coastal', 'bay-of-bengal', 'wells'],
  meta: { 'dcterms:temporal': '1136 - 1230', 'dcterms:date': 'Begun under Chodaganga, 12th c.; Jagannatha made state god 1230', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri, Odisha' },
  body: `${lede(`The story of Jagannatha, an avatar of Hindu god Vishnu, begins in a forest. According to the temple's legend, which we learned chiefly from a priest at the site, a Sabara chief named Viswavasu worshipped the god in secret as Nila Madhava before a king brought him to Puri. By 1230 at the latest, the Eastern Ganga king Anangabhima III had dedicated his kingdom to Jagannatha and ruled as the god's deputy. That's a shift that historian Hermann Kulke has traced in detail.`)}
<p>Water plays an important role in regulating time at Jagannatha temple. Every year in the month of June, priests bathe the three wooden gods in public in front of everyone with 108 pots with water drawn from a single well. After the ritual bathing, the gods are said to fall ill and as a result, be hidden for about two weeks. In that sense, the bath is a double-edged sword: it puts the gods on display and also removes them from view.</p>
<x-widget type="map" nodes="puri-geography-and-water*" cap="Places tied to Puri by water and by its kings."></x-widget>
<h3>Explore</h3><x-widget type="cards" items="puri-history,puri-geography-and-water,puri-gallery-tour,puri-temple-design,puri-visual-glossary"></x-widget>
<h3>Where to next?</h3>
<x-sail items="konark-sun-temple|Sail up the coast to Konark;sri-kurmanatha-swamy-temple-srikurmam|Sail south to Srikurmam;shore-temple-mamallapuram|Sail south to Mamallapuram;ramanathaswamy-temple-rameswaram|Sail south to Rameswaram;mt-trincomalee|Sail south to Trincomalee;prambanan-temple-java|Sail east to Java, then trek inland to Prambanan;monsoon-tigers|Back to the map|back"></x-sail>
${S(src.kulke78, src.kulke81, src.starza, src.cult, src.eck, src.odr07, src.snana)}` });

pg('puri-history', { title: 'Puri: History', type: 'path', parent: PU, media: 'pu-dol-mandapa', desc: `A timeline of the Jagannatha temple.`,
  path: ['pu-h-sabara', 'pu-h-chodaganga', 'pu-h-1198', 'pu-h-1230', 'pu-h-1568', 'pu-h-aruna', 'pu-h-1806', 'pu-h-engraving', 'pu-h-paintings', 'pu-h-1890s', 'pu-h-2015', 'pu-h-2022'],
  meta: { 'dcterms:temporal': '1100 - 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<p>The Eastern Ganga kings began the temple around the 12th century and made its god their sovereign in the 13th century. By the 19th century, the Ratha Yatra had become one of the best-known festivals in India, so much so that it was printed in several dozen European books and turned into paintings for pilgrims.</p>
<x-widget type="audio-inline" s="rec-odia" cap="A canto of Upendra Bhanja's Odia Rama poem Baidehisha Bilasa, sung in 2017. Odia devotional poetry of this kind was performed in Puri's temple culture, according to the priest we talked to."></x-widget>
<x-widget type="timeline" nodes="puri-history*" cap="Puri, legend to 2022."></x-widget>${S(src.kulke78, src.kulke81, src.kulke74, src.starza, src.cassels, src.odr07)}` });
pg('pu-h-sabara', { title: 'Before the temple: Nila Madhava and the Sabaras (legend)', parent: 'puri-history', media: 'pu-kantilo', tags: ['vishnu'],
  desc: `In the origin legend, a Sabara chief named Viswavasu worships the god in the forest before a king brings him to Puri.`,
  meta: { 'dcterms:temporal': '1000 - 1100', 'dcterms:date': 'Legendary; no fixed date', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri region' },
  body: `<x-media s="pu-kantilo" size="small" align="right" cap="desc"></x-media><p>According to the temple's origin story, the god was first worshipped in the forest, under the name Nila Madhava. His worshipper was Viswavasu, a chief of the Sabaras, a forest people of the region. King Indradyumna then sent a priest, Vidyapati, to find the god and bring him to a temple. The Daitas, temple servants who still have special jobs during the festivals, say they descend from Viswavasu. The historian Hermann Kulke argues that kings built their power on this local god. The Sabaras show up at Srikurmam too: an inscription there from 1281 records a governor defending that temple against them. The god's forest name also lives on at Kantilo, elsewhere in Odisha, where a temple to Nila Madhava still stands, shown here.</p>${U(`This is legend and has no fixed date.`)}<div class="clear"></div>${CN(L('sk-h-1281', 'Srikurmam: the Sabaras in 1281'), L('sk-h-ramanuja', 'Srikurmam: a god renamed'))}${S(src.odr07, src.kulke78, src.cult)}` });
pg('pu-h-chodaganga', { title: 'c. 1136-1147: Chodaganga begins the temple', parent: 'puri-history', media: 'pu-temple-day', tags: ['eastern-ganga', 'vishnu'],
  desc: `The Eastern Ganga king Anantavarman Chodaganga begins a new temple for Jagannatha.`,
  meta: { 'dcterms:temporal': '1136 - 1147', 'dcterms:date': 'First building phase, c. 1136-47 (von Stietencron, as cited by Kulke)', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<x-media s="pu-temple-day" size="medium" cap="desc"></x-media><p>Kulke dates the first building phase at Puri to about 1136-47, which falls in the later half of Anantavarman Chodaganga's reign. This data is based on royal grants, not exactly from the temple's own chronicle, meaning that there still is some margin of error. Kulke shows that the Madala Panji, which was kept on bundles of palm leaves, was only begun around 1600, under the leadership of Ramachandra of Khurda, and opens with a "mythical" dynasty.</p>${CN(L('sk-h-chodaganga', 'Srikurmam: Chodaganga'), X('1077-1150-the-imperial-eastern-gangas-and-puri', 'Konark: the imperial Eastern Gangas'))}${S(src.kulke81, src.kulke74, src.mukherjee, src.starza)}` });
pg('pu-h-1198', { title: '1198: The work is finished', parent: 'puri-history', media: 'pu-nila-chakra', tags: ['eastern-ganga'],
  desc: `A land grant of 1198 credits the Ganga king with completing the temple.`,
  meta: { 'dcterms:temporal': '1198', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<x-media s="pu-nila-chakra" size="small" align="right" cap="desc"></x-media><p>Kulke points to the Dasgoba grant of 1198, which states that the Ganga ruler completed the work on the temple. The main tower rises about 65 meters, meaning to this day, it continues to be the tallest structure in Puri.</p><div class="clear"></div>${S(src.kulke81, src.starza)}` });
pg('pu-h-1230', { title: '1230: Jagannatha becomes king', parent: 'puri-history', media: 'pu-deities-19c', tags: ['eastern-ganga', 'vishnu'],
  desc: `Anangabhima III dedicates his kingdom to Jagannatha and rules as the god's deputy.`,
  meta: { 'dcterms:temporal': '1230', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<x-media s="pu-deities-19c" size="medium" cap="desc"></x-media><p>In 1230, the Ganga king Anangabhima III, who ruled between 1211 and 1238, dedicated his kingdom to Jagannatha. The god became the formal sovereign after this, and the king ruled in his name. Kulke wrote that Anangabhima was "the veritable founder" of this arrangement and of the current setup at Puri of worshiping three gods. Later Gajapati kings of Odisha kept the role, and the king of Puri still sweeps the chariots before the Ratha Yatra.</p><x-media s="pu-chhera-pahanra" size="small" align="right" cap="desc"></x-media><div class="clear"></div>${CN(L('sk-d-kurma', 'Srikurmam: the Kurma image'))}${S(src.kulke81, src.kulke78)}` });
pg('pu-h-1568', { title: '1568: Kalapahar burns the images', parent: 'puri-history', tags: ['vishnu'],
  desc: `Kalapahar destroys the wooden gods, and part of Jagannatha was saved.`,
  meta: { 'dcterms:temporal': '1568', 'dcterms:date': '1568; new images installed c. 1580 (Starza)', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<p>In 1568, the wooden images of the gods were destroyed by Kalapahar. According to Starza, the attack happened around 1568, and it took about a decade until King Ramachandra installed new images around 1580. The temple's own tradition, recorded in the Madala Panji and summarized by Kulke, says that Kalapahar burned the image of Jagannatha on the banks of the Ganges and that a devotee, Bisar Mohanty, carried the part that had not yet been burned, known as the "Brahman," to Kujang. In a way, this story is quite similar to the Nabakalebara ceremony: the wooden body can be lost or replaced, but the "Brahman" inside it passes on.</p>${U(`The rescue is temple tradition, and the Madala Panji that records it was only begun around 1600.`)}${CN(L('pu-h-2015', '2015: Nabakalebara'), L('pu-d-gods', 'Three wooden gods'))}${S(src.starza, src.kulke74)}` });
pg('pu-h-aruna', { title: '18th century: The Aruna pillar arrives from Konark', parent: 'puri-history', media: 'pu-aruna-pillar', tags: ['eastern-ganga', 'coastal'],
  desc: `The pillar of Aruna, the sun god's charioteer, is moved from Konark to stand before Puri's main gate.`,
  meta: { 'dcterms:temporal': '1700 - 1799', 'dcterms:date': '18th century', 'dcterms:coverage': CO, 'dcterms:spatial': 'Main gate, Jagannatha Temple' },
  body: `<x-media s="pu-aruna-pillar" size="small" align="right" cap="desc"></x-media><p>Once worship at Konark ended, the Aruna pillar was carried about 35 kilometers up the coast to Puri. Today, that pillar stands before the temple's main entrance, which is called the Lion Gate. We describe this at length in the Konark section.</p><div class="clear"></div>${CN(X('18th-century-the-aruna-pillar-moves-to-puri', 'Konark: the Aruna pillar moves to Puri'))}${S(src.behera)}` });
pg('pu-h-1806', { title: '1806-1840: The Company taxes pilgrims', parent: 'puri-history', media: 'pu-meyers-1838', tags: ['pilgrimage', 'travellers-views'],
  desc: `The East India Company collects a tax on pilgrims to Jagannatha until missionary protest helps end it.`,
  meta: { 'dcterms:temporal': '1806 - 1840', 'dcterms:date': '22 January 1806 (first collection); Act X of 1840 (abolition)', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<x-media s="pu-meyers-1838" size="medium" cap="desc"></x-media><p>Once the East India Company established its foothold in Orissa, it also took charge of the pilgrims. Historian Nancy Gardner Cassels shows that Company officials began collecting a tax on pilgrims to Puri on Jan. 22, 1806, before the regulation that had meant to permit such a charge had even been approved. From 1806 to 1809, a board of three pandits ran the temple. Naturally, the tax drew protest from British missionaries, among them the Baptist James Peggs, who attacked it in print in 1828. Act X of 1840 abolished the pilgrim tax at Allahabad, Gaya and Jagannath, and, in the words of the 1908 district gazetteer, the Company "gave up all connection with the temple."</p><p>At Rameswaram, the Setupati kings took their title from guarding the Setu, the pilgrims' crossing, and the Dutch tried to control the channel. At Puri, the Company turned the pilgrim traffic into revenue.</p>${CN(L('rm-h-dutch', 'Rameswaram: kings, pilgrims and Dutch merchants'), L('pu-h-engraving', 'The chariot festival in a missionary book'))}${S(src.cassels, src.omalley)}` });
pg('pu-h-engraving', { title: '1833: The chariot festival in a missionary book', parent: 'puri-history', media: 'pu-engraving', tags: ['travellers-views', 'pilgrimage'],
  desc: `A missionary book prints the Ratha Yatra for readers abroad.`,
  meta: { 'dcterms:temporal': '1833', 'dcterms:date': '1833', 'dcterms:coverage': CO, 'dcterms:spatial': 'Bada Danda, Puri' },
  body: `<x-media s="pu-engraving" size="medium" cap="desc"></x-media><p>The Ratha Yatra drew heavy attention from British missionaries and writers in the 19th century. Their accounts helped make "juggernaut," from Jagannatha, an English word for an unstoppable force. This plate comes from one of those accounts, Amos Sutton's <em>A Narrative of the Mission to Orissa</em>, published in Boston in 1833 for the General Baptist mission.</p>${CN(L('pu-d-ratha', 'Ratha Yatra'), L('rm-h-1841', 'Rameswaram: a procession in 1841'))}${S(src.sutton, src.starza)}` });
pg('pu-h-paintings', { title: 'c. 1875-1910: Paintings for pilgrims', parent: 'puri-history', media: 'pu-wellcome', tags: ['pilgrimage', 'vishnu'],
  desc: `Painters in Puri and Calcutta make images of the temple and the three gods for pilgrims to take home.`,
  meta: { 'dcterms:temporal': '1875 - 1910', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri and Calcutta' },
  body: `<x-widget type="carousel" items="pu-wellcome,pu-lacma-painting,pu-kalighat-cleveland" cap="Pilgrim paintings now at the Wellcome Collection, LACMA and the Cleveland Museum of Art."></x-widget><p>Pilgrims returned home with paintings of the temple compound and the three gods. Some of the paintings were made by painters in Puri, while others, such as the Kalighat painting, came from Calcutta, located farther up the coast. The three examples we show here are now located in museums in London, Los Angeles and Cleveland.</p>${S(src.lacma, 'Wellcome Collection, V0017732', 'Cleveland Museum of Art, 2003.135.b', src.starza)}` });
pg('pu-h-1890s', { title: '1890s: The street outside the temple', parent: 'puri-history', media: 'pu-street-1890s', tags: ['pilgrimage', 'travellers-views'],
  desc: `A photograph shows the broad street the chariots travel, with the temple towers behind.`,
  meta: { 'dcterms:temporal': '1890 - 1899', 'dcterms:date': '1890s', 'dcterms:coverage': CO, 'dcterms:spatial': 'Bada Danda, Puri' },
  body: `<x-media s="pu-street-1890s" size="full" cap="desc"></x-media><p>The Bada Danda, or Grand Road, runs from the temple to the Gundicha Temple, which is located about three kilometers away. Note that its width is quite deliberately set by the chariots, which need room to pass once a year.</p>${CN(L('pu-g-gundicha', 'Gundicha Temple'))}${S(src.starza)}` });
pg('pu-h-2015', { title: '2015: Nabakalebara, new bodies for the gods', parent: 'puri-history', media: 'pu-banajaga-2015', tags: ['vishnu', 'pilgrimage'],
  desc: `Temple servants search for sacred neem trees, and the gods are given new wooden bodies.`,
  meta: { 'dcterms:temporal': '2015', 'dcterms:date': 'March-July 2015', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri and the surrounding districts' },
  body: `<x-media s="pu-banajaga-2015" size="medium" cap="desc"></x-media><p>In 2015, the three gods were given new bodies. The search for the wood began on March 29, when a party of temple servants set out from Puri. During the search, the eldest of the Daitapatis, servants who trace their descent to Viswavasu, slept in the temple of the goddess Mangala. According to tradition at the temple, which we learned by talking to locals, the servants are told in a dream where the right neem trees stand. The Odia press reported the criteria that the servants followed in identifying the tree, including having a cremation ground nearby, no birds' nests in its branches, a snake's burrow at its base, and marks of the conch and discus. By May, the servants had found and retrieved the logs. The brahma, the substance said to pass from the old images to the new, was transferred in mid-June, a day late and in daylight rather than on the dark night of the new moon, which created a political controversy. In July, the new gods rode the chariots.</p>${CN(L('pu-h-1568', '1568: Kalapahar burns the images'), L('pu-d-gods', 'Three wooden gods'), L('pu-h-sabara', 'The Sabara legend'))}${S(src.op0329, src.sb0308, src.op0407, src.op0522, src.otv0617)}` });
pg('pu-h-2022', { title: 'June 2022: Snana Yatra', parent: 'puri-history', media: 'pu-snana-2022', tags: ['wells', 'pilgrimage'],
  desc: `The bathing festival opens to the public again after two years held without crowds.`,
  meta: { 'dcterms:temporal': '2022', 'dcterms:date': '14 June 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Snana Mandapa, Jagannatha Temple' },
  body: `<x-media s="pu-snana-2022" size="medium" cap="desc"></x-media><p>In 2020 and 2021 the bath was held without the public because of the Covid-19 pandemic. In June 2022, devotees were let back in, and more than 200,000 gathered to watch. After the bath the gods were dressed in the Hati Besha, the elephant costume of the day.</p>${CN(L('pu-d-snana', 'Snana Yatra'))}${S(src.op22, src.snana)}` });

pg('puri-geography-and-water', { title: 'Puri: Geography and water', type: 'path', parent: PU, media: 'pu-atharanala', desc: `The temple, its well, its tanks and the sea.`,
  path: ['pu-g-temple', 'pu-g-well', 'pu-g-kitchen', 'pu-g-narendra', 'pu-g-gundicha', 'pu-g-atharanala', 'pu-g-sea', 'pu-g-konark', 'pu-g-srikurmam'],
  meta: { 'dcterms:temporal': '1136 - 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri, Odisha' },
  body: `<p>Puri sits on the Bay of Bengal. The sea at Swargadwar is counted among the town's sacred waters, and large tanks are scattered through it. Konark lies up the coast, while Srikurmam lies to the south.</p><x-widget type="map" nodes="puri-geography-and-water*" cap="Puri's waters and its neighbors on the coast."></x-widget>${S(src.starza, src.narendra, src.snana, src.kulke78, src.eck)}` });
pg('pu-g-temple', { title: 'The temple', parent: 'puri-geography-and-water', media: 'pu-temple-wall', tags: ['vishnu'], desc: `The walled Jagannatha temple compound.`, meta: { 'dcterms:temporal': '1136 - 1230', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' }, body: `<x-media s="pu-temple-wall" size="medium" cap="desc"></x-media><p>Two walls enclose the compound, which holds the main temple and dozens of smaller shrines.</p><p>Puri is one of the four dhams, alongside Badrinath, Dwarka and Rameswaram. William Sax describes them as four pilgrimage places "at the corners of kite-shaped India." According to tradition, the esteemed philosopher Shankaracharya established one of his four monastic seats here, calling it the Govardhan Matha.</p>${CN(L('rm-d-linga', 'Rameswaram: another of the four dhams'))}${S(src.starza, src.sax, src.gaz77)}` });
pg('pu-g-well', { title: 'The golden well (Suna Kua)', parent: 'puri-geography-and-water', media: 'pu-snana-crowd', tags: ['wells'], desc: `The well near the north gate that is opened once a year.`, meta: { 'dcterms:temporal': '2022', 'dcterms:coverage': '19.8052,85.8181', 'dcterms:spatial': 'North side of the temple compound (approx.)' }, body: `<x-media s="pu-snana-crowd" size="medium" cap="desc"></x-media><p>Odia news reports call it the Suna Kua, or golden well, near the north gate. It is opened only to supply the water for the Snana Yatra.</p>${CN(L('pu-g-kitchen', 'The kitchen and its wells'))}${S(src.snana)}` });
pg('pu-g-kitchen', { title: 'The kitchen and its wells', parent: 'puri-geography-and-water', media: 'pu-mahaprasad', tags: ['wells', 'pilgrimage'], desc: `The temple kitchen, which cooks the god's food in earthen pots with water from two wells named Ganga and Jamuna.`, meta: { 'dcterms:temporal': '2015 - 2022', 'dcterms:date': 'Reported 2015 and 2022', 'dcterms:coverage': '19.8043,85.8189', 'dcterms:spatial': 'Temple kitchen, Jagannatha Temple (approx.)' },
  body: `<x-media s="pu-mahaprasad" size="medium" cap="desc"></x-media><p>The temple kitchen cooks the food offered to Jagannatha, the Mahaprasad, which is then sold to pilgrims in the Ananda Bazar. Prasad, or the offerings, are only cooked in earthen pots on wood fires on some 240 registered ovens. The water that is used as part of the cooking comes from two wells near the kitchen, named Ganga and Jamuna. In 2015, both ran dry and the cooking was temporarily disrupted. At Rameswaram, wells named for the same two rivers are poured over pilgrims; at Puri, the rivers' names go into the god's food.</p>${CN(L('rm-d-tirthas', 'Rameswaram: the 22 wells'), L('pu-g-well', 'The golden well'))}${S(src.wells15, src.hans15, src.dh22)}` });
pg('pu-g-narendra', { title: 'Narendra tank', parent: 'puri-geography-and-water', media: 'pu-narendra-tank', tags: ['tank', 'tirtha'], desc: `A 15th-century tank where stand-in images of the gods are rowed each summer.`, meta: { 'dcterms:temporal': '1400 - 1499', 'dcterms:date': '15th century (tank); Chandan Yatra yearly', 'dcterms:coverage': '19.8095,85.8295', 'dcterms:spatial': 'Narendra Pokhari, Puri (approx.)' },
  body: `<x-media s="pu-narendra-tank" size="medium" cap="desc"></x-media><p>During the Chandan Yatra, which begins on Akshaya Tritiya, proxy images of the gods led by Madanamohana are rowed on this tank for 21 days. The main images stay inside the temple.</p>${CN(L('sk-d-tank', 'Srikurmam: Shveta Pushkarini'), L('tour-water', 'Tour: Water and tanks'))}${S(src.narendra, src.starza)}` });
pg('pu-g-gundicha', { title: 'Gundicha Temple', parent: 'puri-geography-and-water', media: 'pu-gundicha', tags: ['pilgrimage'], desc: `The garden temple at the end of the Grand Road, where the gods stay during the Ratha Yatra.`, meta: { 'dcterms:temporal': '2012', 'dcterms:coverage': '19.8156,85.8420', 'dcterms:spatial': 'Gundicha Temple, Puri' },
  body: `<x-media s="pu-gundicha" size="medium" cap="desc"></x-media><p>The chariots carry the gods here each summer. They stay about a week before the return journey.</p><p>Ratnakar Mohapatra writes that the temple is named after Queen Gundicha, which is why it is also called Gundicha Bari, and he describes it as "the garden house of Lord Jagannatha." He dates the building by its style to the early 14th century.</p>${CN(L('pu-d-ratha', 'Ratha Yatra'), L('pu-g-atharanala', 'Atharanala bridge'))}${S(src.mohapatra, src.gaz77, src.starza)}` });
pg('pu-g-atharanala', { title: 'Atharanala bridge', parent: 'puri-geography-and-water', media: 'pu-atharanala-19c', tags: ['pilgrimage'], desc: `An old bridge of eighteen spans at the northern edge of Puri.`, meta: { 'dcterms:temporal': '1250 - 1799', 'dcterms:date': 'Late 13th century (tradition) or second half of the 18th century (ASI)', 'dcterms:coverage': '19.8198,85.8324', 'dcterms:spatial': 'Atharanala, over the Madhupur stream, Puri' },
  body: `<x-media s="pu-atharanala-19c" size="medium" cap="desc"></x-media><p>The name stands for "eighteen openings." The bridge crosses the Madhupur stream on eighteen spans built with corbels (courses of stone arranged together till they meet) rather than true arches. The bridge's date is unclear and disputed. The 1977 district gazetteer repeats the tradition that it was built toward the end of the 13th century, but the Archaeological Survey of India assigns it to the second half of the 18th century. Note that this bridge is of particular importance since it's a protected monument.</p>${S(src.gaz77, src.asi, src.rsdeb)}` });
pg('pu-g-sea', { title: 'The sea at Swargadwar', parent: 'puri-geography-and-water', media: 'pu-beach-fishermen', tags: ['tirtha', 'coastal', 'bay-of-bengal'], desc: `The Bay of Bengal at Puri, counted among the town's five sacred waters.`, meta: { 'dcterms:temporal': '1136 - 2026', 'dcterms:coverage': '19.7983,85.8250', 'dcterms:spatial': 'Swargadwar beach, Puri (approx.)' }, body: `<x-media s="pu-beach-fishermen" size="medium" cap="desc"></x-media><p>The sea here, called Mahodadhi, is one of Puri's Pancha Tirtha, its five holy waters. Swargadwar, the stretch of beach near the temple, is also the town's main cremation ground.</p>${CN(L('rm-g-agni', 'Rameswaram: Agni Tirtham'))}${S(src.eck)}` });
pg('pu-g-konark', { title: 'Konark (up the coast)', parent: 'puri-geography-and-water', media: 'pu-konark-wheel', tags: ['eastern-ganga', 'coastal'], desc: `The Eastern Ganga Sun Temple, which we cover when we write about Konark.`, meta: { 'dcterms:temporal': '1238 - 1264', 'dcterms:coverage': '19.887444,86.094596', 'dcterms:spatial': 'Konark, Odisha' }, body: `<x-media s="pu-konark-wheel" size="small" align="right" cap="desc"></x-media><p>${X('konark-sun-temple')}</p><div class="clear"></div>${S(src.behera)}` });
pg('pu-g-srikurmam', { title: 'Srikurmam (down the coast)', parent: 'puri-geography-and-water', media: 'sk-vimana-dhvaja', tags: ['eastern-ganga', 'kurma'], desc: `The Kurma temple on the old Kalinga coast, also backed by the Eastern Gangas.`, meta: { 'dcterms:temporal': '1077 - 1300', 'dcterms:coverage': '18.269957,84.006487', 'dcterms:spatial': 'Srikurmam' }, body: `<x-media s="sk-vimana-dhvaja" size="medium" cap="desc"></x-media><p>See ${L('sri-kurmanatha-swamy-temple-srikurmam', 'Srikurmam')}.</p>${S(src.mukherjee)}` });

pg('puri-temple-design', { title: 'Puri: Temple design', type: 'path', parent: PU, media: 'pu-grand-road', desc: `Four features of the temple and its festivals.`,
  path: ['pu-d-snana', 'pu-d-gods', 'pu-d-ratha', 'pu-d-guardians'],
  meta: { 'dcterms:temporal': '1136 - 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Jagannatha Temple' },
  body: `<p>At Puri, the gods leave the sanctum more than at most temples: for a public bath in June, then for the chariot procession weeks later. We follow the images and the spaces they move through in four different entries below.</p><ol><li>${L('pu-d-snana', 'Snana Yatra')}</li><li>${L('pu-d-gods', 'Three wooden gods')}</li><li>${L('pu-d-ratha', 'Ratha Yatra')}</li><li>${L('pu-d-guardians', 'Guardians at the gate')}</li></ol>${S(src.starza, src.kulke78)}` });
pg('pu-d-snana', { title: 'Snana Yatra: the bathing festival', parent: 'puri-temple-design', media: 'pu-snana-bedi', tags: ['wells', 'tirtha', 'vishnu', 'pilgrimage'],
  desc: `Once a year the three gods are bathed in public with 108 pots of well water, then kept out of sight for about two weeks.`,
  meta: { Repository: 'Ritual at the Jagannatha Temple, Puri', 'Acc. No.': 'In situ (festival)', 'dcterms:temporal': '2022', 'dcterms:date': 'Yearly on Jyeshtha Purnima; photographed 2007 and 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Snana Mandapa, Jagannatha Temple' },
  body: `<x-media s="pu-snana-bedi" size="medium" cap="desc"></x-media>
<p>On the full moon of the month of Jyeshtha, in early summer, Jagannatha, Balabhadra, Subhadra and the discus Sudarshana are carried to a raised bathing platform in view of the crowd. After this happens, priests pour 108 pots of water over them, drawn from a well inside the compound. The number is quite precise, representing 35 pots for Jagannatha, 33 for Balabhadra, 22 for Subhadra and 18 for Sudarshana.</p>
<p>The gods are then said to develop a fever. As a result, they are moved to a sickroom, the Anasara, for about two weeks, and pilgrims cannot see them during this period. In the interim, painted images are put up in lieu of the statues themselves, which reappear just before the Ratha Yatra.</p>
<p>At Rameswaram, attendants from the temple pour well water over the devotee before the devotee is granted access to see the god. That's not the case at a temple like Puri, where the god receives the water in front of the pilgrims and then withdraws.</p>
${U(`We did not find scholarly sources confirming the pot counts, so we rely on news reports.`)}
${CN(L('rm-d-tirthas', 'Rameswaram: the 22 wells'), L('rm-h-1883', "Rameswaram: the linga's daily bath"), L('tour-water', 'Tour: Water and tanks'))}
<p class="srcs"><small>Sources: ${src.snana}; ${src.starza}; ${src.kulke78}; ${src.cult}; ${src.eck}.</small></p>` });
pg('pu-d-gods', { title: 'Three wooden gods', parent: 'puri-temple-design', media: 'pu-daru-2015', tags: ['vishnu'],
  desc: `Jagannatha, his brother Balabhadra and his sister Subhadra are carved from wood, with large round eyes and no hands.`,
  meta: { 'dcterms:temporal': '1136 - 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Sanctum, Jagannatha Temple' },
  body: `<x-media s="pu-daru-2015" size="medium" cap="desc"></x-media><p>The three images don't immediately look like the standard sculptures of Vishnu. They are made of wood, with large round eyes and short stumps for arms, and the wooden bodies are replaced infrequently in a ceremony called Nabakalebara. That ceremony is held in years with an extra lunar month, which in recent centuries has occurred usually 12 or 19 years apart. Eschmann, Kulke and Tripathi read these features as signs that the cult began outside Sanskrit temple tradition and was later absorbed into it.</p>${CN(L('pu-h-2015', '2015: Nabakalebara'), L('sk-d-kurma', 'Srikurmam: the Kurma image'))}${S(src.cult, src.starza, src.kulke78)}` });
pg('pu-d-ratha', { title: 'Ratha Yatra', parent: 'puri-temple-design', media: 'pu-ratha-yatra', tags: ['pilgrimage', 'vishnu'],
  desc: `Each summer the gods ride large wooden chariots down the Grand Road to the Gundicha Temple.`,
  meta: { 'dcterms:temporal': '2009', 'dcterms:date': 'Yearly; photographed 2009', 'dcterms:coverage': CO, 'dcterms:spatial': 'Bada Danda, Puri' },
  body: `<x-media s="pu-ratha-yatra" size="full" cap="desc"></x-media><p>Weeks after the bath, the gods emerge and are pulled on three chariots, rebuilt from new timber each year. They move down the Bada Danda to the Gundicha Temple, a distance spanning about three kilometers.</p><x-media s="pu-chariots-2023" size="medium" cap="desc"></x-media>${CN(L('rm-h-1841', 'Rameswaram: a procession in the galleries'), L('pu-h-engraving', 'The chariot festival in print'))}${S(src.starza)}` });
pg('pu-d-guardians', { title: 'Guardians at the gate', parent: 'puri-temple-design', media: 'pu-temple-tower', tags: ['vishnu'],
  desc: `Painted doorkeepers guard the main entrance.`,
  meta: { 'dcterms:temporal': '1700 - 2013', 'dcterms:coverage': CO, 'dcterms:spatial': 'Main gate, Jagannatha Temple' },
  body: `<x-media s="pu-temple-tower" size="medium" cap="desc"></x-media><p>Jaya and Vijaya, Vishnu's doorkeepers, flank the entrance.</p><x-media s="pu-lion-gate" size="small" align="right" cap="desc"></x-media><p>Not everyone may pass them. An image of Jagannatha called Patitapabana, "savior of the fallen," is set at the Lion Gate so that people barred from the temple can still see the god. The 1977 district gazetteer records that untouchables, who were not allowed inside due to a highly oppressive caste system, "used to offer their prayers to Patitapavana." To this day, non-Hindus are still barred from entering, and Ratnakar Mohapatra classifies them in the same bucket as the untouchables the gazetteer describes. The Snana Yatra and the Ratha Yatra matter for the same reason, namely that they take place in the public limelight where anyone can see the gods.</p><div class="clear"></div>${CN(L('pu-h-aruna', 'The Aruna pillar from Konark'), L('pu-d-snana', 'Snana Yatra'), L('rm-d-towers', 'Rameswaram: gateway towers'))}${S(src.starza, src.gaz77, src.mohapatra, src.behera)}` });

const T = [
  ['pu-temple-night', 'The temple', `The main tower, begun under the Eastern Ganga king Anantavarman Chodaganga.`],
  ['pu-temple-wall', 'Inside the walls', `Dozens of smaller shrines fill the compound.`],
  ['pu-temple-tower', 'At the door', `A painted doorkeeper of Vishnu.`],
  ['pu-aruna-pillar', 'A pillar from Konark', `Aruna, the sun god's charioteer, moved here from Konark in the 18th century.`],
  ['pu-deities-19c', 'The three gods', `Jagannatha, Balabhadra and Subhadra, in a painting that reached the British Museum in 1894.`],
  ['pu-snana-bedi', 'The bath', `Once a year the gods receive 108 pots of well water in public.`],
  ['pu-snana-crowd', 'The crowd', `Pilgrims outside the temple on the day of the bath, 2007.`],
  ['pu-narendra-tank', 'The tank', `Stand-in images of the gods are rowed here each summer.`],
  ['pu-ratha-yatra', 'The chariots', `Weeks after the bath, the gods ride out.`],
  ['pu-engraving', 'The festival in print', `The chariot festival in an 1833 missionary book, printed for readers abroad.`],
  ['pu-street-1890s', 'The Grand Road', `The chariot route in the 1890s.`],
  ['pu-gundicha', 'Gundicha Temple', `The end of the route, where the gods stay for about a week.`],
  ['pu-lacma-painting', 'A pilgrim map', `A painting of the whole compound, c. 1875-1900, now at LACMA.`],
  ['pu-kalighat-cleveland', 'Souvenir from Calcutta', `A Kalighat painting of the three gods, sold to pilgrims, now in Cleveland.`],
  ['pu-beach-fishermen', 'The sea', `Fishermen at sunrise on the beach at Puri.`],
];
pg('puri-gallery-tour', { title: 'Puri: Gallery tour', type: 'path', parent: PU, media: 'pu-lacma-painting', path: T.map((_, i) => 'pu-t' + String(i + 1).padStart(2, '0')), desc: `Here are 15 images that we think are telling of this temple site, with comments for each.`,
  meta: { 'dcterms:temporal': '1800 - 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<p>The tour moves through 15 images in order.</p><x-widget type="gallery-grid" items="${T.map((x) => x[0]).join(',')}"></x-widget>` });
T.forEach(([m, t, c], i) => pg('pu-t' + String(i + 1).padStart(2, '0'), { title: `${i + 1}. ${t}`, parent: 'puri-gallery-tour', layout: 'media', media: m, desc: c,
  meta: { 'dcterms:temporal': window.MEDIA[m].temporal || '2022', 'dcterms:coverage': (window.MEDIA[m].coverage || CO).replace(/\s/g, ''), 'dcterms:spatial': window.MEDIA[m].spatial || 'Puri' }, body: `<p>${c}</p>` }));
pg('puri-visual-glossary', { title: 'Puri: Visual glossary', parent: PU, media: 'pu-kalighat-cleveland', desc: `Key terms for Puri, each a tag with its images.`,
  meta: { 'dcterms:temporal': '1136 - 2022', 'dcterms:coverage': CO, 'dcterms:spatial': 'Puri' },
  body: `<x-widget type="glossary" terms="vishnu,eastern-ganga,wells,tank,tirtha,pilgrimage,coastal,bay-of-bengal,travellers-views"></x-widget>` });
})();

}
{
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
  credit: { by: 'Monsoon Tigers, from Vis M (CC BY 4.0), Ramakrishnan Murthy et al. (CC BY-SA 4.0) and Prateek Pattanaik (CC BY-SA 4.0)', lic: 'CC BY-SA 4.0', url: '#/soundwalk' },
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
// Image line before Sources, as on teammates' pages
Object.values(P).forEach((p) => {
  const m = M[p.media]; if (!m || m.kind === 'audio' || !p.body || !p.body.includes('<p class="srcs"><small>Sources: ')) return;
  if (p.type === 'path' || p.layout === 'image-header') return;
  p.body = p.body.replace('<p class="srcs"><small>Sources: ', `<p class="srcs"><small>Image: "${m.title}." ${m.credit.by}, ${m.credit.lic}.<br>Sources: `);
});
})();

}
  } catch (e) { fail(e); return; }
  var P = window.PAGES, M = window.MEDIA;
  var EXP = {}; ["rm-gopuram-east","rm-salt-1809","tevaram-rameswaram","rm-gopuram-tower","rm-harbour","rm-gemini11","rm-thirumalai-setupati","rm-kilavan-setupati","rm-vijayaraghunatha-setupati","corridor3","rm-saltykov-procession","watercolor-1849","rm-temple-inside","rm-dhanushkodi-church","rm-adams-bridge","rm-temple-mk1","beach","rm-lakshmana-tank","rm-sugreeva-tirtha","rm-floating-stone","rm-dhanushkodi-pano","tank","rm-prakaram-gitakart","rec-nadaswaram","rm-temple-saral","rm-corridor-night","rm-temple-mk3","sk-vimana-side","sk-inscribed-pillar","chant-srikurmam","sk-vimana-cc0","sk-chakra-shankha","angkor","sk-pillar-b","sk-tank-mandapa","sk-cc0-54","sk-tortoises","sk-varaha","sk-matsya","sk-kurma-statue","sk-entrance","sk-vimana-c","pu-beach-fishermen","sk-outer-wall","pu-temple-night","pu-aruna-pillar","angkor-kurma","sk-cc0-42","sk-dhvaja-court","sk-cc0-18","sk-pillar-reliefs","mural","sk-corridor-a","sk-pillar-a","sk-pushkarini-b","sk-pushkarini-c","vimana","pu-street-1890s","rec-odia","pu-kalighat-cleveland","pu-temple-wall","pu-deities-19c","pu-engraving","pu-wellcome","pu-lacma-painting","pu-snana-2022","pu-snana-bedi","pu-narendra-tank","pu-gundicha","pu-snana-crowd","pu-ratha-yatra","pu-temple-tower","soundwalk","rm-galpota","rm-sambandar-met","rm-voc-map","rm-ramalinga-vilasam","rm-pamban-bridge","rm-dhanushkodi-station","rm-koneswaram","rm-two-seas","rm-corridor-1913","rm-wellcome-corridor","rm-setupati-statue","rm-south-gopuram","rm-iss-2016","rm-benares-1877","rm-east-gopuram","rm-fergusson-plan","rm-fergusson-corridor","sk-pillar-dancer","sk-pillar-telugu","sk-pillar-text","sk-pillar-animal","sk-swetha-sign","sk-ramanuja-acm","sk-hudhud-nasa","sk-churning-met","sk-vimana-court","sk-corridor-pillar","sk-vimana-dhvaja","sk-konark-temple","sk-g-puri-right","pu-kantilo","pu-banajaga-2015","pu-daru-2015","pu-atharanala","pu-atharanala-19c","pu-konark-wheel","pu-chhera-pahanra","pu-grand-road","pu-chariots-2023","pu-meyers-1838","pu-mahaprasad","pu-lion-gate","pu-temple-day","pu-nila-chakra","pu-dol-mandapa","sk-court","sk-kalingapatnam"].forEach(function (k) { EXP[k] = 1; });

  /* Tours across temples. A page's crumb and Continue button follow the first path that lists it,
     so tours go last (each stop keeps its own temple's path) unless the reader arrived from a tour
     (?path=tour-...), in which case that tour goes first. Links inside a tour carry ?path= onward. */
  var TOURS = Object.keys(P).filter(function (k) { return /^tour-/.test(k); });
  var segNow = decodeURIComponent(location.pathname.replace(/\/+$/, '').split('/').pop() || '');
  var qp = (location.search.match(/[?&]path=(tour-[\w-]+)/) || [])[1];
  var CTX = P[segNow] && /^tour-/.test(segNow) ? segNow : (qp && P[qp] && (P[qp].path || []).indexOf(segNow) >= 0 ? qp : null);
  (function () {
    var keep = {}; Object.keys(P).forEach(function (k) { keep[k] = P[k]; delete P[k]; });
    if (CTX) P[CTX] = keep[CTX];
    Object.keys(keep).forEach(function (k) { if (TOURS.indexOf(k) < 0) P[k] = keep[k]; });
    TOURS.forEach(function (k) { if (k !== CTX) P[k] = keep[k]; });
  })();

  var SKIP = { 'index': 1, '2026-student-projects': 1, 'quest-board': 1, 'monsoon-tigers': 1, 'soundwalk': 1 };
  /* the preview's stand-in home and team pages don't exist in this form on the course site, so they reference nothing */
  ['index', '2026-student-projects', 'quest-board', 'monsoon-tigers'].forEach(function (k) { if (P[k]) P[k].stub = true; });
  var seg = decodeURIComponent(location.pathname.replace(/\/+$/, '').split('/').pop() || '');
  var route = null;
  if (seg === 'soundwalk-rameswaram-srikurmam-puri') route = { page: 'soundwalk' };
  else if (/^mt-m-/.test(seg) && M[seg.slice(5)]) route = { media: seg.slice(5) };
  else if (P[seg] && !SKIP[seg]) route = { page: seg };
  if (!route) { release(); return; }

  var MT = window.MT = {};
  MT.href = function (slug) {
    if (slug == null) return '#';
    if (/^https?:/.test(slug)) return slug;
    if (slug.indexOf('media/') === 0) {
      var k = slug.slice(6); if (EXP[k]) return B + 'mt-m-' + k;
      var m = M[k]; return m && /^http/.test(m.credit.url) ? m.credit.url : '#';
    }
    if (slug === 'index' || slug === 'index-all') return B;
    if (slug === 'soundwalk') return B + 'soundwalk-rameswaram-srikurmam-puri';
    if (slug === 'visual-glossary') return B + 'rameswaram-visual-glossary';
    if (CTX && P[slug] && (P[CTX].path || []).indexOf(slug) >= 0) return B + slug + '?path=' + CTX;
    return B + slug;
  };
  MT.media = function (m) { return BASE + 'media/' + m.file; };
  MT.abs = function (u) { return /^https?:/.test(u) ? u : BASE + u.replace(/^\.?\//, ''); };
  MT.fixLinks = function (root) {
    Array.prototype.forEach.call(root.querySelectorAll('a[href^="#/"]'), function (a) { a.setAttribute('href', MT.href(a.getAttribute('href').slice(2))); });
  };
  MT.version = function () {
    var v = { vurl: location.href.split(/[?#]/)[0], all: location.href.split(/[?#]/)[0] + '.versions', meta: location.href.split(/[?#]/)[0] + '.meta' };
    var c = d.querySelector('body > article #scalar-credit');
    if (c) {
      var t = c.textContent.match(/Version (\d+) of this \w+, updated ([\d/]+)/); if (t) { v.n = t[1]; v.date = t[2]; }
      var a = c.querySelectorAll('a'); if (a[0]) v.vurl = a[0].href; if (a[1]) v.all = a[1].href; if (a[2]) v.meta = a[2].href;
    }
    return v;
  };

  /* ---------- assets ---------- */
  function link(href, id) { var l = d.createElement('link'); l.rel = 'stylesheet'; l.href = href; if (id) l.id = id; d.head.appendChild(l); return l; }
  function script(src) { var s = d.createElement('script'); s.src = src; d.head.appendChild(s); return s; }
  var needMap = route.page && /type="map"/.test((P[route.page] || {}).body || '');
  var pending = needMap ? 3 : 2;
  function ready() { if (--pending) return; boot(); }
  function whenLoaded(el) { var ok = false; el.onload = el.onerror = function () { if (!ok) { ok = true; ready(); } }; }
  link('https://fonts.googleapis.com/css2?family=Lato:ital,wght@0,400;0,700;0,900;1,400&display=swap');
  var css = { skin: '', leaflet: '' };
  function getCss(url, key) { fetch(url).then(function (r) { return r.text(); }).then(function (t) { css[key] = t; ready(); }, function () { ready(); }); }
  getCss(BASE + 'skin/skin.css?v=1796863247625', 'skin');
  if (needMap) { pending++; getCss('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.css', 'leaflet'); }
  if (needMap) whenLoaded(script('https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/leaflet.min.js'));
  if (d.readyState === 'loading') d.addEventListener('DOMContentLoaded', ready); else ready();
  setTimeout(function () { if (window.__mtSkinOK === undefined) fail(new Error('timeout')); }, 30000);

  function boot() {
    if (window.__mtSkinOK !== undefined) return;
    try {
      var LP = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/1.9.4/images/';
      if (window.L) L.Icon.Default.imagePath = LP;
      MT.styles = '<style>' + css.leaflet.replace(/url\(images\//g, 'url(' + LP) + '\n' + css.skin + '</style>';
      var h = d.createElement('style'); h.id = 'mt-hide'; h.textContent = 'body>article,body>.bg_screen{display:none!important}'; d.head.appendChild(h);
/* Local mimic of the Scalar 2 "Cantaloupe" reader: router, layouts, inline media, notes,
   annotations, widgets (map, timeline, visualization, carousel, cards, glossary, audio). */
(() => {
const P = window.PAGES, M = window.MEDIA, T = window.TERMS;
const __w = document.createElement('div'); __w.id = 'mtw'; const __art = document.querySelector('body > article'); __art.parentNode.insertBefore(__w, __art.nextSibling);
const __s = MT.root = __w.attachShadow({ mode: 'open' });
const $ = (s, r = __s) => r.querySelector(s), $$ = (s, r = __s) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const BOOK = 'HAA 81: Art of Monsoon Asia', HOME = 'monsoon-tigers';
const mimg = (s) => MT.media(M[s]);
const href = (slug) => MT.href(slug);
const titleOf = (slug) => slug.startsWith('media/') ? (M[slug.slice(6)] || {}).title : ((P[slug] || {}).title || ((window.EXT || {})[slug] || {}).title);
const imgOfMedia = (s) => (M[s].kind === 'audio' ? mimg(M[s].cues[0].img) : mimg(s));
const thumbOf = (slug) => { if (slug.startsWith('media/')) return imgOfMedia(slug.slice(6)); const p = P[slug]; if (!p) return ((window.EXT || {})[slug] || {}).img || ''; const ms = mediaIn(slug); const m = p.header || p.media || ms.find((k) => M[k].kind !== 'audio') || ms[0]; return m ? imgOfMedia(m) : ''; };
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
function refsToMedia(ms) { return Object.keys(P).filter((k) => !P[k].stub && mediaIn(k).includes(ms)); }
function taggedWith(key) { const pages = Object.keys(P).filter((k) => (P[k].tags || []).includes(key) && !/^t\d\d$/.test(k)); const media = Object.keys(M).filter((k) => M[k].kind !== 'audio' && (M[k].tags || []).includes(key)); return { pages, media }; }

/* ---------- shell ---------- */
__s.innerHTML = MT.styles + `
<div id="bg"></div>
<nav id="hdr" role="navigation">
  <button class="ic" id="mMenu" title="Main navigation for the project" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/menu_icon.png)"></button>
  <button class="ic" id="mWay" title="Wayfinding: visualizations" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/wayfinding_icon.png)"></button>
  <a class="ttl" href="#/index">${BOOK}</a><span class="sp"></span>
  <button class="ic" id="mSearch" title="Search" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/search_icon.png)"></button>
  <button class="ic" id="mHelp" title="Help" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/help_icon.png)"></button><span class="sep"></span>
  <button class="ic ed" title="New page" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/new_icon.png)"></button>
  <button class="ic ed" title="Edit this page" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/edit_icon.png)"></button>
  <button class="ic ed" title="Import media" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/import_icon.png)"></button>
  <button class="ic ed" title="Delete" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/delete_icon.png)"></button>
  <button class="ic ed" title="Dashboard" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/options_icon.png)"></button>
  <button class="ic ed" title="Account" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/user_icon.png)"></button>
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
  let h = `<li><a href="#/index"><span class="ico" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/home_gray.png)"></span>Home</a></li>`;
  h += li('2026-student-projects', 1); h += li('monsoon-tigers', null, 2);
  P['monsoon-tigers'].path.forEach((s, i) => { h += li(s, i + 1, 3); });
  h += li('quest-board', 2);
  h += `<li><a href="#/index-all"><span class="ico" style="background-image:url(https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/index_gray.png)"></span>Index</a></li>`; L.innerHTML = h; }

/* ---------- body token rendering ---------- */
function renderBody(html, slug) {
  const tpl = document.createElement('template'); tpl.innerHTML = html;
  tpl.content.querySelectorAll('x-media').forEach((el) => el.replaceWith(inlineMedia(el.getAttribute('s'), el.getAttribute('size') || 'medium', el.getAttribute('align') || '', el.getAttribute('cap') || 'desc')));
  tpl.content.querySelectorAll('x-embed').forEach((el) => { const d = document.createElement('div'); d.className = 'emb';
    d.innerHTML = `<iframe src="${MT.abs(el.getAttribute('src'))}" style="height:${el.getAttribute('h') || 360}px" loading="lazy" allow="autoplay; fullscreen" title="${esc(el.getAttribute('cap') || 'Interactive')}"></iframe><div class="cap"><span class="embtag">Interactive</span>${el.getAttribute('cap') || ''}</div>`; el.replaceWith(d); });
  tpl.content.querySelectorAll('x-note').forEach((el) => { const s = document.createElement('span'); s.className = 'note-link'; s.dataset.n = el.getAttribute('n'); s.innerHTML = el.innerHTML; el.replaceWith(s); });
  tpl.content.querySelectorAll('x-choices').forEach((el) => { const d = document.createElement('div'); d.innerHTML = `<h3 style="font:900 18px Lato;margin:1.6em 0 .2em">Where next?</h3>`; const g = document.createElement('div'); g.className = 'choices';
    el.getAttribute('items').split(',').forEach((s) => { s = s.trim(); const t = titleOf(s); if (!t) return; const p = P[s] || {}; const desc = s.startsWith('media/') ? 'Media' : (p.type === 'tag' ? 'Tag · glossary term' : (p.desc || '')); const E_ = (window.EXT || {})[s]; g.insertAdjacentHTML('beforeend', `<a href="${P[s] || s.startsWith('media/') ? href(s) : E_.url}"${E_ && !P[s] ? ' target="_blank" rel="noopener"' : ''}><img src="${thumbOf(s)}" alt=""><span><b>${esc(t)}</b><small>${esc(desc).slice(0, 90)}</small></span></a>`); });
    d.appendChild(g); el.replaceWith(d); });
  tpl.content.querySelectorAll('x-sail').forEach((el) => { const d = document.createElement('p'); d.className = 'sail'; el.getAttribute('items').split(';').forEach((it) => { const [k, label, kind] = it.split('|').map((z) => z.trim()); const E = window.EXT || {}; const url = P[k] ? href(k) : (E[k] ? E[k].url : '#'); d.insertAdjacentHTML('beforeend', `<a class="${kind === 'back' ? 'back' : ''}" href="${url}"${!P[k] && E[k] ? ' target="_blank" rel="noopener"' : ''}>${esc(label)}${!P[k] && E[k] ? ' ↗' : ''}</a>`); }); el.replaceWith(d); });
  tpl.content.querySelectorAll('x-meta').forEach((el) => { const t = document.createElement('table'); t.className = 'meta-tbl'; Object.entries(P[slug].meta || {}).forEach(([k, v]) => t.insertAdjacentHTML('beforeend', `<tr><td>${esc(k)}</td><td>${esc(v)}</td></tr>`)); el.replaceWith(t); });
  tpl.content.querySelectorAll('x-widget').forEach((el) => el.replaceWith(widget(el)));
  MT.fixLinks(tpl.content); return tpl.content; }

function inlineMedia(s, size, align, cap) { const m = M[s]; const d = document.createElement('div'); if (!m) { d.textContent = '[missing media ' + s + ']'; return d; }
  d.className = `im ${size} ${align}`;
  const capHtml = cap === 'none' ? '' : `<div class="cap"><a href="${href('media/' + s)}">${esc(m.title)}</a>${cap === 'desc' ? ' ' + esc(m.desc) : ''} <span style="color:#999">${esc(m.credit.by)}, ${esc(m.credit.lic)}.</span>${m.annotations ? ` <span style="color:#026697">· ${m.annotations.length} annotations</span>` : ''}</div>`;
  d.innerHTML = `<div class="frame"><img src="${mimg(s)}" alt="${esc(m.alt || m.title)}" loading="lazy"></div>${capHtml}`;
  const fr = d.querySelector('.frame'); if (m.annotations && size !== 'small') addAnnos(fr, m.annotations, fr.querySelector('img'));
  fr.addEventListener('click', (e) => { if (e.target.closest('.anno')) return; lightbox(s); }); return d; }

function addAnnos(frame, annos, img) { const place = () => { const r = img.getBoundingClientRect(), fr = frame.getBoundingClientRect(); const ox = r.left - fr.left, oy = r.top - fr.top;
    $$('.anno', frame).forEach((a, i) => { const n = annos[i]; Object.assign(a.style, { left: ox + n.x * r.width + 'px', top: oy + n.y * r.height + 'px', width: n.w * r.width + 'px', height: n.h * r.height + 'px' }); }); };
  annos.forEach((n, i) => { const a = document.createElement('div'); a.className = 'anno'; a.innerHTML = `<span class="num">${i + 1}</span><div class="tip"><b>${esc(n.t)}</b>${esc(n.d)}${n.link ? '<br><span style="color:#026697;font-weight:700">Click to go →</span>' : ''}</div>`;
    a.onclick = (e) => { e.stopPropagation(); if (n.link) location.href = href(LINKMAP[n.link] || n.link); else a.classList.toggle('hot'); }; frame.appendChild(a); });
  if (img.complete) requestAnimationFrame(place); img.addEventListener('load', place); new ResizeObserver(place).observe(frame); }

function lightbox(s) { const m = M[s]; $('#lbI').src = mimg(s); $('#lbT').textContent = m.title; $('#lbL').href = href('media/' + s); $('#lbL').onclick = () => $('#lb').classList.remove('on'); $('#lb').classList.add('on'); }

/* ---------- notes ---------- */
let notePop = null;
function closeNote() { notePop && notePop.remove(); notePop = null; }
__s.addEventListener('click', (e) => { const n = e.target.closest('.note-link'); if (!n) { if (!e.target.closest('.notepop')) closeNote(); return; }
  closeNote(); const slug = n.dataset.n, p = P[slug]; if (!p) return; const key = p.tagKey; const tw = key ? taggedWith(key) : { media: [] };
  notePop = document.createElement('div'); notePop.className = 'notepop';
  notePop.innerHTML = `<h4>${esc(p.title)}</h4>${p.alt ? `<div style="font:italic 13px Georgia;color:#888;margin-bottom:4px">${esc(p.alt)}</div>` : ''}<div>${key ? esc(T[key][2]) : p.body}</div>${tw.media.length ? `<div class="thumbs">${tw.media.slice(0, 4).map((m) => `<img src="${mimg(m)}" alt="">`).join('')}</div>` : ''}${p.type !== 'note' ? `<a class="go" href="${href(slug)}">Go to ${p.type === 'tag' ? 'tag' : 'note'} →</a>` : ''}`;
  __s.appendChild(notePop); const r = n.getBoundingClientRect(); notePop.style.left = Math.min(innerWidth - 360, Math.max(10, r.left + scrollX - 20)) + 'px'; notePop.style.top = r.bottom + scrollY + 8 + 'px'; });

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
  d.innerHTML = `<div class="az">${list.map((k) => `<a href="#gl-${k}" onclick="event.preventDefault();this.getRootNode().getElementById('gl-${k}').scrollIntoView({behavior:'smooth',block:'start'})">${esc(T[k][0])}</a>`).join('')}</div>`;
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
$('#visTabs').innerHTML = VT.map(([t, i], k) => `<button data-k="${k}"><img src="https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/${i}.png" alt="">${t}</button>`).join('');
$('#visTabs').onclick = (e) => { const b = e.target.closest('button'); b && openVis(+b.dataset.k); };
$('#mWay').onclick = () => openVis(0);
function openVis(k) { $('#vis').classList.add('on'); $$('#visTabs button').forEach((b, i) => b.classList.toggle('on', i === k)); const B = $('#visBody'); B.innerHTML = '';
  if (k === 0 || k === 1) { const box = document.createElement('div'); box.style.cssText = 'width:100%;height:100%'; B.appendChild(box); requestAnimationFrame(() => forceGraph(box, k ? 'tags' : 'all')); }
  if (k === 2) { const g = document.createElement('div'); g.className = 'gridv'; ['monsoon-tigers', ...P['monsoon-tigers'].path].forEach((s) => g.insertAdjacentHTML('beforeend', `<a class="pg" href="${href(s)}">${esc(P[s].title)}</a>`)); Object.keys(M).forEach((s) => g.insertAdjacentHTML('beforeend', `<a href="${href('media/' + s)}" title="${esc(M[s].title)}">${M[s].kind === 'audio' ? '<span style="display:grid;place-items:center;height:100%;font:700 12px Lato">♪ ' + esc(M[s].title) + '</span>' : `<img src="${mimg(s)}" alt="">`}</a>`)); B.appendChild(g); B.onclick = (e) => { if (e.target.closest('a')) $('#vis').classList.remove('on'); }; }
  if (k === 3) { const d = mapW(['ramanathaswamy-temple', 'sri-kurmanatha-swamy-temple', 'angkor'], ''); d.style.margin = '0'; d.querySelector('.mapw').style.height = '100%'; d.querySelector('.box').style.height = '100%'; d.style.height = '100%'; B.appendChild(d); }
  if (k === 4) { const ul = document.createElement('div'); ul.style.padding = '16px 24px'; ul.style.font = '15px Georgia'; const tree = (s, lvl) => `<div style="margin-left:${lvl * 22}px;padding:4px 0"><img src="https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/icon_path.png" style="width:12px;filter:invert(.5);margin-right:6px" alt=""><a href="${href(s)}">${esc(P[s].title)}</a></div>` + (P[s].path || []).map((c) => P[c].type === 'path' ? tree(c, lvl + 1) : `<div style="margin-left:${(lvl + 1) * 22}px;padding:2px 0;color:#555">· <a href="${href(c)}">${esc(P[c].title)}</a></div>`).join('');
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
function crumbFor(slug) { const par = parentsOf(slug).find((k) => P[k].type === 'path'); if (!par) return ''; const arr = P[par].path, i = arr.indexOf(slug);
  const prev = P[arr[i - 1]] ? arr[i - 1] : null, next = P[arr[i + 1]] ? arr[i + 1] : null;
  return `<div class="crumb"><a href="${href(par)}">${esc(P[par].title)} (${i + 1}/${arr.length})</a><span class="pn">${prev ? `<a href="${href(prev)}" title="Previous: ${esc(P[prev].title)}">‹</a>` : ''}${next ? `<a href="${href(next)}" title="Next: ${esc(P[next].title)}">›</a>` : ''}</span></div>`; }
function relationships(slug) { const p = P[slug]; let h = '<section class="relationships">';
  if (p.type === 'path' && p.path) { const E = window.EXT || {}; const lk = (c) => P[c] ? `<a href="${href(c)}">${esc(P[c].title)}</a>` : `<a href="${E[c].url}" target="_blank" rel="noopener">${esc(E[c].title)} ↗</a>`;
    h += `<h1>Contents</h1><ol>${p.path.map((c) => `<li>${lk(c)}</li>`).join('')}</ol>${P[p.path[0]] ? `<a class="nav_btn" href="${href(p.path[0])}">Begin with "${esc(P[p.path[0]].title)}"</a>` : ''}`; }
  const par = parentsOf(slug).find((k) => P[k].type === 'path');
  if (par) { const arr = P[par].path, i = arr.indexOf(slug), next = arr[i + 1];
    const nt = next && (P[next] ? P[next].title : (window.EXT[next] || {}).title); const nh = next && (P[next] ? href(next) : window.EXT[next].url);
    h += `<div style="margin-top:14px">${next ? `<a class="nav_btn" href="${nh}"${P[next] ? '' : ' target="_blank" rel="noopener"'}>Continue to "${esc(nt)}"${P[next] ? '' : ' ↗'}</a>` : `<span style="font:14px Lato;color:#666;margin-right:10px">End of path "${esc(P[par].title)}".</span><a class="nav_btn sec" href="${href(par)}">Return to "${esc(P[par].title)}"</a>`}${par === 'guided-tour' && !next ? `<a class="nav_btn" href="#/gallery">Back to the gallery</a>` : ''}</div>`; }
  if (p.tags && p.tags.length) { const tg = p.tags.filter((t) => T[t]); if (tg.length) h += `<h3 style="margin-top:26px">This page is tagged by:</h3><div class="tagged">${tg.map((t) => `<a href="${href('term-' + t)}"><img src="https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/icon_tag.png" style="width:12px;filter:invert(.55);vertical-align:-1px;margin-right:3px" alt="">${esc(T[t][0])}</a>`).join('')}</div>`; }
  h += '<div class="comment-ic" title="Comments"></div></section>'; return h; }
function versionFoot(p) { const V = MT.version(); return `<div class="versionfoot"><div><a href="${V.vurl}">Version ${V.n || p.version || 1}</a> of this ${p.type === 'path' ? 'path' : p.type === 'tag' ? 'tag' : 'page'}, updated ${V.date || p.updated || ''} | <a href="${V.all}">All versions</a> | <a href="${V.meta}">Metadata</a></div><div class="pw"><i></i>Powered by <a href="https://scalar.me/anvc/scalar/">Scalar</a> (2.6.12) | <a href="https://scalar.me/anvc/scalar/feedback/">Scalar Feedback</a></div></div>`; }

function setBg(p, slug) { const bg = p.bg || (slug.startsWith('media/') ? '' : (p.header ? mimg(p.header) : '')); $('#bg').style.backgroundImage = bg ? `url(${bg})` : 'none'; $('#bg').style.filter = p.bg ? 'none' : 'saturate(.7) brightness(.85)'; }

function renderPage(slug) { const p = P[slug]; const main = $('#main'); main.innerHTML = '';
  if (!p) { main.innerHTML = `<article class="page"><h1 class="title">Not found</h1><div class="body_copy"><p>No page "${esc(slug)}". <a href="#/${HOME}">Go to Monsoon Tigers</a>.</p></div></article>`; return; }
  setBg(p, slug);
  if (p.layout === 'splash') { const s = document.createElement('section'); s.className = 'splash'; s.style.backgroundImage = `url(${mimg(p.header)})`;
    s.innerHTML = `<div class="box"><div style="font:700 11px Lato;text-transform:uppercase;letter-spacing:.06em;color:#ddd;margin-bottom:10px">${crumbFor(slug).replace(/<[^>]+>/g, ' ').trim().split('  ')[0]}</div><h1>${esc(p.title)}</h1><p>${esc(p.desc)}</p><a class="nav_btn" href="#" id="scrollIn">Read on ↓</a> <a class="nav_btn sec" href="${href(p.path[0])}">Begin with "${esc(P[p.path[0]].title)}"</a></div>`;
    main.appendChild(s); s.querySelector('#scrollIn').onclick = (e) => { e.preventDefault(); main.querySelector('article').scrollIntoView({ behavior: 'smooth' }); }; }
  const a = document.createElement('article'); a.className = 'page';
  if (p.layout === 'image-header') { a.innerHTML = `<div class="imghead" style="background-image:url(${mimg(p.header)})"><div class="crumbw">${crumbFor(slug).replace('class="crumb"', '').replace(/<span class="pn">.*<\/span>/, '')}</div><h1>${esc(p.title)}</h1><a class="hcap" href="${href('media/' + p.header)}">${esc(M[p.header].title)} · ${esc(M[p.header].credit.by)}, ${esc(M[p.header].credit.lic)}</a></div>${p.desc ? `<div class="desc-line" style="padding-top:18px">${esc(p.desc)}</div>` : ''}`; }
  else if (p.layout !== 'splash') { a.innerHTML = crumbFor(slug) + `<h1 class="title">${esc(p.title)}</h1>` + (p.type === 'tag' ? `<div class="desc-line"><img src="https://dhruvtpatel.github.io/monsoon-tigers-embeds/ui/icon_tag.png" style="width:14px;filter:invert(.5);vertical-align:-2px" alt=""> Tag · glossary term</div>` : (p.desc && p.layout !== 'structured-gallery' ? `<div class="desc-line">${esc(p.desc)}</div>` : '')); }
  else { a.innerHTML = `<div style="height:18px"></div>`; }
  if (p.layout === 'media') { const m = M[p.media]; const fr = document.createElement('div'); fr.className = 'mstage'; fr.style.marginTop = '20px'; fr.innerHTML = `<div class="mwrap"><img src="${mimg(p.media)}" alt="${esc(m.title)}"></div>`; a.appendChild(fr); if (m.annotations) addAnnos(fr.querySelector('.mwrap'), m.annotations, fr.querySelector('img')); fr.querySelector('img').onclick = () => lightbox(p.media);
    a.insertAdjacentHTML('beforeend', `<div class="mpanel" style="padding-top:8px"><b>${esc(m.title)}.</b> ${esc(m.credit.by)}, ${esc(m.credit.lic)}.</div>`); }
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

function renderMedia(s) { const m = M[s]; const main = $('#main'); main.innerHTML = ''; if (!m) return renderPage('missing'); setBg({}, 'media/' + s); $('#bg').style.backgroundImage = 'none'; 
  const a = document.createElement('article'); a.className = 'page'; a.innerHTML = `<h1 class="title" style="padding-bottom:24px">${esc(m.title)}</h1>`;
  const st = document.createElement('div'); st.className = 'mstage';
  if (m.kind === 'audio') { st.style.textAlign = 'left'; if (m.cues) st.appendChild(audioW(s)); else st.innerHTML = `<div style="padding:28px 72px;color:#eee;font:15px Georgia"><div style="font:700 12px Lato;text-transform:uppercase;letter-spacing:.06em;margin-bottom:10px">♪ Audio</div><audio controls preload="metadata" src="${mimg(s)}" style="width:100%"></audio></div>`; } else { st.innerHTML = `<div class="mwrap"><img src="${mimg(s)}" alt="${esc(m.title)}"></div>`; if (m.annotations) addAnnos(st.querySelector('.mwrap'), m.annotations, st.querySelector('img')); st.querySelector('img').onclick = () => lightbox(s); }
  a.appendChild(st);
  const tabs = ['Description', ...(m.annotations ? ['Annotations'] : []), 'Details', 'Citations', 'Source file'];
  a.insertAdjacentHTML('beforeend', `<div class="mtabs">${tabs.map((t, i) => `<button class="${i ? '' : 'on'}" data-t="${t}">${t}</button>`).join('')}</div><div class="mpanel" id="mp"></div>`);
  const refs = refsToMedia(s);
  const panel = (t) => { const P_ = a.querySelector('#mp');
    if (t === 'Description') P_.innerHTML = `<p>${esc(m.desc)}</p><p style="color:#777">Source: ${esc(m.credit.by)}, ${esc(m.credit.lic)}${m.credit.url.startsWith('http') ? `, via Wikimedia Commons` : ''}.</p>`;
    if (t === 'Annotations') P_.innerHTML = m.annotations.map((n, i) => `<a class="al" data-i="${i}"><b>${i + 1}. ${esc(n.t)}</b><br>${esc(n.d)}</a>`).join('');
    if (t === 'Details') P_.innerHTML = `<table>${[['dcterms:title', m.title], ['dcterms:description', m.desc], ['dcterms:date', m.date], ['dcterms:temporal', m.temporal], ['dcterms:spatial', m.spatial], ['dcterms:coverage', m.coverage], ['dcterms:creator', m.credit.by], ['dcterms:rights', m.credit.lic], ['dcterms:subject (tags)', (m.tags || []).join(', ')], ['Alt text', m.alt], ['Connects to', m.connects], ['scalar:url', 'media/' + m.file]].filter(([, v]) => v).map(([k, v]) => `<tr><td>${k}</td><td>${esc(v)}</td></tr>`).join('')}</table>`;
    if (t === 'Citations') P_.innerHTML = `<p>${esc(m.credit.by)}. "${esc(m.title)}." ${esc(m.date || '')}. ${esc(m.credit.lic)}. ${m.credit.url.startsWith('http') ? `<a href="${m.credit.url}" target="_blank" rel="noopener">${esc(m.credit.url)}</a>` : ''}</p>`;
    if (t === 'Source file') P_.innerHTML = `<p><a href="${mimg(s)}" target="_blank">${esc(m.file)}</a>${m.credit.url.startsWith('http') ? ` · original on <a href="${m.credit.url}" target="_blank" rel="noopener">Wikimedia Commons</a>` : ''}</p>`;
    $$('.mtabs button', a).forEach((b) => b.classList.toggle('on', b.dataset.t === t));
    $$('.al', P_).forEach((al) => { al.onmouseenter = () => $$('.anno', st)[+al.dataset.i]?.classList.add('hot'); al.onmouseleave = () => $$('.anno', st)[+al.dataset.i]?.classList.remove('hot'); }); };
  a.querySelector('.mtabs').onclick = (e) => { const b = e.target.closest('button'); b && panel(b.dataset.t); }; panel('Description');
  a.insertAdjacentHTML('beforeend', `<section class="relationships"><h3>This media is referenced by:</h3>${refs.length ? `<ul>${refs.map((r) => `<li><a href="${href(r)}">${esc(P[r].title)}</a></li>`).join('')}</ul>` : '<p style="font:14px Lato;color:#888">Not yet placed on a page.</p>'}${(m.tags || []).filter((t) => T[t]).length ? `<h3>Tagged by:</h3><div class="tagged">${m.tags.filter((t) => T[t]).map((t) => `<a href="${href('term-' + t)}">${esc(T[t][0])}</a>`).join('')}</div>` : ''}<div class="comment-ic"></div></section>${versionFoot({ version: 1, updated: '11/30/2026', type: 'media' })}`);
  main.appendChild(a); }

function renderIndexAll() { const main = $('#main'); $('#bg').style.backgroundImage = 'none'; const pages = Object.keys(P).filter((k) => !P[k].stub && P[k].type !== 'note').sort((a, b) => P[a].title.localeCompare(P[b].title));
  main.innerHTML = `<article class="page"><h1 class="title">Index</h1><div class="body_copy" style="max-width:none"><h3>Pages, paths and tags (${pages.length})</h3><ul style="columns:2">${pages.map((k) => `<li><a href="${href(k)}">${esc(P[k].title)}</a> <span style="font:11px Lato;color:#999">${P[k].type}</span></li>`).join('')}</ul><h3>Media (${Object.keys(M).length})</h3><div class="sg-grid">${Object.keys(M).map((m) => `<a href="${href('media/' + m)}">${M[m].kind === 'audio' ? `<span style="opacity:1;display:grid;place-items:center;height:100%;color:#fff;font:700 12px Lato;background:#555">♪ ${esc(M[m].title)}</span>` : `<img src="${mimg(m)}" alt="" loading="lazy"><span>${esc(M[m].title)}</span>`}</a>`).join('')}</div></div></article>`; }

MT.render = (r) => { if (r.media) renderMedia(r.media); else renderPage(r.page); buildToc(r.page || ''); };
})();

      MT.render(route); MT.fixLinks(MT.root);
      /* Scalar writes its version line late; copy it into the footer when it appears */
      var tries = 0, iv = setInterval(function () {
        if (++tries > 60) return clearInterval(iv);
        if (!d.querySelector('body > article #scalar-credit')) return;
        clearInterval(iv); var V = MT.version(), f = MT.root.querySelector('.versionfoot > div'); if (!f || !V.n) return;
        var a = f.querySelectorAll('a'); a[0].textContent = 'Version ' + V.n; a[0].href = V.vurl; a[1].href = V.all; a[2].href = V.meta;
        f.childNodes[1].textContent = f.childNodes[1].textContent.replace(/updated [^|]*\|/, 'updated ' + V.date + ' |');
      }, 500);
      d.documentElement.classList.add('mt-skinned');
      window.__mtSkinOK = true; release();
    } catch (e) { fail(e); }
  }
})();
