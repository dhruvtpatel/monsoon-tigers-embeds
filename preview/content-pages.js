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
  hindu64: `T. Ramakrishnan, "The Haunting Dhanushkodi Cyclone of 1964," <em>The Hindu</em>, December 2023 [exact date and URL to add], quoting <em>The Hindu</em>, December 27, 1964`,
  tevaram: `Tirugnanasambandar and Tirunavukkarasar (Appar), Tevaram hymns to Ramanathaswamy at Rameswaram, 7th century`,
  setu: `<em>Setu Mahatmya</em>, Skanda Purana, Brahma Khanda`,
  eck: `Diana L. Eck, <em>India: A Sacred Geography</em> (New York: Harmony Books, 2012), chaps. 1, 4 and 5`,
};
page(RM, { title: 'Ramanathaswamy Temple, Rameswaram', header: 'rm-gopuram-east', layout: 'image-header',
  desc: `A Shiva temple on Pamban Island in the Palk Strait, at the point where the Ramayana sends Rama across the sea to Lanka.`,
  path: ['rameswaram-history', 'rameswaram-geography-and-water', 'rameswaram-gallery-tour', 'rameswaram-temple-design', 'rameswaram-visual-glossary'],
  tags: ['coastal', 'bay-of-bengal', 'shiva', 'ramayana', 'pilgrimage', 'tirtha', 'wells'],
  meta: { 'dcterms:temporal': '1100 - 1800', 'dcterms:date': 'c. 12th c. (sanctum); 17th-18th c. (corridors, towers)', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram, Pamban Island, Palk Strait, Tamil Nadu' },
  body: `${lede(`At Rameswaram, sacred water runs in both directions. In most temples, worshippers pour water over the god. Here, attendants first pour water over the pilgrim, well by well, from 22 wells named for India's sacred rivers and pilgrimage places, before the pilgrim may enter the sanctum. The rite follows the temple's founding story, in which Rama is said to have cleansed himself here after killing Ravana, a Brahmin.`)}
<p>The same two-way traffic built the temple. When James Burgess recorded its daily ritual in 1883, pilgrims from the north carried Ganges water south to bathe the linga, while they themselves were bathed in the island's own "Ganga" and "Yamuna" wells. Money came from both shores of the strait as well: from a 12th-century Sri Lankan king, Nissankamalla, and later from the Setupati rulers of Ramnad on the mainland, who built most of what stands today.</p>
<x-widget type="map" nodes="rameswaram-geography-and-water*" cap="Places tied to Rameswaram by water, stone and story."></x-widget>
<h3>Explore</h3>
<x-widget type="cards" items="rameswaram-history,rameswaram-geography-and-water,rameswaram-gallery-tour,rameswaram-temple-design,rameswaram-visual-glossary"></x-widget>
<h3>Where to next?</h3>
<x-sail items="mt-trincomalee|Sail across the strait to Trincomalee;shore-temple-mamallapuram|Sail north to Mamallapuram;${SK}|Sail north to Srikurmam;jagannatha-temple-puri|Sail north to Puri;konark-sun-temple|Sail north to Konark;prambanan-temple-java|Sail east to Java, then trek inland to Prambanan;monsoon-tigers|Back to the map|back"></x-sail>
${src(rmSrc.ritual, rmSrc.hegsacred, rmSrc.eck, rmSrc.bes, rmSrc.burgess, rmSrc.fergusson, rmSrc.pathmanathan, rmSrc.setu, rmSrc.valentia)}` });

/* ---- History (timeline) ---- */
page('rameswaram-history', { title: 'Rameswaram: History', type: 'path', parent: RM, media: 'rm-salt-1809',
  desc: `A timeline of the Ramanathaswamy Temple, from the Tevaram hymns to the cyclone of 1964.`,
  path: ['rm-h-tevaram', 'rm-h-sanctum', 'rm-h-nissanka', 'rm-h-1414', 'rm-h-setupatis', 'rm-h-kilavan', 'rm-h-dutch', 'rm-h-third-corridor', 'rm-h-1809', 'rm-h-1841', 'rm-h-1849', 'rm-h-1883', 'rm-h-1964', 'rm-h-2020'],
  meta: { 'dcterms:temporal': '600 - 2020', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<p>Tamil Shaiva poets praised Rameswaram in the seventh century. The oldest stone around the sanctum is usually dated to the 12th century, and the walls, gateways and corridors that define the temple today were built under the Setupati rulers of Ramnad in the 17th and 18th centuries. Click any point on the timeline to open that moment.</p>
<x-widget type="audio-inline" s="tevaram-rameswaram" cap="Sundarar's Tevaram hymn to Shiva at Tiruketheeswaram, near Mannar in Sri Lanka, the temple at the far end of the causeway from Rameswaram."></x-widget>
<x-widget type="timeline" nodes="rameswaram-history*" cap="Rameswaram, c. 600-2020. Each stop's date is recorded in its Metadata tab."></x-widget>
${src(rmSrc.tevaram, rmSrc.gaur, rmSrc.bes, rmSrc.burgess, rmSrc.ritual, rmSrc.hindu64)}` });
page('rm-h-tevaram', { title: '7th century: Sambandar and Appar sing Rameswaram', parent: 'rameswaram-history', media: 'rm-gopuram-tower', tags: ['shiva', 'pilgrimage'],
  desc: `Two Tamil Shaiva saints compose hymns to Shiva at Rameswaram, later collected in the Tevaram.`,
  meta: { 'dcterms:temporal': '600 - 699', 'dcterms:date': '7th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<x-media s="rm-gopuram-tower" size="medium" cap="desc"></x-media><p>Rameswaram appears in the Tevaram, the collected Tamil hymns to Shiva. Sambandar composed two hymns to the temple and Appar one, placing it on the Tamil Shaiva pilgrimage map centuries before most of the present buildings existed.</p>${conn(XL('mt-tr-stop-hymns', "Sambandar's hymn to Trincomalee"), LK('rameswaram-visual-glossary', 'Glossary'))}${src(rmSrc.tevaram, rmSrc.gaur)}` });
page('rm-h-sanctum', { title: 'c. 12th century: The sanctum', parent: 'rameswaram-history', media: 'rm-gopuram-east', tags: ['shiva', 'linga'],
  desc: `The oldest stone in the temple, around the linga of Ramanatha, is usually dated to the 12th century.`,
  meta: { 'dcterms:temporal': '1100 - 1199', 'dcterms:date': 'c. 12th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Sanctum, Ramanathaswamy Temple' },
  body: `<x-media s="rm-gopuram-east" size="medium" cap="desc"></x-media><p>According to the Setu Mahatmya, Rama installed the linga in the sanctum after the war. James Fergusson observed that the central shrines are built of a dark, hard limestone unlike the rest of the temple, which suggests they are older. He also recorded that the temple's early inscriptions were destroyed during a lawsuit over its management, one reason its early history is difficult to date.</p>${unc(`No dated inscription survives for the sanctum. The 12th-century date is based on style.`)}${conn(LK('rm-d-linga', "Rama's linga"), XL('mt-tr-stop-valmiki', 'Trincomalee: Ravana lifts Kailasa'))}${src(rmSrc.setu, rmSrc.fergusson, rmSrc.gaur, rmSrc.sethuraman)}` });
page('rm-h-nissanka', { title: 'c. 1187-1196: Nissankamalla of Polonnaruwa', parent: 'rameswaram-history', media: 'rm-gemini11', tags: ['pilgrimage', 'coastal', 'bay-of-bengal'],
  desc: `A Sri Lankan king who claimed Kalinga birth records gifts and a building at Rameswaram.`,
  meta: { 'dcterms:temporal': '1187 - 1196', 'dcterms:date': 'Reign of Nissankamalla, c. 1187-1196', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram; inscription at Polonnaruwa, Sri Lanka' },
  body: `<x-media s="rm-gemini11" size="medium" cap="The two shores the king's patronage crossed: India and Sri Lanka, with Rameswaram at the strait between them (Gemini 11, 1966)."></x-media><p>Bes and Branfoot cite an inscription of Nissankamalla, king of Polonnaruwa in Sri Lanka, recording that he weighed himself against gifts, a rite known as tulabhara, and built a temple at Rameswaram. Nissankamalla also claimed birth in Kalinga, the coast of Srikurmam, so a single inscription links Sri Lanka, Rameswaram and Kalinga, with a Sri Lankan king as patron on the Indian side of the strait.</p>${conn(LK(SK, 'Srikurmam (Kalinga)'), XL('mt-trincomalee', 'Trincomalee'))}${src(rmSrc.ez, rmSrc.bes)}` });
page('rm-h-1414', { title: '1414 or 1464: A Ceylon prince and Trincomalee stone', parent: 'rameswaram-history', media: 'rm-gemini11', tags: ['shiva', 'pilgrimage', 'coastal'],
  desc: `The main shrines are said to have been built with the help of a Ceylon prince, Pararajasekhara, from stone cut at Trincomalee.`,
  meta: { 'dcterms:temporal': '1414 - 1464', 'dcterms:date': 'Saka 1386 per Burgess (= 1464 CE, though he writes 1414); Saka 1336 (= 1414) per Pathmanathan', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram; stone said to come from Trincomalee' },
  body: `<x-media s="rm-gemini11" size="medium" cap="desc"></x-media><p>Burgess's 1886 survey reports that the main shrines "are said to have been built by Udaiyan Sétupati, with the aid of a Ceylon prince styled Pararaja Sékhara in S. 1386 (A.D. 1414), the latter having had the stones hewn at Trinkónamalai and numbered on the spot." Pararajasekhara was a throne name of the Aryacakravarti kings of Jaffna. If the account is accurate, the shrines at the end of Rama's bridge were built with Sri Lankan support and Sri Lankan stone, quarried at Trincomalee, the site of Koneswaram.</p>${unc(`Burgess reports this as tradition, and his dates conflict: Saka 1386 is 1464, not 1414.`)}${conn(XL('mt-trincomalee', 'Trincomalee'), LK('rm-g-trincomalee', 'Map: the stone from Trincomalee'))}${src(rmSrc.burgess, rmSrc.pathmanathan, rmSrc.bes)}` });
page('rm-h-setupatis', { title: '17th century: The Setupatis of Ramnad', parent: 'rameswaram-history', media: 'rm-thirumalai-setupati', tags: ['setupati', 'pilgrimage'],
  desc: `The Setupati rulers of Ramnad take charge of the temple and its pilgrims and begin large building campaigns.`,
  meta: { 'dcterms:temporal': '1600 - 1699', 'dcterms:date': '17th century', 'dcterms:coverage': '9.3712,78.8308', 'dcterms:spatial': 'Ramanathapuram (Ramnad), approx.' },
  body: `<x-media s="rm-thirumalai-setupati" size="small" align="right" cap="desc"></x-media><p>From the 17th century, the Setupatis, rulers of Ramnad on the mainland opposite the island, presented themselves as guardians of the causeway and of the pilgrims who crossed it. Bes and Branfoot show how they funded walls, gateways and corridors, and how a small coastal kingdom put its wealth into the temple.</p><div class="clear"></div>${conn(LK('rm-d-donors', 'Standing donor portraits'), LK('rm-g-ramnad', 'Map: Ramnad'))}${src(rmSrc.bes, rmSrc.branfoot)}` });
page('rm-h-kilavan', { title: 'c. 1671-1710: Kilavan Setupati', parent: 'rameswaram-history', media: 'rm-kilavan-setupati', tags: ['setupati', 'donor'],
  desc: `Kilavan Setupati is portrayed in stone inside the temple, his hands joined in worship.`,
  meta: { 'dcterms:temporal': '1671 - 1710', 'dcterms:date': 'r. c. 1671-1710 (dating from the photograph record)', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Corridors, Ramanathaswamy Temple' },
  body: `<x-media s="rm-kilavan-setupati" size="small" align="right" cap="desc"></x-media><p>A painted statue in the temple depicts Raghunatha Setupati II, known as Kilavan Setupati, standing with joined hands. He is dressed as a king and posed as a pilgrim.</p><div class="clear"></div>${conn(LK('rm-d-donors', 'Standing donor portraits'), XL('c-1240-1260-king-narasimha-i-with-his-guru-1', 'Konark: Narasimha I with his guru'))}${src(rmSrc.bes, 'Balajijagadesh, "Kilavan Sethupathi," photograph, 2012, Wikimedia Commons, CC BY-SA 3.0')}` });
page('rm-h-dutch', { title: '17th-18th century: Kings, pilgrims and Dutch merchants', parent: 'rameswaram-history', media: 'rm-vijayaraghunatha-setupati', tags: ['setupati', 'pilgrimage', 'coastal', 'bay-of-bengal'],
  desc: `Bes and Branfoot read the temple alongside Dutch East India Company records from across the strait.`,
  meta: { 'dcterms:temporal': '1658 - 1799', 'dcterms:date': '17th-18th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Palk Strait' },
  body: `<x-media s="rm-vijayaraghunatha-setupati" size="small" align="right" cap="desc"></x-media><p>After 1658, the Dutch East India Company held the coast of Ceylon facing Rameswaram, and its governors monitored traffic through the Pamban channel. Bes and Branfoot read the Company's records alongside the temple; their title borrows a phrase describing pilgrims who came "from all quarters of the Indian world." Burgess made a similar observation in the 1880s, writing that more pilgrims arrived from Nepal and north of the Ganges than from the neighboring Tamil districts.</p><div class="clear"></div>${conn(XL('mt-trincomalee', 'Trincomalee'), LK('tour-ramayana', 'Tour: The Ramayana crossing'))}${src(rmSrc.bes, rmSrc.ritual)}` });
page('rm-h-third-corridor', { title: '1763-1795: The third corridor', parent: 'rameswaram-history', media: 'corridor3', tags: ['corridor', 'setupati'],
  desc: `The outermost corridor, with about 1,200 pillars, is completed under Muthuramalinga Setupati.`,
  meta: { 'dcterms:temporal': '1763 - 1795', 'dcterms:date': 'r. 1763-1795', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Third prakara, Ramanathaswamy Temple' },
  body: `<x-media s="corridor3" size="full" cap="desc"></x-media><p>The third and outermost corridor was completed under Muthuramalinga Setupati, who ruled from 1763 to 1795. It has roughly 1,200 pillars and is widely described as the longest temple corridor in the world.</p>${unc(`No source measures the corridor against other temples. Fergusson's figure of about 4,000 feet covers all the corridors combined.`)}${conn(LK('rm-d-corridors', 'Temple design: The corridors'), LK('sk-d-tortoises', "Srikurmam's pillared walkway"))}${src(rmSrc.fergusson, rmSrc.bes, rmSrc.branfoot)}` });
page('rm-h-1809', { title: '1809: Henry Salt draws the gateway', parent: 'rameswaram-history', media: 'rm-salt-1809', tags: ['travellers-views', 'gopuram'],
  desc: `Henry Salt, traveling with Viscount Valentia, publishes a view of the temple's gateway tower.`,
  meta: { 'dcterms:temporal': '1809', 'dcterms:date': '1809', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram ("Ramisseram")' },
  body: `<x-media s="rm-salt-1809" size="full" cap="desc"></x-media><p>Salt served as secretary and draftsman to Viscount Valentia, whose party reached Rameswaram by boat from Mannar in Ceylon rather than overland from India. The view appeared as a plate in Salt's Twenty-Four Views in 1809, the same year a painter on Colin Mackenzie's survey drew the Sun Temple at Konark. Hover over the boxes on the print for details.</p>${conn(XL('1809-the-first-survey-view', 'Konark: 1809, the Mackenzie survey watercolor'), LK('rm-d-towers', 'Gateway towers'))}${src(rmSrc.salt, rmSrc.valentia)}` });
page('rm-h-1841', { title: '1841: A procession in the galleries', parent: 'rameswaram-history', media: 'rm-saltykov-procession', tags: ['travellers-views', 'corridor', 'pilgrimage'],
  desc: `Prince Alexei Saltykov sketches a procession with elephants, musicians and dancers inside the corridors.`,
  meta: { 'dcterms:temporal': '1841', 'dcterms:date': 'June 1841 (drawn); c. 1851 (published)', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Corridors, Ramanathaswamy Temple' },
  body: `<x-media s="rm-saltykov-procession" size="full" cap="desc"></x-media><p>Saltykov's lithograph shows corridors wide enough to hold a festival procession, elephants included. A European visitor in a top hat stands at the edge of the crowd. The print was made for European buyers.</p>${conn(LK('rm-d-corridors', 'The corridors'), XL('shore-temple-mamallapuram', 'Shore Temple drawings, 1799-1847'))}${src('Alexei Saltykov, "Procession religieuse dans les galeries du couvent de Ramisseram," lithograph, c. 1851, British Library', rmSrc.bes)}` });
page('rm-h-1849', { title: 'c. 1849: The colonnade in watercolor', parent: 'rameswaram-history', media: 'watercolor-1849', tags: ['travellers-views', 'corridor'],
  desc: `A watercolor of a long carved colonnade, painted before the modern repainting.`,
  meta: { 'dcterms:temporal': '1849', 'dcterms:date': 'c. 1849', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Ramanathaswamy Temple' },
  body: `<x-embed src="widgets/compare.html?a=watercolor-1849.jpg&b=corridor1.jpg&la=c.%201849&lb=2021" h="380" cap="Drag the handle to compare the colonnade around 1849 with a corridor in 2021."></x-embed><p>The watercolor is credited to W. G. P. Jenkins, William W. Whelpdale and Ravanat Naik. The third name points to an Indian artist; many images later filed as "colonial" views were produced with Indian painters, and credit lines are often the only record of their work.</p>${conn(LK('rm-d-corridors', 'The corridors'))}${src('W. G. P. Jenkins, William W. Whelpdale and Ravanat Naik, "Entrance to the Temple, Rameswaram," watercolor, c. 1849, British Library')}` });
page('rm-h-1883', { title: '1883: Burgess records the daily bath', parent: 'rameswaram-history', media: 'rm-temple-inside', tags: ['wells', 'tirtha', 'linga', 'pilgrimage'],
  desc: `James Burgess documents the temple's daily ritual, including the linga's bath in well water and Ganges water.`,
  meta: { 'dcterms:temporal': '1883', 'dcterms:date': '1883', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Sanctum and wells, Ramanathaswamy Temple' },
  body: `<x-media s="rm-temple-inside" size="medium" cap="desc"></x-media><p>In 1883 Burgess published a step-by-step account of the temple's daily worship. Each day an attendant draws water from the Koti well, the last of the 22, to bathe the linga, and the priest then pours "a vessel of Ganga water" over it. In a footnote Burgess adds that northern pilgrims often brought Ganges water with them, and that it was "received with great éclat, elephants and dancing girls going out with music to convey it to the temple." The god received the Ganges carried from the north; the pilgrims were bathed in wells named Ganga, Yamuna and Gaya.</p>${conn(LK('rm-d-tirthas', 'The 22 wells'), LK('pu-d-snana', 'Puri: Snana Yatra'))}${src(rmSrc.ritual, rmSrc.eck)}` });
page('rm-h-1964', { title: 'Dec. 22-23, 1964: The cyclone', parent: 'rameswaram-history', media: 'rm-dhanushkodi-church', tags: ['cyclone', 'coastal', 'bay-of-bengal'],
  desc: `A cyclone destroys Dhanushkodi, and thousands shelter in the temple corridors.`,
  meta: { 'dcterms:temporal': '1964', 'dcterms:date': '22-23 December 1964', 'dcterms:coverage': '9.152,79.445', 'dcterms:spatial': 'Dhanushkodi, Pamban Island (approx.)' },
  body: `<x-embed src="widgets/storm.html" h="320" cap="Start the storm, then take shelter in the corridor."></x-embed><p>On the night of Dec. 22, 1964, a cyclone struck Pamban Island and destroyed Dhanushkodi, the town at its tip. The Hindu reported that thousands of people sheltered inside the temple's corridors. The shell of Dhanushkodi's church still stands in the sand.</p><x-media s="rm-dhanushkodi-church" size="small" align="right" cap="desc"></x-media><div class="clear"></div>${conn(LK('tour-monsoon', 'Tour: The monsoon and the storm'), XL('26-december-2004-the-tsunami', 'Shore Temple: the 2004 tsunami'))}${src(rmSrc.hindu64)}` });
page('rm-h-2020', { title: '2020: The causeway from space', parent: 'rameswaram-history', media: 'rm-adams-bridge', tags: ['ramayana', 'coastal'],
  desc: `A NASA satellite image shows the chain of shoals pilgrims call Rama's bridge.`,
  meta: { 'dcterms:temporal': '2020', 'dcterms:date': '25 March 2020', 'dcterms:coverage': '9.12,79.52', 'dcterms:spatial': "Adam's Bridge (Rama Setu), approx." },
  body: `<x-media s="rm-adams-bridge" size="full" cap="desc"></x-media><p>NASA describes the chain of limestone shoals as about 48 kilometers long and notes that its geological origin remains debated. In the Ramayana, Rama's army builds a bridge across the sea from this coast to Lanka.</p>${conn(LK('tour-ramayana', 'Tour: The Ramayana crossing'), XL('stories-on-the-balustrades', 'Prambanan: the Ramayana reliefs'))}${src(rmSrc.nasa, rmSrc.setu)}` });

/* ---- Geography and water ---- */
page('rameswaram-geography-and-water', { title: 'Rameswaram: Geography and water', type: 'path', parent: RM, media: 'rm-adams-bridge',
  desc: `The temple's position on an island in the Palk Strait, and the sea, wells and storms that shape it.`,
  path: ['rm-g-temple', 'rm-g-agni', 'rm-d-tirthas', 'rm-g-lakshmana', 'rm-g-dhanushkodi', 'rm-g-setu', 'rm-g-pamban', 'rm-g-ramnad', 'rm-g-trincomalee'],
  meta: { 'dcterms:temporal': '1100 - 2020', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Pamban Island and the Palk Strait' },
  body: `<p>Rameswaram lies on Pamban Island, between the Indian mainland and Sri Lanka. The temple stands a short walk from the sea on the island's east side. To the west, the Pamban channel separates the island from the mainland; to the southeast, a sand spit runs to Dhanushkodi, and a chain of shoals continues toward Mannar in Sri Lanka. The surrounding water is shallow and lies in the path of Bay of Bengal cyclones.</p>
<x-widget type="map" nodes="rameswaram-geography-and-water*" cap="Each point is tied to Rameswaram by the sea, its rulers or its stone."></x-widget>${src(rmSrc.nasa, rmSrc.bes, rmSrc.hindu64, rmSrc.heg, rmSrc.burgess, rmSrc.fergusson)}` });
page('rm-g-temple', { title: 'The temple', parent: 'rameswaram-geography-and-water', media: 'rm-temple-mk1', tags: ['shiva', 'coastal'], desc: `The Ramanathaswamy Temple, on the northeast side of Pamban Island.`, meta: { 'dcterms:temporal': '1100 - 1800', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Ramanathaswamy Temple, Rameswaram' },
  body: `<x-media s="rm-temple-mk1" size="small" align="right" cap="desc"></x-media><p>The sea is part of the building's history. Fergusson found one shrine, the Gandhamadana vimana, so corroded by sea air that he could not date it.</p><div class="clear"></div>${src(rmSrc.fergusson, rmSrc.bes)}` });
page('rm-g-agni', { title: 'Agni Tirtham', parent: 'rameswaram-geography-and-water', media: 'beach', tags: ['tirtha', 'coastal', 'pilgrimage'], desc: `The sea just east of the temple, where pilgrims take their first bath.`, meta: { 'dcterms:temporal': '1100 - 2026', 'dcterms:date': 'In use today', 'dcterms:coverage': '9.2885,79.3200', 'dcterms:spatial': 'Beach east of the temple (approx.)' },
  body: `<x-embed src="widgets/bathe.html" h="320" cap="Press and hold to bathe."></x-embed><p>Agni Tirtham lies outside the temple and is not counted among the 22 wells. It is the saltwater bath that precedes the freshwater ones.</p>${conn(LK('rm-d-tirthas', 'The 22 wells'), LK('tour-water', 'Tour: Water and tanks'))}${src(rmSrc.heg, rmSrc.setu)}` });
page('rm-g-lakshmana', { title: 'Lakshmana Tirtha and the island tanks', parent: 'rameswaram-geography-and-water', media: 'rm-lakshmana-tank', tags: ['tirtha', 'tank', 'ramayana'], desc: `Large tanks named for figures from the Ramayana lie across the island, outside the main temple.`, meta: { 'dcterms:temporal': '1100 - 2026', 'dcterms:coverage': '9.2880,79.3105', 'dcterms:spatial': 'West of the temple (approx.)' },
  body: `<x-widget type="carousel" items="rm-lakshmana-tank,rm-sugreeva-tirtha,rm-floating-stone" cap="Lakshmana Tirtha, Sugriva Tirtha and a floating stone shown to pilgrims near Rama Tirtha."></x-widget><p>The 22 wells inside the temple are only part of the island's sacred water. Tanks named for Lakshmana, Sugriva and other figures from the Ramayana lie outside the walls, and the Setu Mahatmya counts dozens of tirthas across the island. Near Rama Tirtha, pilgrims are shown light stones that float, presented as samples of the stones used to build Rama's bridge.</p>${src(rmSrc.setu, rmSrc.heg)}` });
page('rm-g-dhanushkodi', { title: 'Dhanushkodi', parent: 'rameswaram-geography-and-water', media: 'rm-dhanushkodi-pano', tags: ['cyclone', 'coastal'], desc: `The town at the tip of the island, destroyed by the 1964 cyclone.`, meta: { 'dcterms:temporal': '1964', 'dcterms:coverage': '9.152,79.445', 'dcterms:spatial': 'Dhanushkodi (approx.)' },
  body: `<x-media s="rm-dhanushkodi-pano" size="full" cap="desc"></x-media><p>Burgess described Dhanushkodi as a sacred bathing place in its own right, at the end of the sand spit, and Eck reports the tradition that Rama released a spring of Ganges water there.</p>${conn(LK('rm-h-1964', '1964: The cyclone'))}${src(rmSrc.hindu64, rmSrc.ritual, rmSrc.eck)}` });
page('rm-g-setu', { title: "Adam's Bridge (Rama Setu)", parent: 'rameswaram-geography-and-water', media: 'rm-adams-bridge', tags: ['ramayana', 'coastal'], desc: `The chain of shoals between Pamban Island and Mannar Island.`, meta: { 'dcterms:temporal': '2020', 'dcterms:coverage': '9.12,79.52', 'dcterms:spatial': "Adam's Bridge (approx. midpoint)" },
  body: `<x-media s="rm-adams-bridge" size="medium" cap="desc"></x-media>${conn(LK('tour-ramayana', 'Tour: The Ramayana crossing'))}${src(rmSrc.nasa)}` });
page('rm-g-pamban', { title: 'The Pamban channel', parent: 'rameswaram-geography-and-water', media: 'rm-harbour', tags: ['coastal', 'pilgrimage'], desc: `The channel between the island and the mainland, crossed by boat until the railway bridge opened in 1914.`, meta: { 'dcterms:temporal': '1914', 'dcterms:coverage': '9.2817,79.2010', 'dcterms:spatial': 'Pamban channel (approx.)' },
  body: `<x-media s="rm-harbour" size="medium" cap="desc"></x-media><p>Until the railway bridge opened in 1914, pilgrims reached the island by boat. Dutch officials in Ceylon monitored the channel closely.</p>${src(rmSrc.bes)}` });
page('rm-g-ramnad', { title: 'Ramanathapuram (Ramnad)', parent: 'rameswaram-geography-and-water', media: 'rm-thirumalai-setupati', tags: ['setupati'], desc: `The mainland seat of the Setupati rulers who built the corridors.`, meta: { 'dcterms:temporal': '1600 - 1800', 'dcterms:coverage': '9.3712,78.8308', 'dcterms:spatial': 'Ramanathapuram (approx.)' },
  body: `<x-media s="rm-thirumalai-setupati" size="small" align="right" cap="desc"></x-media><p>The Setupatis ruled from Ramnad, across the channel. Their portrait statues inside the temple record who paid for it.</p><div class="clear"></div>${conn(LK('rm-h-setupatis', 'The Setupatis of Ramnad'))}${src(rmSrc.bes)}` });
page('rm-g-trincomalee', { title: 'Trincomalee: the stone of 1414', parent: 'rameswaram-geography-and-water', media: 'rm-gemini11', tags: ['coastal', 'shiva'], desc: `Where the stone for the 15th-century rebuilding is said to have been cut.`, meta: { 'dcterms:temporal': '1414', 'dcterms:coverage': '8.5819,81.2456', 'dcterms:spatial': 'Trincomalee, Sri Lanka' },
  body: `<x-media s="rm-gemini11" size="medium" cap="title"></x-media><p>See ${LK('rm-h-1414', '1414 or 1464')} and the team's ${XL('mt-trincomalee', 'Trincomalee')} entry.</p>${src(rmSrc.burgess)}` });

/* ---- Temple design ---- */
page('rameswaram-temple-design', { title: 'Rameswaram: Temple design', type: 'path', parent: RM, media: 'corridor3',
  desc: `Five parts of the Ramanathaswamy Temple and what each connects to.`,
  path: ['rm-d-tirthas', 'rm-d-corridors', 'rm-d-donors', 'rm-d-towers', 'rm-d-linga'],
  meta: { 'dcterms:temporal': '1100 - 1800', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Ramanathaswamy Temple' },
  body: `<p>The temple is organized as a sequence: sea, wells, corridor, god. The wells divide sacred water into 22 baths, the corridors carry pilgrims and processions, donor portraits line the route, gateway towers face the town and the linga Rama is said to have installed stands at the center.</p><ol>
<li>${LK('rm-d-tirthas', 'The 22 wells and Agni Tirtham')}</li><li>${LK('rm-d-corridors', 'The corridors')}</li><li>${LK('rm-d-donors', 'Standing donor portraits')}</li><li>${LK('rm-d-towers', 'Gateway towers')}</li><li>${LK('rm-d-linga', "Rama's linga")}</li></ol>${src(rmSrc.bes, rmSrc.branfoot, rmSrc.heg)}` });
page('rm-d-tirthas', { title: 'Twenty-two tirthas (wells and tanks) and Agni Tirtham', parent: 'rameswaram-temple-design', media: 'rm-temple-inside', tags: ['wells', 'tirtha', 'tank', 'pilgrimage', 'coastal'],
  desc: `The sea bath and the 22 wells pilgrims pass through, in order, before entering the sanctum.`,
  meta: { Repository: 'In place at the Ramanathaswamy Temple, Rameswaram', 'Acc. No.': 'In situ', 'dcterms:temporal': '1600 - 2026', 'dcterms:date': 'Undated; in use today; most of the setting is 17th-18th c.', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Inside the temple walls; Agni Tirtham is the beach east of the temple', Material: 'Stone-lined wells and tanks; the sea' },
  body: `<x-embed src="widgets/wells.html" h="400" cap="Pour the wells in order, toward the sanctum. One note per well, in raga Mayamalavagowla."></x-embed>
<p>Julia Hegewald's work on sacred tanks, assigned for the Oct. 8 lecture, frames how the wells work. Bathing follows a fixed order. Pilgrims bathe first in the sea at Agni Tirtham, just east of the temple. Attendants then draw water from 22 wells and tanks inside the walls and pour it over each pilgrim, one well at a time, before the pilgrim enters the shrine.</p>
<p>The wells' names carry the sacred geography of north India south. Ganga, Yamuna and Gaya are all wells here, so the major rivers and pilgrimage places of the subcontinent appear on an island at its southern tip. One common order begins with Mahalakshmi and ends with Koti, the well whose water is used for the god's bath. Hegewald describes how a tank can stand in for a distant river; Rameswaram arranges a sequence of them. The pilgrim also receives the treatment the god receives inside. In the daily worship Burgess recorded, priests bathe the linga with water from the Koti well and with Ganges water brought from the north. One well is named Brahmahatya Vimochana, "release from the sin of killing a Brahmin," the sin the temple's founding story has Rama atoning for here.</p>
${unc(`Lists of the 22 wells differ in order and names.`)}
<x-widget type="carousel" items="beach,rm-temple-inside,rm-lakshmana-tank" cap="The sea at Agni Tirtham, the corridors that hold the wells and a tank outside the temple."></x-widget>
${conn(LK('rm-h-1883', '1883: the daily bath'), LK('rm-g-agni', 'Agni Tirtham'), XL('the-tank-and-varaha', 'Shore Temple: fresh water beside the sea'), LK('pu-d-snana', 'Puri: Snana Yatra'), LK('tour-water', 'Tour: Water and tanks'))}
<p class="srcs"><small>Sources: ${rmSrc.ritual}; ${rmSrc.heg}; ${rmSrc.hegsacred}; ${rmSrc.eck}; ${rmSrc.gaur}; ${rmSrc.bes}; ${rmSrc.setu}; ${rmSrc.sethuraman}.</small></p>` });
page('rm-d-corridors', { title: 'The corridors', parent: 'rameswaram-temple-design', media: 'rm-prakaram-gitakart', tags: ['corridor', 'setupati', 'pilgrimage'],
  desc: `Long pillared corridors built under the Setupatis carry pilgrims and processions toward the sanctum.`,
  meta: { 'dcterms:temporal': '1600 - 1795', 'dcterms:date': '17th-18th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Prakaras, Ramanathaswamy Temple' },
  body: `<x-embed src="widgets/corridor.html" h="380" cap="Walk the third corridor. The nadaswaram grows louder on approach."></x-embed><x-widget type="audio-inline" s="rec-nadaswaram" cap="The recording used in the corridor walk."></x-widget><p>The corridors are the temple's best-known feature. Painted ceilings, carved brackets and raised platforms run their full length. Saltykov drew a procession with elephants inside them in 1841, and in 1964 thousands of people sheltered in them from the cyclone. Built for the walk to the god, they also served as the island's storm shelter. Photographs from 2008 and 2011 show the pillars in bare grey stone, before the current yellow paint.</p><x-widget type="carousel" items="rm-prakaram-gitakart,rm-temple-inside,corridor3" cap="The corridors in 2011, around 2008 and in 2021, after repainting."></x-widget>${conn(LK('rm-h-1841', '1841'), LK('rm-h-1964', '1964'), LK('sk-d-tortoises', "Srikurmam's pillared walkway"))}${src(rmSrc.bes, rmSrc.branfoot, rmSrc.fergusson, 'Alexei Saltykov, lithograph, c. 1851, British Library', rmSrc.hindu64)}` });
page('rm-d-donors', { title: 'Standing donor portraits', parent: 'rameswaram-temple-design', media: 'rm-kilavan-setupati', tags: ['setupati', 'donor', 'corridor'],
  desc: `Setupati kings and donors in stone, worshipping along the pilgrims' route in the temple they paid for.`,
  meta: { Repository: 'In place at the Ramanathaswamy Temple, Rameswaram', 'Acc. No.': 'In situ', 'dcterms:temporal': '1600 - 1799', 'dcterms:date': '17th-18th century', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Corridors, Ramanathaswamy Temple', Material: 'Stone, painted' },
  body: `<x-widget type="carousel" items="rm-kilavan-setupati,rm-thirumalai-setupati,rm-vijayaraghunatha-setupati" tall="1" cap="Three Setupati portraits in the temple (Balajijagadesh, 2012, CC BY-SA 3.0)."></x-widget>
<p>In an Oct. 13 lecture, Professor Jinah Kim showed a Konark relief of King Narasimha I seated with his guru. Rameswaram offers a later version of the same idea. Stone kings and donors stand along the corridors with their palms joined. Bes and Branfoot identify many as donors connected to the Setupati kings who funded the corridors. Placed on the route to the sanctum, they remain permanent worshippers in their own temple. The paint is recent, renewed along with the corridor ceilings.</p>
<x-embed src="widgets/compare.html?a=rm-kilavan-setupati.jpg&b=rm-vijayaraghunatha-setupati.jpg&la=Kilavan&lb=Vijayaraghunatha&fit=1" h="400" cap="The same pose and gesture, two different kings."></x-embed>
<p>The kings are posed as pilgrims. In a temple where the visitor is bathed much as the god is, the patrons chose to be shown among the visitors.</p>

${conn(XL('c-1240-1260-king-narasimha-i-with-his-guru-1', 'Konark: Narasimha I with his guru'), LK('rm-h-setupatis', 'The Setupatis of Ramnad'))}
<p class="srcs"><small>Sources: ${rmSrc.bes}; ${rmSrc.branfoot}; ${rmSrc.gaur}; ${rmSrc.burgess}; ${rmSrc.fergusson}; Balajijagadesh, photographs of Setupati statues, Rameswaram, 2012, Wikimedia Commons, CC BY-SA 3.0.</small></p>` });
page('rm-d-towers', { title: 'Gateway towers', parent: 'rameswaram-temple-design', media: 'rm-temple-saral', tags: ['gopuram', 'shiva'],
  desc: `Painted gopurams mark the temple's gates. Salt drew one in 1809.`,
  meta: { 'dcterms:temporal': '1600 - 1800', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Gates, Ramanathaswamy Temple' },
  body: `<x-widget type="carousel" items="rm-temple-saral,rm-gopuram-tower,rm-corridor-night,rm-salt-1809" cap="Gateway towers at night, by day and in 1809."></x-widget><p>Tiered gateway towers, or gopurams, rise over the outer walls. Their painted plaster is renewed periodically, so the present colors are recent.</p>${conn(LK('rm-h-1809', '1809'), LK('sk-d-flagposts', "Srikurmam's gateway"))}${src(rmSrc.branfoot, rmSrc.valentia, rmSrc.salt)}` });
page('rm-d-linga', { title: "Rama's linga", parent: 'rameswaram-temple-design', media: 'rm-temple-mk3', tags: ['linga', 'shiva', 'ramayana'],
  desc: `At the center is the linga Rama is said to have installed to atone for killing Ravana.`,
  meta: { 'dcterms:temporal': '1100 - 1199', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Sanctum, Ramanathaswamy Temple' },
  body: `<x-media s="rm-temple-mk3" size="medium" cap="desc"></x-media><p>According to the Setu Mahatmya, Rama installed a linga here on his return from Lanka to atone for killing Ravana, who was a Brahmin. The sanctum image is in worship and is not photographed for publication; the Nandi bull above faces it. In the daily ritual Burgess recorded, the linga is bathed with well water and Ganges water, as the pilgrims are bathed outside. Eck notes that the temple kept its own rules for accepting Ganges water brought by pilgrims for this bath.</p>${conn(LK('rm-h-1883', '1883: the daily bath'), XL('a-herd-of-nandi-bulls-on-the-wall', 'Shore Temple: Nandi bulls'), LK('tour-ramayana', 'Tour: The Ramayana crossing'))}${src(rmSrc.setu, rmSrc.ritual, rmSrc.eck, rmSrc.gaur, rmSrc.tevaram)}` });

/* ---- Gallery tour ---- */
const RMTOUR = [
  ['rm-gemini11', 'Two seas, one coast', `Gemini 11 photographed the region in 1966. Rameswaram sits at the shallow strait between India and Sri Lanka; Trincomalee is on Sri Lanka's east coast, at right.`],
  ['rm-adams-bridge', 'The causeway', `The shoals pilgrims call Rama's bridge. The rulers of this coast took the title Setupati, "lord of the causeway."`],
  ['beach', 'The first bath', `Pilgrims begin with a bath in the sea at Agni Tirtham, just east of the temple, before the 22 wells inside.`],
  ['rm-floating-stone', 'A stone that floats', `Near Rama Tirtha, pilgrims are shown light stones that float, presented as samples of the stones used to build the bridge.`],
  ['rm-salt-1809', 'A traveler\'s view, 1809', `Henry Salt drew a gateway tower over walled courtyards, with an elephant crossing the forecourt.`],
  ['rm-saltykov-procession', 'A procession inside, 1841', `Elephants, musicians and dancers fill the corridors while a European visitor looks on.`],
  ['watercolor-1849', 'The colonnade, c. 1849', `A carved colonnade before modern repainting. One of the three painters, Ravanat Naik, was Indian.`],
  ['rm-temple-inside', 'Bare stone, c. 2008', `The corridors in grey stone, before the current yellow paint. The wells lie inside these walls.`],
  ['corridor3', 'The third corridor', `About 1,200 pillars, repainted. Hover over the image to find the ceiling, the brackets and the pilgrims at the far end.`],
  ['rm-kilavan-setupati', 'A king at prayer', `Kilavan Setupati, palms joined, stands on the pilgrims' route.`],
  ['rm-temple-mk3', 'Nandi', `Shiva's bull faces the sanctum where Rama's linga is kept.`],
  ['rm-temple-saral', 'The temple at night', `A gateway tower lit after dark. The temple remains a working pilgrimage center.`],
  ['rm-dhanushkodi-pano', 'After the storm', `Dhanushkodi, destroyed by the 1964 cyclone, when thousands sheltered in the temple corridors.`],
];
page('rameswaram-gallery-tour', { title: 'Rameswaram: Gallery tour', type: 'path', parent: RM, media: 'rm-temple-saral', path: RMTOUR.map((_, i) => 'rm-t' + String(i + 1).padStart(2, '0')),
  desc: `Thirteen images in order, with commentary at each stop.`,
  meta: { 'dcterms:temporal': '1809 - 2024', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<p>The tour moves through 13 images in order; use Continue at the bottom of each stop. Every image also carries the shared tags, so a reader can leave at any stop and follow a tag such as cyclone or setupati across the project.</p><x-widget type="gallery-grid" items="${RMTOUR.map((x) => x[0]).join(',')}"></x-widget>` });
RMTOUR.forEach(([m, t, c], i) => page('rm-t' + String(i + 1).padStart(2, '0'), { title: `${i + 1}. ${t}`, parent: 'rameswaram-gallery-tour', layout: 'media', media: m,
  desc: c, meta: { 'dcterms:temporal': window.MEDIA[m].temporal || '2020', 'dcterms:coverage': (window.MEDIA[m].coverage || COAST.rm).replace(/\s/g, ''), 'dcterms:spatial': window.MEDIA[m].spatial || 'Rameswaram' }, body: `<p>${c}</p>` }));

page('rameswaram-visual-glossary', { title: 'Rameswaram: Visual glossary', parent: RM, media: 'rm-floating-stone', desc: `Key terms for Rameswaram, each a tag with its images gathered under the definition.`,
  meta: { 'dcterms:temporal': '600 - 2020', 'dcterms:coverage': COAST.rm, 'dcterms:spatial': 'Rameswaram' },
  body: `<p>Each term is a tag page with a definition, and the widget gathers every image tagged with it. Diacritics appear once, here; titles and tags elsewhere use plain spellings so tags match across the project.</p><x-widget type="glossary" terms="tirtha,wells,tank,linga,shiva,corridor,gopuram,setupati,donor,ramayana,pilgrimage,cyclone,coastal,travellers-views"></x-widget>` });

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
  hindu14: `"Stamps on Arasavilli, Srikurmam Temples Released," <em>The Hindu</em>, December 30, 2014 [unverified; cited by Wikipedia]`,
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
};
page(SK, { title: 'Sri Kurmanatha Swamy Temple, Srikurmam', header: 'sk-vimana-side', layout: 'image-header',
  desc: `A temple to Vishnu as Kurma, the tortoise who held up the mountain at the churning of the ocean, on the old Kalinga coast of the Bay of Bengal.`,
  path: ['srikurmam-history', 'srikurmam-geography-and-water', 'srikurmam-gallery-tour', 'srikurmam-temple-design', 'srikurmam-visual-glossary'],
  tags: ['kurma', 'churning-of-the-ocean', 'vishnu', 'coastal', 'bay-of-bengal', 'eastern-ganga'],
  meta: { 'dcterms:temporal': '1077 - 1300', 'dcterms:date': 'Flourishing by the late 11th c.; inscriptions 11th-19th c.', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam, Srikakulam district, Andhra Pradesh (historical Kalinga)' },
  body: `${lede(`Srikurmam's god was renamed. The image now worshipped as Kurma, the tortoise avatar of Vishnu, was likely first worshipped as a Shaiva deity. Ramanuja's followers remembered finding it in Shaiva worship before the teacher declared it Kurma, and the temple's inscriptions still call the god Kurmeshvara, a name in the form usually given to Shiva. The change took hold under the Eastern Ganga king Anantavarman Chodaganga, in the late 11th and 12th centuries, when the shrine became a temple to Vishnu's tortoise.`)}
<p>In the same decades, Khmer sculptors carved Kurma at the base of the churning relief at Angkor Wat, around 1113-50, shown in a Nov. 17 lecture. Neither site copied the other. Each put a shared Puranic story to its own use: Angkor as a king's narrative relief, Srikurmam as a regional dynasty's renaming of a local stone god.</p>

<x-widget type="map" nodes="srikurmam-geography-and-water*" cap="Places tied to Srikurmam by the coast, its kings and its myth."></x-widget>
<h3>Explore</h3><x-widget type="cards" items="srikurmam-history,srikurmam-geography-and-water,srikurmam-gallery-tour,srikurmam-temple-design,srikurmam-visual-glossary"></x-widget>
<h3>Where to next?</h3>
<x-sail items="jagannatha-temple-puri|Sail north to Puri;konark-sun-temple|Sail north to Konark;shore-temple-mamallapuram|Sail south to Mamallapuram;${RM}|Sail south to Rameswaram;mt-trincomalee|Sail south to Trincomalee;prambanan-temple-java|Sail east to Java, then trek inland to Prambanan;monsoon-tigers|Back to the map|back"></x-sail>
${src(skSrc.mukherjee, skSrc.kumari, skSrc.hultzsch, skSrc.sastri, skSrc.kulke78, skSrc.sundaram, skSrc.naidu, skSrc.dc, skSrc.mannikka, rmSrc.bes)}` });

page('srikurmam-history', { title: 'Srikurmam: History', type: 'path', parent: SK, media: 'sk-inscribed-pillar',
  desc: `A timeline of the Srikurmam temple, from the Eastern Ganga kings to the Odia inscriptions identified in 2025.`,
  path: ['sk-h-chodaganga', 'sk-h-ramanuja', 'sk-h-angkor', 'sk-h-chalukya', 'sk-h-1281', 'sk-h-1463', 'sk-h-1990', 'sk-h-hudhud', 'sk-h-2017', 'sk-h-2025'],
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>Much of Srikurmam's history is carved into its pillars. G. Sudhakar Naidu counted 208 inscriptions, most in Telugu and Sanskrit, and two Odia records were identified in 2025. The timeline runs from Anantavarman Chodaganga to the present.</p>
<x-widget type="audio-inline" s="chant-srikurmam" cap="Tyagaraja's Telugu kriti to Rama, another of Vishnu's avatars, chosen as Vaishnava devotional music from the Telugu tradition."></x-widget>
<x-widget type="timeline" nodes="srikurmam-history*" cap="Srikurmam, 1077-2025."></x-widget>${src(skSrc.naidu, skSrc.sastri, skSrc.dc, skSrc.hultzsch, skSrc.mukherjee)}` });
page('sk-h-chodaganga', { title: '1077-1150: Anantavarman Chodaganga', parent: 'srikurmam-history', media: 'sk-vimana-cc0', tags: ['eastern-ganga', 'vishnu'],
  desc: `The Eastern Ganga king rules the Kalinga coast and repairs the Kurma temple.`,
  meta: { 'dcterms:temporal': '1077 - 1150', 'dcterms:date': 'r. c. 1077-1150 (other sources: 1078-1147)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-vimana-cc0" size="small" align="right" cap="desc"></x-media><p>Anantavarman Chodaganga was an Eastern Ganga king who ruled from about 1077 to 1150, with his kingdom running from the Ganges delta to the Godavari. He started building the Puri temple that stands today, with the first building phase dated to about 1136. According to Mukherjee, he "repaired the Kurma temple at Srikurmam." During his reign, the god at Srikurmam began to be worshipped as Kurma.</p><div class="clear"></div>${conn(XL('1077-1150-the-imperial-eastern-gangas-and-puri', 'Konark: the imperial Eastern Gangas'), LK('jagannatha-temple-puri', 'Puri'))}${src(skSrc.mukherjee, skSrc.naidu, skSrc.behera, skSrc.kulke81)}` });
page('sk-h-ramanuja', { title: 'c. 1100s: Ramanuja renames the god (tradition)', parent: 'srikurmam-history', media: 'sk-chakra-shankha', tags: ['vishnu', 'shiva'],
  desc: `Ramanuja's followers recount how he found the god worshipped as Shaiva and declared it Kurma.`,
  meta: { 'dcterms:temporal': '1100 - 1137', 'dcterms:date': 'Tradition; Ramanuja\'s traditional dates end in 1137', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-chakra-shankha" size="medium" cap="desc"></x-media><p>The Prapannamrita, a hagiography of Ramanuja, describes how he arrived at Srikurmam. In a summary penned by Prabhat Mukherjee, the presiding god was then worshipped "according to Smarta principles," as a Shaiva deity. Ramanuja refused to worship it and fasted until Kurma-Narayana appeared to him in a dream, after which he "cleared away the popular mistake." M. Krishna Kumari has written that Ramanuja's followers were the ones who were chiefly involved with establishing Vaishnava worship at the temple with Chodaganga's support.</p>${unc(`This account comes from Ramanuja's followers, not from an inscription.`)}${conn(LK('sk-h-chalukya', 'Kurmeshvara in the inscriptions'), LK('pu-h-sabara', 'Puri: a forest god made royal'))}${src(skSrc.mukherjee, skSrc.kumari, skSrc.sundaram)}` });
page('sk-h-angkor', { title: 'c. 1113-1150: The churning at Angkor Wat', parent: 'srikurmam-history', media: 'angkor', tags: ['churning-of-the-ocean', 'kurma'],
  desc: `Across the Bay of Bengal, Angkor Wat's east gallery receives the churning of the ocean, with Kurma at its base.`,
  meta: { 'dcterms:temporal': '1113 - 1150', 'dcterms:date': 'c. 1113-1150', 'dcterms:coverage': '13.4125,103.867', 'dcterms:spatial': 'Angkor Wat, Cambodia' },
  body: `<x-embed src="widgets/churn.html" h="380" cap="Drag to churn until the tortoise appears."></x-embed><p>We introduce this for the sake of comparison. Angkor's relief dates to roughly the same period as Srikurmam's Eastern Ganga phase. At Angkor the tortoise supports a king's carved epic. Meanwhile, at Srikurmam, the name Kurma was given to a local stone god.</p>${conn(LK('sk-d-kurma', 'The Kurma image'))}${src(skSrc.mannikka, 'Michael Gunther, "Vishnu Churning the Sea of Milk, Angkor Wat," photograph, Wikimedia Commons, CC BY-SA 4.0')}` });
page('sk-h-chalukya', { title: '1273-1318: Gifts to Kurmeshvara', parent: 'srikurmam-history', media: 'sk-pillar-b', tags: ['inscription', 'eastern-ganga'],
  desc: `Local chiefs under the Ganga kings give cows, ewes and gold to "the lord of Srikurma."`,
  meta: { 'dcterms:temporal': '1273 - 1318', 'dcterms:date': 'Saka 1195, 1199, 1231, 1240 (1273-1318 CE)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-pillar-b" size="medium" cap="desc"></x-media><p>Between 1273 and 1318, four gifts were recorded on the temple's pillars in inscriptions that E. Hultzsch later published. Per the inscriptions, which have since been transcribed, chiefs claiming descent from the Eastern Chalukya kings gave 25 cows and 52 ewes for lamp oil, 40 half-pagodas for offerings and a gold necklace "to the lord of Srikurma." Hultzsch, in his analysis, calls the building "the Vishnu temple of Kurmeshvara," a Vaishnava temple with a Shaiva-style name. He also notes that the pillars are a hard black stone that "successfully withstood the influence of the climate," which is why the inscriptions remain legible on a humid monsoon coast.</p>${conn(LK('sk-h-ramanuja', 'The renaming tradition'), LK('sk-d-inscriptions', 'Inscribed pillars'))}${src(skSrc.hultzsch)}` });
page('sk-h-1281', { title: "1281: Naraharitirtha's inscription", parent: 'srikurmam-history', media: 'sk-inscribed-pillar', tags: ['inscription', 'vishnu'],
  desc: `A Madhva teacher who appears to have governed Kalinga records defending Srikurmam and building a shrine.`,
  meta: { 'dcterms:temporal': '1281', 'dcterms:date': 'Saka 1203 (1281 CE)', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-inscribed-pillar" size="medium" cap="desc"></x-media><p>H. Krishna Sastri published this inscription in Epigraphia Indica. Naraharitirtha was one of Madhva's disciples. Most notably, his Vaishnava school differed from Ramanuja's, and he appears to have governed Kalinga for the Gangas. The inscription suggests that he defended Srikurmam against the Sabaras, the forest peoples of the inland hills, and built a shrine to Yogananda-Narasimha in front of the temple. The Sabaras also appear at ${LK('pu-h-sabara', 'Puri')}, in Jagannatha's origin legend.</p>${conn(LK('sk-d-inscriptions', 'Inscribed pillars'))}${src(skSrc.sastri, skSrc.naidu)}` });
page('sk-h-1463', { title: "1463: Kapilendra's Odia inscriptions", parent: 'srikurmam-history', media: 'sk-tank-mandapa', tags: ['inscription', 'tank'],
  desc: `Odia inscriptions of the Gajapati king Kapilendra are cut into pillars of the pavilion beside the tank.`,
  meta: { 'dcterms:temporal': '1463', 'dcterms:date': '34th regnal year of Kapilendra (1463 CE)', 'dcterms:coverage': '18.2695,84.0075', 'dcterms:spatial': 'Pavilion by the Shveta Pushkarini (approx.)' },
  body: `<x-media s="sk-tank-mandapa" size="medium" cap="desc"></x-media><p>One of the two records is dated to Kapilendra's 34th regnal year, 1463. Odia text from an Odia king in a predominantly Telugu temple marks a shifting political border.</p>${conn(LK('sk-d-tank', 'Shveta Pushkarini'), LK('jagannatha-temple-puri', 'Puri (Odisha)'))}${src(skSrc.dc)}` });
page('sk-h-1990', { title: '1990: Naidu counts 208 inscriptions', parent: 'srikurmam-history', media: 'sk-cc0-54', tags: ['inscription'],
  desc: `G. Sudhakar Naidu publishes the inscriptions of Srikakulam district, 208 of them at Srikurmam.`,
  meta: { 'dcterms:temporal': '1990', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-embed src="widgets/inscriptions.html" h="380" cap="208 + 2. Drag the year slider."></x-embed>${src(skSrc.naidu, skSrc.ramesan)}` });
page('sk-h-hudhud', { title: 'October 2014: Cyclone Hudhud', parent: 'srikurmam-history', media: 'sk-tortoises', tags: ['cyclone', 'kurma', 'bay-of-bengal'],
  desc: `Cyclone Hudhud damages the temple's star-tortoise enclosure.`,
  meta: { 'dcterms:temporal': '2014', 'dcterms:date': 'October 2014', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-tortoises" size="medium" cap="desc"></x-media><p>In October 2014, Cyclone Hudhud struck the north Andhra coast. A Times of India report the following year found that the storm had damaged the enclosure where the temple keeps its star tortoises. That said, the temple itself was not reported to have been damaged.</p>${conn(LK('rm-h-1964', 'Rameswaram: the 1964 cyclone'), LK('tour-monsoon', 'Tour: The monsoon and the storm'))}${src(skSrc.toi15)}` });
page('sk-h-2017', { title: 'By 2017: A garden of avatars', parent: 'srikurmam-history', media: 'sk-varaha', tags: ['vishnu', 'kurma'],
  desc: `Modern statues of Vishnu's ten avatars, Kurma among them, stand in the temple grounds.`,
  meta: { 'dcterms:temporal': '2017', 'dcterms:date': 'Photographed February 2017; installation date unknown', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Temple garden, Srikurmam' },
  body: `<x-widget type="carousel" items="sk-varaha,sk-matsya,sk-kurma-statue" cap="Varaha, Matsya and Kurma in the garden series (Rahmanuddin, 2017)."></x-widget><p>Photographs from 2017 show a garden series of the ten avatars, each on a plinth with a numbered Telugu label. Kurma is second. The series places the temple's god within Vishnu's full cycle of avatars.</p>${src(skSrc.rahman)}` });
page('sk-h-2025', { title: '2025: The first Odia records', parent: 'srikurmam-history', media: 'tank', tags: ['inscription'],
  desc: `Epigraphist Bishnu Mohan Adhikari identifies the two Kapilendra inscriptions.`,
  meta: { 'dcterms:temporal': '2025', 'dcterms:date': 'September 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="tank" size="medium" cap="desc"></x-media><p>The Deccan Chronicle reported the two records as the first Odia inscriptions found at the temple.</p>${src(skSrc.dc)}` });

page('srikurmam-geography-and-water', { title: 'Srikurmam: Geography and water', type: 'path', parent: SK, media: 'tank',
  desc: `The temple's place on the Kalinga coast, between rivers and the Bay of Bengal.`,
  path: ['sk-g-temple', 'sk-d-tank', 'sk-g-srikakulam', 'sk-g-kalingapatnam', 'sk-g-mukhalingam', 'sk-g-puri', 'sk-g-konark', 'sk-g-angkor'],
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikakulam coast, Andhra Pradesh' },
  body: `<p>Srikurmam lies near the coast of Srikakulam district, at the southern edge of historical Kalinga. The Nagavali and Vamsadhara rivers reach the Bay of Bengal nearby, and the old port of Kalingapatnam sits at the Vamsadhara's mouth. Inland, Mukhalingam is often identified with the early Eastern Ganga capital. Puri and Konark, both Eastern Ganga temples, lie up the coast.</p><x-widget type="map" nodes="srikurmam-geography-and-water*" cap="Points tied to Srikurmam by coast, rivers and kings. Positions marked approx. are approximate."></x-widget>${src(skSrc.naidu, skSrc.behera, skSrc.donaldson, skSrc.aiis, skSrc.dc, skSrc.tripati)}` });
page('sk-g-temple', { title: 'The temple', parent: 'srikurmam-geography-and-water', media: 'sk-entrance', tags: ['pilgrimage'], desc: `The Sri Kurmanatha Swamy Temple.`, meta: { 'dcterms:temporal': '1077 - 1300', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' }, body: `<x-media s="sk-entrance" size="medium" cap="desc"></x-media>${src(skSrc.aiis, skSrc.hultzsch)}` });
page('sk-g-srikakulam', { title: 'Srikakulam and the Nagavali', parent: 'srikurmam-geography-and-water', media: 'sk-vimana-c', tags: ['coastal'], desc: `The district town on the Nagavali river, recorded in older sources as Chicacole.`, meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': '18.2960,83.8960', 'dcterms:spatial': 'Srikakulam (approx.)' }, body: `<x-media s="sk-vimana-c" size="medium" cap="title"></x-media><p>Hultzsch and Krishna Sastri both locate Srikurmam "near Chicacole," the colonial name for Srikakulam.</p>${src(skSrc.hultzsch, skSrc.naidu)}` });
page('sk-g-kalingapatnam', { title: 'Kalingapatnam', parent: 'srikurmam-geography-and-water', media: 'sk-kalingapatnam', tags: ['coastal', 'bay-of-bengal'], desc: `An old port at the mouth of the Vamsadhara, facing the Bay of Bengal.`, meta: { 'dcterms:temporal': '100 - 1800', 'dcterms:coverage': '18.3330,84.1170', 'dcterms:spatial': 'Kalingapatnam (approx.)' }, body: `<x-media s="sk-kalingapatnam" size="medium" cap="desc"></x-media><p>The Kalinga coast faces Southeast Asia across the Bay of Bengal. Sila Tripati surveys the archaeology of its early ports. At Kalingapatnam, the brick remains of a Buddhist stupa, now protected by the Archaeological Survey of India, survive from the port's earlier life.</p>${src(skSrc.tripati)}` });
page('sk-g-mukhalingam', { title: 'Mukhalingam', parent: 'srikurmam-geography-and-water', media: 'sk-outer-wall', tags: ['eastern-ganga'], desc: `Often identified with Kalinganagara, the early Eastern Ganga capital.`, meta: { 'dcterms:temporal': '700 - 1100', 'dcterms:coverage': '18.5860,83.9620', 'dcterms:spatial': 'Mukhalingam (approx.)' }, body: `<x-media s="sk-outer-wall" size="medium" cap="title"></x-media><p>The early Eastern Gangas built Shiva temples at Mukhalingam, the Shaiva setting in which Srikurmam's earlier worship would have fit.</p>${src(skSrc.donaldson)}` });
page('sk-g-puri', { title: 'Puri (up the coast)', parent: 'srikurmam-geography-and-water', media: 'pu-temple-night', tags: ['eastern-ganga', 'coastal'], desc: `Jagannatha's temple, begun by the same Eastern Ganga king.`, meta: { 'dcterms:temporal': '1135 - 1230', 'dcterms:coverage': '19.8047,85.8183', 'dcterms:spatial': 'Puri, Odisha' }, body: `<x-media s="pu-temple-night" size="medium" cap="title"></x-media><p>See ${LK('jagannatha-temple-puri', 'Jagannatha Temple, Puri')}.</p>${src(skSrc.kulke78)}` });
page('sk-g-konark', { title: 'Konark (up the coast)', parent: 'srikurmam-geography-and-water', media: 'pu-aruna-pillar', tags: ['eastern-ganga', 'coastal'], desc: `The Eastern Ganga Sun Temple, covered in the team's Konark entry.`, meta: { 'dcterms:temporal': '1238 - 1264', 'dcterms:coverage': '19.887444,86.094596', 'dcterms:spatial': 'Konark, Odisha' }, body: `<x-media s="pu-aruna-pillar" size="small" align="right" cap="title"></x-media><p>${XL('konark-sun-temple')}. Konark's Aruna pillar now stands before the temple gate at Puri.</p><div class="clear"></div>${src(skSrc.behera)}` });
page('sk-g-angkor', { title: 'Angkor Wat (across the Bay)', parent: 'srikurmam-geography-and-water', media: 'angkor-kurma', tags: ['churning-of-the-ocean', 'kurma'], desc: `The churning relief with Kurma, shown in the Nov. 17 lecture.`, meta: { 'dcterms:temporal': '1113 - 1150', 'dcterms:coverage': '13.4125,103.867', 'dcterms:spatial': 'Angkor Wat, Cambodia' }, body: `<x-media s="angkor-kurma" size="medium" cap="title"></x-media>${conn(LK('sk-h-angkor', 'History: the churning at Angkor'))}${src(skSrc.mannikka)}` });

page('srikurmam-temple-design', { title: 'Srikurmam: Temple design', type: 'path', parent: SK, media: 'sk-cc0-42',
  desc: `Six features of the Srikurmam temple and what each connects to.`,
  path: ['sk-d-kurma', 'sk-d-flagposts', 'sk-d-inscriptions', 'sk-d-paintings', 'sk-d-tortoises', 'sk-d-tank'],
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>Six features of the temple, each recording a layer of its Vaishnava identity.</p><ol><li>${LK('sk-d-kurma', 'The Kurma image')}</li><li>${LK('sk-d-flagposts', 'Two flag posts and a west-facing god')}</li><li>${LK('sk-d-inscriptions', 'Inscribed pillars')}</li><li>${LK('sk-d-paintings', 'Wall paintings')}</li><li>${LK('sk-d-tortoises', 'Pillared walkway and living tortoises')}</li><li>${LK('sk-d-tank', 'Shveta Pushkarini')}</li></ol>${src(skSrc.naidu, skSrc.aiis, skSrc.gnsub)}` });
page('sk-d-kurma', { title: 'The Kurma image', parent: 'srikurmam-temple-design', media: 'sk-kurma-statue', tags: ['kurma', 'vishnu', 'churning-of-the-ocean'],
  desc: `Vishnu as the tortoise who supported the mountain at the churning of the ocean, still in worship in the sanctum.`,
  meta: { Repository: 'In place at the Sri Kurmanatha Swamy Temple (in worship)', 'Acc. No.': 'In situ', 'dcterms:temporal': '1077 - 1300', 'dcterms:date': 'Undated (in worship); temple flourishing by late 11th c.', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Sanctum, Srikurmam', Material: 'Black stone (reported)' },
  body: `<x-embed src="widgets/churn.html" h="360" cap="The churning at Angkor Wat. Drag to churn."></x-embed>
<p>In a Nov. 17 lecture, Professor Kim showed the churning relief at Angkor Wat, where Vishnu as a tortoise supports Mount Mandara. At Srikurmam the tortoise is the god in the sanctum. The image is in worship and no openly licensed photograph of it was found. News reports describe it as a black stone in three parts, a head facing west, a body and a tail, about two and a half feet long and covered in sandalwood paste.</p>
<p>That description suggests a sacred stone later read as a tortoise rather than a carved figure of Vishnu. Naming the stone Kurma brought it into the Vaishnava fold without replacing it. The tortoise suited the purpose: it is tied to water, the animal itself is cared for at the temple, and in the Puranas it is Vishnu.</p>
<x-embed src="widgets/compare.html?a=angkor-kurma.jpg&b=sk-kurma-statue.jpg&la=Angkor%20Wat&lb=Srikurmam%2C%20modern&fit=1" h="380" cap="Two ways to show Kurma: a whole tortoise at Angkor, and a god and tortoise in one body in a modern Srikurmam statue."></x-embed>
${unc(`The description of the sanctum stone comes from news reports.`)}
${conn(LK('sk-h-ramanuja', 'The renaming tradition'), LK('sk-h-angkor', 'Angkor Wat'), LK('sk-d-tortoises', 'Living tortoises'))}
<p class="srcs"><small>Sources: ${skSrc.mukherjee}; ${skSrc.hultzsch}; ${skSrc.kumari}; ${skSrc.naidu}; ${skSrc.aiis}; ${skSrc.mannikka}; ${skSrc.kulke78}; ${skSrc.rahman}.</small></p>` });
page('sk-d-flagposts', { title: 'Two flag posts and a west-facing god', parent: 'srikurmam-temple-design', media: 'sk-dhvaja-court', tags: ['flag-post', 'vishnu'],
  desc: `Temple tradition holds that the image faces west and that a second flag post was raised to match.`,
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-embed src="widgets/sun.html" h="300" cap="Drag the sun to the west. Schematic."></x-embed><x-media s="sk-dhvaja-court" size="medium" cap="desc"></x-media><p>Most South Indian temples face east, toward the sunrise. At Srikurmam the image is said to face west, consistent with news reports on the sanctum stone, and the temple has a second flag post on its west side. A god misaligned with his own building fits a deity identified after the building already stood.</p>${conn(XL('shore-temple-mamallapuram', 'Shore Temple: a tower facing the sea'))}${src(skSrc.aiis, skSrc.gnsub)}` });
page('sk-d-inscriptions', { title: 'Inscribed pillars', parent: 'srikurmam-temple-design', media: 'sk-inscribed-pillar', tags: ['inscription', 'eastern-ganga'],
  desc: `The pillars record the temple's history in Telugu, Sanskrit and, since 2025, Odia.`,
  meta: { 'dcterms:temporal': '1077 - 1463', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-media s="sk-inscribed-pillar" size="full" cap="desc"></x-media><p>In 1898 Hultzsch noted that the pillars are a hard black stone that has "withstood the influence of the climate," which explains why the inscriptions remain legible on a coast soaked each monsoon. The name Kurmeshvara survives in these records.</p><x-widget type="carousel" items="sk-cc0-54,sk-cc0-18,sk-pillar-reliefs" cap="Pillars across the temple."></x-widget>${conn(LK('sk-h-chalukya', '1273-1318'), LK('sk-h-1281', '1281'), LK('sk-h-1463', '1463'), XL('konark-sun-temple', 'Konark copper plates'))}${src(skSrc.hultzsch, skSrc.naidu, skSrc.sastri, skSrc.dc, skSrc.ramesan)}` });
page('sk-d-paintings', { title: 'Wall paintings', parent: 'srikurmam-temple-design', media: 'mural', tags: ['vishnu'],
  desc: `Paintings of Hindu stories cover parts of the corridors, including Krishna on the serpent Kaliya.`,
  meta: { 'dcterms:temporal': '1600 - 1900', 'dcterms:date': 'Undated; style attributions differ', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Corridors, Srikurmam' },
  body: `<x-widget type="carousel" items="mural,sk-chakra-shankha" cap="Krishna on Kaliya, and Vishnu's discus and conch."></x-widget><p>Kaliya was a serpent who poisoned the Yamuna until Krishna danced on his hoods, so the wall paintings also return to water. They add another Vaishnava layer to the temple's surfaces.</p>${unc(`The murals are undated, and writers disagree on their style.`)}${conn(XL('serpents-sea-monsters-and-the-nine-planets', 'Konark: serpents and water spirits'))}${src(skSrc.pathy, skSrc.hindu14, skSrc.gnsub)}` });
page('sk-d-tortoises', { title: 'Pillared walkway and living tortoises', parent: 'srikurmam-temple-design', media: 'sk-tortoises', tags: ['kurma', 'corridor'],
  desc: `A carved pillared walkway around the shrine, and an enclosure of live tortoises.`,
  meta: { 'dcterms:temporal': '2021', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<x-widget type="carousel" items="sk-cc0-42,sk-corridor-a,sk-pillar-a,sk-tortoises" cap="The walkway and its pillars, and the tortoise enclosure."></x-widget><p>The temple keeps live star tortoises in its grounds. The animal is cared for in the god's house, which suggests the tortoise carried meaning here beyond its role in Sanskrit texts.</p>${conn(LK('rm-d-corridors', 'Rameswaram corridors'), LK('sk-h-hudhud', 'Cyclone Hudhud'))}${src(skSrc.gnsub, skSrc.toi15)}` });
page('sk-d-tank', { title: 'Shveta Pushkarini (temple tank)', parent: 'srikurmam-temple-design', media: 'tank', tags: ['tank', 'tirtha', 'inscription', 'kurma'],
  desc: `The tank Vishnu is said to have cut with his discus, with Odia inscriptions of 1463 on its pavilion.`,
  meta: { Repository: 'In place at the Sri Kurmanatha Swamy Temple', 'Acc. No.': 'In situ', 'dcterms:temporal': '1463', 'dcterms:date': 'Tank undated; pavilion inscriptions 1463', 'dcterms:coverage': '18.2695,84.0075', 'dcterms:spatial': 'Shveta Pushkarini, Srikurmam (approx.)', Material: 'Stone-lined tank' },
  body: `<x-embed src="widgets/discus.html" h="360" cap="The legend, in two parts."></x-embed>
<p>The tank at the Modhera sun temple, shown in the Oct. 8 lecture, offers a comparison. Srikurmam's tank carries its own Kurma legend: Vishnu cuts the lake with his discus to cure King Shveta, then appears to him as Kurma. A later tradition holds that bones placed in the tank turn into tortoises. In 1463 an Odia king had inscriptions cut into the pillars of its pavilion.</p>
<p>The legend attaches a body of water to Vishnu, the same move that renamed the temple's god.</p>
<x-widget type="carousel" items="tank,sk-pushkarini-b,sk-pushkarini-c,sk-tank-mandapa" cap="The tank from several banks, and the pavilion."></x-widget>

${conn(LK('rm-d-tirthas', 'Rameswaram: the 22 wells'), XL('the-tank-and-varaha', 'Shore Temple: the tank and Varaha'), LK('pu-g-narendra', 'Puri: Narendra tank'), LK('tour-water', 'Tour: Water and tanks'))}
<p class="srcs"><small>Sources: ${skSrc.dc}; ${skSrc.naidu}; ${skSrc.aiis}; ${rmSrc.heg}; ${skSrc.sastri}.</small></p>` });

const SKTOUR = [
  ['sk-entrance', 'The gateway', `The temple gateway at the end of a market street.`],
  ['vimana', 'The tower and the flag post', `The tower over the sanctum, with a tall flag post beside it.`],
  ['sk-dhvaja-court', 'A flag post on its base', `Tradition holds that there are two, east and west.`],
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
page('srikurmam-gallery-tour', { title: 'Srikurmam: Gallery tour', type: 'path', parent: SK, media: 'sk-entrance', path: SKTOUR.map((_, i) => 'sk-t' + String(i + 1).padStart(2, '0')), desc: `Fourteen images in order, with commentary at each stop.`,
  meta: { 'dcterms:temporal': '1113 - 2021', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>The tour moves through 14 images in order. A reader can also leave at any stop and follow a tag.</p><x-widget type="gallery-grid" items="${SKTOUR.map((x) => x[0]).join(',')}"></x-widget>` });
SKTOUR.forEach(([m, t, c], i) => page('sk-t' + String(i + 1).padStart(2, '0'), { title: `${i + 1}. ${t}`, parent: 'srikurmam-gallery-tour', layout: 'media', media: m, desc: c,
  meta: { 'dcterms:temporal': window.MEDIA[m].temporal || '2021', 'dcterms:coverage': (window.MEDIA[m].coverage || COAST.sk).replace(/\s/g, ''), 'dcterms:spatial': window.MEDIA[m].spatial || 'Srikurmam' }, body: `<p>${c}</p>` }));
page('srikurmam-visual-glossary', { title: 'Srikurmam: Visual glossary', parent: SK, media: 'sk-kurma-statue', desc: `Key terms for Srikurmam, each a tag with its images.`,
  meta: { 'dcterms:temporal': '1077 - 2025', 'dcterms:coverage': COAST.sk, 'dcterms:spatial': 'Srikurmam' },
  body: `<p>Each term is a tag page with a definition, and the widget gathers every image tagged with it.</p><x-widget type="glossary" terms="kurma,churning-of-the-ocean,vishnu,shiva,vimana,flag-post,inscription,eastern-ganga,tank,tirtha,corridor,coastal,bay-of-bengal"></x-widget>` });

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
