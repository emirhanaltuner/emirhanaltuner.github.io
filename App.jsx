// App — SPA state machine + project data. Routes: home / projects / detail / about / contact.
// On the live site each route has its own address (/projects/<slug>/ …) — see URL routing.
// `selected: false` keeps a project out of the "selected" (all) view but still lists it
// under its discipline filters (scenography / production / communication design / research).
const PROJECTS = [
  { id: "translated", title: "Translated into Socialism", year: "2024",
    selected: false,
    tags: "Scenography, Production, Communication Design",
    location: "Salt Galata, Istanbul, Turkey",
    disciplines: "scenography, production, visual communication",
    links: [{ label: "// saltonline.org", href: "https://saltonline.org" },
            { label: "// lumbardhi.org", href: "https://lumbardhi.org" }],
    text: "<em>Translated into Socialism</em> presents the little-known history of the Turkish-speaking community in Yugoslavia, more precisely, in Kosovo and Macedonia. It explores how, in a multinational social context, a Turkish identity was affirmed and transformed under socialist ideology.",
    body: [
      "<em>Translated into Socialism</em> presents the little-known history of the Turkish-speaking community in Yugoslavia, more precisely, in Kosovo and Macedonia. It explores how, in a multinational social context, a Turkish identity was affirmed and transformed under socialist ideology.",
    ] },
  { id: "forward-march", title: "Forward, March!", year: "2019",
    tags: "Scenography, Production", location: "Salt Beyoğlu, Istanbul, Turkey",
    disciplines: "scenography, production",
    links: [{ label: "// saltonline.org", href: "https://saltonline.org" },
            { label: "// Google Arts and Culture", href: "https://artsandculture.google.com" }],
    body: [
      "Conducting a collaborative research since 2012, Maria Andersson and Nancy Atakan study Turkey's integration of Swedish physical culture practices as part of the modernization efforts in the early 20th century. Investigating the adaptation of gymnastics techniques and folkloric elements, the artists unfold narratives on Selim Sırrı Tarcan, the founder of physical education and the Olympics Committee in Turkey, as well as on the accomplishments of his daughters.",
      "Wooden bars, used by athletes for various warm-up exercises and performances, serve as the base for the exhibition furniture; canvas prints of the main text, drawings by artists, and videos displayed on different types of screens are placed on scaled versions of these wooden bars.",
      "The adaptation of Maria Andersson's work <em>Anthem</em> as an interactive book format is also installed in a circular arrangement on the columns.",
      "In this context, the Forum at Salt Beyoğlu is transformed into a gymnasium, incorporating dashed lines on both the floor and surrounding walls, alongside wooden stretching bars and hanging rings. As soon as visitors step into the structure, they find themselves in the gymnasium and hear the Youth Anthem coming from the nearest video piece.",
    ],
    // ── Composed grid (the showcase). Edit these numbers, or use the Tweaks panel
    //    Edit mode to drag/resize blocks live, then “Copy layout” back into here.
    layout: [
      { id: "img1", type: "image", w: 820, x: 1, y: 1, ratio: "3/2" },
      { id: "txt1", type: "text", w: 400, x: 9, y: 5, body: [
        "Conducting a collaborative research since 2012, Maria Andersson and Nancy Atakan study Turkey’s integration of Swedish physical culture practices as part of the modernization efforts in the early 20th century. Investigating the adaptation of gymnastics techniques and folkloric elements, the artists unfold narratives on Selim Sırrı Tarcan, the founder of physical education and the Olympics Committee in Turkey, as well as on the accomplishments of his daughters.",
      ] },
      { id: "img2", type: "image", w: 440, x: 2, y: 17, ratio: "2/3" },
      { id: "txt2", type: "text", w: 520, x: 7, y: 19, body: [
        "Wooden bars, used by athletes for various warm-up exercises and performances, serve as the base for the exhibition furniture; canvas prints of the main text, drawings by artists, and videos displayed on different types of screens are placed on scaled versions of these wooden bars.",
      ] },
      { id: "img3", type: "image", w: 940, x: 3, y: 36, ratio: "16/9" },
      { id: "txt3", type: "text", w: 400, x: 1, y: 52, body: [
        "The adaptation of Maria Andersson's work <em>Anthem</em> as an interactive book format is also installed in a circular arrangement on the columns.",
      ] },
      { id: "img4", type: "image", w: 600, x: 6, y: 53, ratio: "1/1" },
      { id: "txt4", type: "text", w: 620, x: 2, y: 72, body: [
        "In this context, the Forum at Salt Beyoğlu is transformed into a gymnasium, incorporating dashed lines on both the floor and surrounding walls, alongside wooden stretching bars and hanging rings. As soon as visitors step into the structure, they find themselves in the gymnasium and hear the Youth Anthem coming from the nearest video piece.",
      ] },
      { id: "img5", type: "image", w: 1100, x: 2, y: 84, ratio: "21/9" },
    ] },
  { id: "designers-note", title: "Designer's Note", year: "2024",
    selected: false,
    tags: "Scenography, Production", location: "Theatre, Berlin",
    disciplines: "scenography, production", links: [],
    text: "A staged essay on the role of the designer in collaborative theatre-making." },
  { id: "notes-on-air", title: "Notes on Air", year: "2024",
    tags: "Scenography, Production", location: "Radio commission",
    disciplines: "production", links: [],
    text: "A sound-led production exploring atmosphere as material.",
    // Layout reconstructed from the project's saved images after a localStorage wipe.
    layout: [
      { id: "bmpx1qqql", type: "image", w: 900, x: 2, y: 1,  ratio: "3/2" },
      { id: "bmpx1s6x7", type: "image", w: 520, x: 12, y: 30, ratio: "3/2" },
      { id: "bmpx1slnu", type: "image", w: 440, x: 3,  y: 34, ratio: "2/3" },
      { id: "bmpx1ztbi", type: "image", w: 940, x: 3,  y: 68, ratio: "3/2" },
      { id: "bmpx2003b", type: "image", w: 600, x: 8,  y: 98, ratio: "3/2" },
    ] },
  { id: "pnemo", title: "Pnemo", year: "2024",
    selected: false,
    tags: "Program", location: "Research residency",
    disciplines: "program", links: [],
    text: "An ongoing research project on breath, space, and presence." },
  { id: "let-us-go", title: "Let Us Go Back to the Beginning", year: "2024",
    selected: false,
    tags: "Scenography, Production, Communication Design", location: "Festival, Skopje",
    disciplines: "scenography, production, communication design", links: [],
    text: "A scenographic return to origins, staged across a former industrial site." },
  { id: "three-seas", title: "In the Realm of Three Inland Seas", year: "2023",
    selected: false,
    tags: "Scenography, Production", location: "Touring production",
    disciplines: "scenography, production", links: [],
    text: "A touring production mapping three landlocked seas as dramaturgical space." },
  { id: "no-records", title: "No Further Records", year: "2023",
    tags: "Scenography, Production, Communication Design", location: "Archive installation",
    disciplines: "scenography, production, communication design", links: [],
    text: "An installation on the limits of the archive and what escapes the record." },
  { id: "one-and-many", title: "One and the Many", year: "2016",
    tags: "Scenography", location: "", disciplines: "scenography", links: [] },
  { id: "90s-onstage", title: "The 90s Onstage", year: "2022",
    tags: "Scenography", location: "", disciplines: "", links: [] },
  { id: "trash", title: "Trash", year: "2026",
    tags: "Program", location: "", disciplines: "program", links: [] },
  { id: "little-did-they-know", title: "The 90s Onstage #2", year: "2021",
    tags: "Scenography", location: "", disciplines: "scenography", links: [] },

  // ── Additional works — kept out of "selected", listed under their discipline filters
  { id: "breaking-dam", title: "Breaking Through a Dam", year: "2026", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "subsoil", title: "Subsoil", year: "2026", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "epipe", title: "Epipe", year: "2026", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "tapestry-studio", title: "We've Been at the Tapestry Studio Since the 90s", year: "2025", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "dark-world", title: "Dark World", year: "2025",
    tags: "Scenography, Production, Communication Design", location: "", disciplines: "scenography, production, communication design", links: [],
    // Layout reconstructed from the project's saved images after a localStorage wipe.
    // Block ids match the persisted image-slot keys so each image reloads in place.
    layout: [
      { id: "bmpwpeqrn", type: "image", w: 520,  x: 1,  y: 1,   ratio: "3/4" },
      { id: "bmpwrp7dt", type: "image", w: 560,  x: 13, y: 6,   ratio: "4/3" },
      { id: "bmpws0fns", type: "image", w: 940,  x: 3,  y: 38,  ratio: "4/3" },
      { id: "bmpws0ov3", type: "image", w: 480,  x: 2,  y: 72,  ratio: "4/3" },
      { id: "bmpws245c", type: "image", w: 520,  x: 12, y: 76,  ratio: "4/3" },
      { id: "bmpws3mnt", type: "image", w: 1100, x: 2,  y: 100, ratio: "4/3" },
      { id: "bmpws7xjz", type: "image", w: 600,  x: 4,  y: 140, ratio: "3/2" },
      { id: "bmpws8kev", type: "image", w: 440,  x: 14, y: 144, ratio: "2/3" },
    ] },
  { id: "anatolian-plant", title: "Anatolian Plant Legacy", year: "2025", selected: false,
    tags: "Scenography, Production, Communication Design", location: "", disciplines: "scenography, production, communication design", links: [] },
  { id: "foodprint", title: "Foodprint", year: "2022", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "production", links: [] },
  { id: "into-unknown", title: "Into the Unknown", year: "2022",
    tags: "Scenography, Production, Communication Design", location: "", disciplines: "scenography, production, communication design", links: [] },
  { id: "sequential-v", title: "The Sequential V", year: "2022", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "skin-body-i", title: "The Skin, Body, and I", year: "2021", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "sequential-iv", title: "The Sequential IV", year: "2021", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "climavore", title: "Climavore: Seasons Made to Drift", year: "2021",
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "sequential-iii", title: "The Sequential III", year: "2021", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "sequential-ii", title: "The Sequential II", year: "2021", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "sequential-i", title: "The Sequential I", year: "2021", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "philistine", title: "And Therefore A Philistine - Basma Alsharif", year: "2020", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "bauhaus-imaginista", title: "bauhaus imaginista", year: "2020", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "blissful-souvenirs", title: "Our Blissful Souvenirs", year: "2019", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },
  { id: "mihri", title: "Mihri: A Migrant Painter of Modern Times", year: "2019", selected: false,
    tags: "Scenography, Production", location: "", disciplines: "scenography, production", links: [] },

  // ── Online works — listed under the "online" filter
  { id: "psm-association", title: "Painting and Sculpture Museums Association", year: "2022", selected: false,
    tags: "Online", location: "", disciplines: "online", links: [] },
  { id: "salt-panorama", title: "Salt Panorama", year: "2022", selected: false,
    tags: "Online", location: "", disciplines: "online", links: [] },
  { id: "exhausted", title: "Exhausted", year: "2021", selected: false,
    tags: "Online", location: "", disciplines: "online", links: [] },
  { id: "home-section", title: "Home-Section", year: "2020", selected: false,
    tags: "Online", location: "", disciplines: "online", links: [] },
  { id: "woman-patrons", title: "Map of Woman Patrons' Structures in Ottoman Istanbul", year: "2020", selected: false,
    tags: "Online", location: "", disciplines: "online", links: [] },
];

// ── Info pages (About / Contact) ──────────────────────────────────────────────────────────────────
// Rendered through the SAME editable block grid as project detail pages (InfoGrid.jsx).
// These defaults SEED the grid; once the author edits, the layout persists to
// atelier-content.state.json under layouts["about"] / layouts["contact"] exactly like
// a project. They are intentionally NOT part of PROJECTS so they stay out of the
// Projects ledger, filters and homepage.
const INFO_PAGES = [
  { id: "about", title: "About", isInfo: true,
    layout: [
      { id: "bio", type: "text", w: 720, x: 1, y: 1, fontSize: 17, lineHeight: 1.72, body: [
        "Emirhan Altuner is an Istanbul-based exhibition designer, scenographer and researcher with ten years of experience in cultural institutions. He is the Spatial Design and Production Manager at SALT, where he has been actively involved for the research, design, production, and installation since 2016. Working across both archival material and contemporary art, he develops spatial narratives through temporary structures, graphic systems, and adaptive reuse.",
        "Alongside his design practice, he initiated <a data-goto=\"trash\" class=\"bio-link\"><em>Trash</em></a> in 2026, the program built from exhibition remnants accumulated over fifteen years of SALT's history, accompanied by a series of talks and workshops. The project extends his ongoing interest in alternative modes of circulating knowledge and material resources generated through exhibition-making.",
        "Holding both bachelor's and master's degrees from the Istanbul Technical University (ITU), Faculty of Architecture, his master's thesis, <a href=\"https://polen.itu.edu.tr/entities/publication/75868eb8-5ed8-4986-8a39-23e14ae14ccb\" target=\"_blank\" rel=\"noopener\"><em>Aurama: A Kind of Optic Assistant in the Fiction-Space</em></a>, explores the physical and conceptual production of fictive spaces through film, theater, exhibition, and scenography from cinematographic and theoretical perspectives. He has been teaching at the Architectural Drawing Studio at Istanbul Bilgi University since 2023.",
        "He was recognized as one of Turkey's Young Architects Under 40 by <a href=\"https://thecircle-o.com/en/gemss23\" target=\"_blank\" rel=\"noopener\">The Circle</a> in 2023.",
      ] },
      { id: "awards", type: "text", w: 720, x: 1, y: 26, fontSize: 15, lineHeight: 1.7, body: [
        "<strong style=\"letter-spacing:.1em\">AWARDS AND RECOGNITIONS</strong>",
        "<strong>2023 · The Circle, Istanbul</strong>\nGEMSS: Emerging Architects Selection and Exhibition. Selected as one of ten architects under 40 and exhibited in The Circle space from December 2023 to March 2024.",
        "<strong>2015 · Istanbul Association of Architects in Private Practice</strong>\nS.O.S. Haydarpaşa Competition — Honorable Mention for project <em>Re-Time</em> [with Pelin Arabacıoğlu].",
        "<strong>2015 · LIXIL Foundation, Japan</strong>\n5th International University Architectural Competition / First Phase — 3rd Prize for project <em>Hanged, A House for Enjoying the Harsh Cold</em> [with Gumwörk].",
        "<strong>2014 · Architecture Education Association, Turkey</strong>\nProject Awards for Architecture Students — Jury's Special Award for project <em>Valley</em>.",
      ] },
    ] },
  { id: "contact", title: "Contact", isInfo: true,
    layout: [
      { id: "intro", type: "text", w: 620, x: 1, y: 1, fontSize: 17, lineHeight: 1.72, body: [
        "For project enquiries, collaborations, or just to say hello:",
        "<a href=\"mailto:emirhanaltuner@gmail.com\">emirhanaltuner@gmail.com</a>",
        "Also available on <a href=\"https://www.instagram.com/emirhanaltuner/\" target=\"_blank\" rel=\"noopener\">Instagram</a> and <a href=\"https://tr.linkedin.com/in/emirhan-altuner-29077465\" target=\"_blank\" rel=\"noopener\">LinkedIn</a>.",
      ] },
    ] },
];

// ── Durable content store ────────────────────────────────────────────────────
// Every author edit — per-project layouts, in-place header edits, the "selected"
// flag, and the draft/publish flag — persists to a PROJECT FILE sidecar
// (atelier-content.state.json) using the SAME bridge the images use:
//   • read with fetch()              → works anywhere the HTML + sidecar travel
//                                       together (share links, downloaded zips,
//                                       a copy moved to another folder/computer)
//   • write via window.omelette.writeFile → persists into the project itself
// localStorage is kept only as an offline cache so edits still show if the page
// is opened with no sidecar reachable. The sidecar is the source of truth, so
// moving the file or switching browsers no longer loses layouts or text.
const CONTENT_FILE = "atelier-content.state.json";
const LS_CACHE = "atelier:content:v1";
const SECTIONS = ["layouts", "headers", "selected", "published", "projects", "homePinned", "homeTitleColors", "filterOrder"];

function blankContent() { return { layouts: {}, headers: {}, selected: {}, published: {}, projects: {}, homePinned: {}, homeTitleColors: {}, filterOrder: [] }; }
// Default homepage order (used before the author makes any changes)
const DEFAULT_HOME_ORDER = ["trash","no-records","one-and-many","90s-onstage","climavore","little-did-they-know","forward-march"];
// Default top-bar category order. The four named categories, then 5 empty slots
// the author can name later from the Tweaks panel (a reserved slot holds its
// position so a future tag lands exactly where planned). Order is fully
// author-controlled and persisted in content.filterOrder.
const DEFAULT_FILTER_ORDER = ["exhibition design", "communication design", "program", "web projects", "", "", "", "", ""];
const normFilterOrder = (m) => (Array.isArray(m) && m.length ? m.slice() : DEFAULT_FILTER_ORDER.slice());
// Merge two content objects section-by-section; `over` wins per key. Array
// sections (e.g. filterOrder) are replaced wholesale — a non-empty `over` wins,
// otherwise a non-empty `base` is kept — because Object.assign would turn an
// array into a {0:…,1:…} object and corrupt the order.
function mergeContent(base, over) {
  const out = blankContent();
  base = base || {}; over = over || {};
  for (const s of SECTIONS) {
    if (Array.isArray(base[s]) || Array.isArray(over[s]) || Array.isArray(out[s])) {
      const o = Array.isArray(over[s]) ? over[s] : null;
      const b = Array.isArray(base[s]) ? base[s] : null;
      out[s] = (o && o.length) ? o.slice() : (b && b.length) ? b.slice() : (o || b || []);
    } else {
      out[s] = Object.assign({}, base[s] || {}, over[s] || {});
    }
  }
  return out;
}
// Read the offline cache, promoting any legacy per-key localStorage (v1) into it
// once so existing browser edits aren't dropped by the migration.
function readLocalContent() {
  let cache = {};
  try { cache = JSON.parse(localStorage.getItem(LS_CACHE)) || {}; } catch (e) {}
  const legacy = blankContent();
  try { legacy.layouts = JSON.parse(localStorage.getItem("atelier:layouts:v1")) || {}; } catch (e) {}
  try { legacy.headers = JSON.parse(localStorage.getItem("atelier:headers:v1")) || {}; } catch (e) {}
  try { legacy.selected = JSON.parse(localStorage.getItem("atelier:selected:v1")) || {}; } catch (e) {}
  try { legacy.published = JSON.parse(localStorage.getItem("atelier:published:v1")) || {}; } catch (e) {}
  return mergeContent(legacy, cache); // newer unified cache wins over legacy
}

// Serialized writer (mirrors image-slot.js): coalesces rapid edits so two writes
// can't reorder at the backend. Always writes the cache; writes the sidecar when
// the host bridge is present.
let _saving = false, _again = false, _latest = null;
function persistContent(data) {
  _latest = data;
  try { localStorage.setItem(LS_CACHE, JSON.stringify(data)); } catch (e) {}
  const w = window.omelette && window.omelette.writeFile;
  if (!w) return;
  if (_saving) { _again = true; return; }
  _saving = true;
  Promise.resolve(w(CONTENT_FILE, JSON.stringify(_latest)))
    .catch(() => {})
    .then(() => { _saving = false; if (_again) { _again = false; persistContent(_latest); } });
}

// Trigger a browser download of a text file (used by "Download site files").
// Lets the author grab the two state files and upload them to GitHub to publish.
function downloadFile(name, text, type) {
  try {
    const blob = new Blob([text], { type: type || "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url; a.download = name;
    document.body.appendChild(a); a.click();
    setTimeout(() => { try { document.body.removeChild(a); } catch (e) {} URL.revokeObjectURL(url); }, 200);
  } catch (e) {}
}

// ── URL routing (live site) ────────────────────────────────────────────────
// On the published site every page has its own address:
//   /  ·  /projects/  ·  /projects/<slug>/  ·  /about/  ·  /contact/
// The browser Back button and shared links work, and each address also exists
// as a small static page on GitHub (built by buildSitePages below) so search
// engines and WhatsApp / LinkedIn previews see that page's own title & text.
// Inside the editor preview routing stays off and the old sessionStorage
// behaviour is kept (the preview frame has no real site address).
const SITE_URL = "https://emirhanaltuner.com";
const SITE_NAME = "Emirhan Altuner";
const SITE_DESC = "Emirhan Altuner is an Istanbul-based exhibition designer, scenographer and researcher.";
// Projects that have a static cover file in images/ — used as the link-preview picture.
const OG_IMAGES = {
  "trash": "images/trash.webp", "no-records": "images/no-records.webp",
  "one-and-many": "images/one-and-many.webp", "90s-onstage": "images/90s-onstage.webp",
  "climavore": "images/climavore.webp", "little-did-they-know": "images/little-did-they-know.webp",
  "forward-march": "images/forward-march.webp", "three-seas": "images/three-seas.webp",
};
const OG_DEFAULT = "og/trash.jpg";
// Image files (img-*.state.json) already on GitHub, with their SHA-256 — so
// "Download update" only packs images that are new or changed. Each download
// also records what it packed (localStorage), so the next one skips those.
const PUBLISHED_SHARDS = {"img-90s-02-bmq3qrj0h.state.json":"ded8e1ffcf1d653b872b74eb5cf5b860e92f6c0a89f3c61fc9de3a9c8112f2ad","img-90s-onstage-bmq3m0sf5.state.json":"7dee58affebe7cfd111bf0888bc7875985cb323c76512c8a8075427b3675b622","img-90s-onstage-bmq3mq1ba.state.json":"0759978402e7bcd43dfb5cc2eea9c6d6be35da119d1a1ed831c40be09cd502b5","img-90s-onstage-bmq3my7px.state.json":"914c0cc512ea47a921e24d02325a86f63e0a07b8b81c997ad20cadc33e37328d","img-90s-onstage-bmq3n7lv7.state.json":"321240e9f931dd80c227a493d6e8b897c3f60a6cf5ed256de6bbe97e53a4ccbd","img-90s-onstage-bmq3n7sw7.state.json":"52a74871bd8985f38172cf1d80563c0a77c91c9844c930e02da540abef24fffa","img-90s-onstage-bmq3ni6ct.state.json":"ebcd947370941d31509b1a995999c3caa33cabbd358036bfeb8946c71b781dcb","img-90s-onstage-bmq3nic41.state.json":"10835b6310800c705cce5d868d00809a131eb3ccfb70be1933ecfc95b3563b55","img-90s-onstage-bmq3nihio.state.json":"9a644cc46a3eca549d1cfe0f1010762683e0da6c740ff605edcb20acc759fb70","img-breaking-dam-bmqdoxc54.state.json":"8ef2dbee09a5b1d9a64b9ebecb74e1e2f5de9ebfaf792cce87928a32fad2c250","img-climavore-bmq46cbld.state.json":"84c853204571cbf300ea76bd4a6776095bd476956cb7b8bc46e2664ba5df33b4","img-climavore-bmq46fivz.state.json":"2c7e30d9031f0b1e344977bb4ee04bf2665d632ffa4d3e02854a0a5076d7ed8f","img-climavore-bmq46lawz.state.json":"63f0e3d24f213c2125db05a146b485b2ffb9c37db54c587d696870b91fbeeefe","img-climavore-bmq46oxkx.state.json":"b44cbe42194ec23dd5ad577a0e7b60f73ff20015698371b61360f16a3dc5c61c","img-climavore-bmq476owf.state.json":"c87ee78e4a23e73bcdbdd4d5c2003597e12e27e53a7ae9e32819733778823676","img-climavore-bmq47885b.state.json":"19505ce553506444167a200bf4ff4ef5a782890d1e4f72dd57f86a074fc97afc","img-climavore-bmq478men.state.json":"af1d60f5c628aaac5fccd3ea8492e30bb2e8af172b143c32361e3e12cf8aef32","img-climavore-bmq47ksca.state.json":"c154c9c2634e729cf8a69077d1f7cfe61f9ab867b6c58e077302f4cdfffa1887","img-climavore-bmq47p5qz.state.json":"a368addef4eddff9ba0d84cea9614ddc12799fee6339f113da1013c80ada01af","img-dark-world-bmpwrp7dt.state.json":"a80ff7be9737dbb75767de8564ae7f9bb4d0f2d1e087e98035fb2e8a71a99abe","img-dark-world-bmpws0fns.state.json":"f93881477da434f2e44e0e64d5245a9d7343f71141e69642fbecf7705b4af33a","img-dark-world-bmpws0ov3.state.json":"e4f904b2a4d4b024c581bb5a4715e7f6f9ac50980fbf600e1acb8940efc2dc21","img-dark-world-bmpws245c.state.json":"8aa519eb3cbfbc3c82aa9866d64edf01df79a197ef6a0fe6a09103a70cc00209","img-dark-world-bmpws3mnt.state.json":"497bf06e363350668f6082c150270fb3b4fd7698171e51e6699aa941be06158e","img-dark-world-bmpws7xjz.state.json":"34f6df9a92517ac603c1e21848286683ffaea33d704d4a6e4f121d41338f5b2a","img-dark-world-bmpws8kev.state.json":"c331630810bc6f9e904d375c7997f3176b0ca14c53215b273175cbd4deae90b2","img-dark-world-bmq2yfd72-poster.state.json":"fa8174c8b6fe4143e0d176bb12040cdce20729d876b85ec578df95170c3bfe66","img-dark-world-bmq2yp2lz.state.json":"995e6529d36af76b152e5f9eadc3082859512f814f55c8d680d547d73dfeafe9","img-dark-world-bmq2ypmaj.state.json":"0b5ee72d67852b30327422bb0db5e1a339e92fee7b689390aeacb4f555d01fcc","img-dark-world-bmq2yul15.state.json":"a1daf317332334bbbc48311d595c9bfeba1963590ec0143d5aa4da01b5b42f14","img-dark-world-bmq2yykuy.state.json":"187796b0a2dd01aa903194ba959ac376b67fadb245d4ee0c3411a18c084f9d73","img-dark-world-bmq2z0wn6.state.json":"5bac5981766302418be54e1a62f1eefad8ddab1a007441352a2af931ba53fff8","img-dark-world-bmq2z3nc3.state.json":"d0667f7d5784a4b06dfe028d004f11ad243fe3834df4343c5d36ff8a091be0e1","img-dark-world-bmq2z5g09.state.json":"debc0de66eb6b70af09d9ba3b9e72d4255401ba72d5c54c2f68823c5dcdbf9a6","img-epipe-bmqdqrcu8.state.json":"c5c75d21ce6bfbd3a134fb61c92a40489858c7dfa1b9266cf6fe05583063820e","img-epipe-bmqdtla0o.state.json":"963943991cf245962e877c956736e1267862f790dbdd2d3400880ab93fbb68e8","img-forward-march-bmqbdqtd3.state.json":"633bc88739fb74fb7858839b2b64cfb1c35a90b388ba370829dfe87c473b8016","img-forward-march-bmqbdxaoa.state.json":"07641df7657ce2d3f168c16a51b7853e9eb99ec9412f958bec2304fa16693cb4","img-forward-march-bmqc801sn.state.json":"cc741d01775cd539399740d32c8f9d055fbb0a43a06b20f676dad31b445f44fa","img-forward-march-bmqc80eqx.state.json":"e084ae241fa17956482b1055aa87c6a05b69f6e8510468c29df77c002ddcd1e1","img-forward-march-bmqc80hrr.state.json":"c0cee765fea7888783d18803fce1478a919f8553eda42db8462f750b85d3278f","img-forward-march-bmqc824xl.state.json":"e8e79a26d457ebd63e185368a24cb9fe29e677c9efef02d1142af401d4509c72","img-forward-march-bmqc82lsj.state.json":"604003728071d4ccc69c12f4f299b8056451e9f009821e5ff132eb2f2b458d0b","img-forward-march-bmqc87a76.state.json":"0cae2770bc50b0bfa89f5e0f5c8c298ea30d51c493b0d5386673339f4942f10d","img-forward-march-bmqc87yjr.state.json":"4f8ec19eb55b77a9473c0ed044b731eaa4e4603335ec8be8031475c0b0706e15","img-hero-1.state.json":"1d09cc46cd9bd1f3a4ac011234efc9fee290d4895e69be617c1f137508f2f9c5","img-hero-2.state.json":"cb18e10bc2ac78564368429cf3720c643e912db3a2b130af79d160c3939145b0","img-hero-3.state.json":"f7d45502541a37cc03a25819d9a89c328a8bc0a9b66da4c229ac215c4215ebd1","img-hero-4.state.json":"53b7f4fdbad7987ede66ed22c593758fed0e01856de12aab59eade9bf498a173","img-hero-5.state.json":"e628bea06d8604cef7b2476953567e6cf6791ca742b10e3813412734e07ffb51","img-home-logo.state.json":"700b8df82b8344c379fc95ebe91a5bc2679443da92845200ff22a1cffaeaf879","img-home-new-mq6uqjq1.state.json":"6f9159aefe21fb13bcef2ee2a6e29ff6f01c133a216218c2d68559601cc87d98","img-into-unknown-bmqcsrux1.state.json":"ed12e623aff83373dce973b0781cf36f120260d084f90f2c6f07b7c7c69201a8","img-into-unknown-bmqcsyvrp.state.json":"39923dbf54646e4afb936ccaec2dd222dbd6762e0708a4a1bcd536e1076dadd7","img-into-unknown-bmqctalt7.state.json":"4247509d03181587f3e1f2ec6f859b27dd80cbf08c7a70de9690ace78fa8b11f","img-into-unknown-bmqctbj65.state.json":"744ce654dbddbaba95eaf293e5439bb064f49f51fbc45169f89a0cd57a5c8055","img-into-unknown-bmqctm5rz.state.json":"d97f12218678d825a74d3ae60ebdf342a10c27fbbffae3c67403c5dbba1b81a1","img-into-unknown-bmqdhbcus.state.json":"18f5479fea8bf5cfaa581ad861adc36a827bc80954f1ad6d6860e54ed0f856a7","img-into-unknown-bmqdhcgz6.state.json":"87a7095b122d15445e21e916dd114d606aa0af93dbee047b3728f76068c5a9d0","img-into-unknown-bmqdhcl7h.state.json":"c26e7c5811ed0f491bce02621fe4af235e0381544e09c4d5b9877335f2948f17","img-into-unknown-bmqdhna4o.state.json":"b2832bbbc73f1b4cb594069c12ca5152dccf8b45576a766a32d83cd329ff459b","img-into-unknown-bmqdilc7f.state.json":"9fcc06f0f3776bdbae8b9e3ee153d41cd6e72ea062083ab4150dada607bb3cd3","img-into-unknown-bmqdis10b.state.json":"b91417c338627862c4addff697c9048b4379aba3da186959ecfae1ea7231cb76","img-into-unknown-bmqdisakf.state.json":"7ebe49264e08eda8073c1305788d82f54352b1b0a613987d8c5a21903451bb55","img-into-unknown-bmqdiswac.state.json":"586a6278414c497d214ea33f0e712c4002765f3486e650d6456013a0297a996c","img-little-did-they-know-bmpwjj14d.state.json":"5f622d4917f9d17dfdaf126b69a14d3c91c852d6f35717277fa95bca829c44f9","img-little-did-they-know-bmq487jf1.state.json":"9731d483b0993212f7bedb53611c03e6e8e0d5f3989048db6c03b838da382560","img-little-did-they-know-bmq48bzte.state.json":"b8519f8348a507bbb7566c2c61e4414ec2144bfbe46f1732be6d3de752428849","img-little-did-they-know-bmq48cho3.state.json":"f3e066b3eb0f1016a4529464fc5871f9ed0495566497d557493db4878239d5ef","img-little-did-they-know-bmq48cwkl.state.json":"29c4cfcda3d07cd50380b9c95256522beddbb915d500edd7f543859fd6c23415","img-little-did-they-know-bmq48ebzz.state.json":"744783288dcce77091cf888b37e6c74fb580d5779797cc2a1226fbc5852bc98e","img-new-mq6uqjq1-bmqbdfqtc.state.json":"c0498c73ab3de9c69e1beded16b5667aa33139b8aa029f9f10bf148be1ead262","img-new-mq6uqjq1-bmqbdjefb.state.json":"ac5d7830a54e279f6b329a94f46473cfff2da079e0d57d8f37d2b7678be3fb33","img-new-mq6uqjq1-bmqbdjh9b.state.json":"21f984a072c5f71db42e8e8e3eea72d51cdf9db87b1f445614700501b9f4b853","img-new-mq6uqjq1-bmqbdlm7d.state.json":"04365c3da7357c0048cb077ea06f6207b40a750ee253c3aa293f4a8bf63ff41a","img-new-mq6uqjq1-bmqbdmntn.state.json":"cbab6db172f52117b99fc157414e2c7f2b5db8f48507bd39ffbc7527baef39aa","img-new-mq6uqjq1-bmqbdmy5f.state.json":"8e7dfeaaa153419144615b946c11746efb08dd936b764d002618ad2757e42d9f","img-no-records-bmq9rwkxu.state.json":"e4e77066e391a88322d96a971e006e35fcc40d461f70a109f12bdd538c6c7aed","img-no-records-bmqbc8plc.state.json":"2b8a3bf948ea55e4e2fa3c88482fae75d18625dcb91aa64b212fa8b6b8ce6e78","img-no-records-bmqbc9t9n.state.json":"a5d519f27d382761ddf608d63ffd91141a4be98413369ff5c7bceaec3ac2c165","img-no-records-bmqbccgc5.state.json":"0aafdd81caa5ae1aaf0847270d53d4372073a85a7c460e95da826ae3aeaa151c","img-no-records-bmqbck6yz.state.json":"6c3267d893b19f7b1ae089301b13ffd933cefcf9df3950e876bf8cc9157aa6ee","img-no-records-bmqbcmdp5.state.json":"0d6ee5c7b1d0ec43cb5379e31a3f265f32723fb8af93944d88d2d81eb20f0662","img-no-records-bmqbcmrp6.state.json":"f06b572cba0ae43df4a0519a68239043a54be02badb8e5be6e9bdcc6985c9dab","img-no-records-bmqbcmyys.state.json":"e6268cca1c1a6d6e06677f25e21f6d438bd4905adbeb6de18c13723233229a06","img-no-records-bmqbcxxu0.state.json":"777b538b288eff3b9d0880ab0f62b260600d272f2a66a9d0c07ff49f440caed1","img-no-records-bmqbczwsj.state.json":"0b2c41c3a9e0966c0fecf10cbcaf4169b23fa1c0348d4f6ea045d9385b63d413","img-no-records-bmqbczzvb.state.json":"0a14cd745d0e5a9ea1ba5dafc27a62375403efe41d57be7d853830435e0800e9","img-notes-on-air-bmpx1qqql.state.json":"0de3ec8443a981f8bafb7ae82b94677b5f084dc54f33f52ce4e904ed6e8f8c43","img-notes-on-air-bmpx1s6x7.state.json":"bdea10d5da97ad380bb7afde5a39ef7758c9639ac95b87461ad7386b76d1e048","img-notes-on-air-bmpx1slnu.state.json":"8ab097775437f4a25c07d87c616167062534d74d9af76cc270d7e81ae6ec48c2","img-notes-on-air-bmpx1ztbi.state.json":"bff47ee97f930121915f7c8006903587ae2b37bd0a87d643a384783f9766d0d2","img-notes-on-air-bmpx2003b.state.json":"dc8da04da47a9d1417acc57f619bdc74cd6c637b87ebb11ca5c9afe591bebcba","img-one-and-many-bmq9ryqi0.state.json":"a3c4ee715175962e6dc61174b5a8fcadd937329f7c33c16f0b778b5866bc8a84","img-one-and-many-bmqdmx9zw.state.json":"6305aab0a46e730fe67cefc04a9247b88d78fd783d2453da5bec905620333b85","img-one-and-many-bmqdn19hc.state.json":"2a9afea1bedc4db51b874a1b043955b35abee752a8fd7539e4d1da73b382bd4c","img-one-and-many-bmqdn1pqh.state.json":"170441c09ccd8774db63bb161641c2b8dd2489bda632ebcc471bacb48b616018","img-one-and-many-bmqdnislk.state.json":"41e7f2193628898acd1be319c08aba1f690bbb0ec3c2199dbc8b9096365fec45","img-one-and-many-bmqdnkfbn.state.json":"b2fba0aed916e50e7077d8185e6286b36fb04b83d46947460d2c0f7fdb3a7906","img-one-and-many-bmqdnp0qi.state.json":"de5ddd65a3cc19136843e05ac4c37ca4df76d1349ffb3a8aa2cb03a5631418db","img-one-and-many-bmqdnrr98.state.json":"882c510357f38beacec48c282654001f7998942436b4d9fc31f77a017d4be17e","img-one-and-many-bmqdnzxdy.state.json":"1201e4ae517daa1ddac53066a6987f644f3d847acb222a6e196e68c306157a0b","img-one-and-many-bmqdo03lv.state.json":"b7c2302d64732fde59725f078995795c1d2ff988e72fe14b9a87f614ff2a63ab","img-skin-body-i-bmqdwhje6.state.json":"e7fab377b1ac4de3e30cdd7d7bae509051c3189494de9ee901c7208b9b6259d8","img-skin-body-i-bmqdxagyc.state.json":"e1a12f2e91385a1f3214f72a3c3c58b56e0f14278cf5e7fb83a90fee5e0cc2ed","img-subsoil-bmqdq7ug4.state.json":"60086a6b3b88c4e22d9886378304bf01b2cc5f6c6071ce34b790adc51ff3e7fa","img-tapestry-studio-bmqdtq24t.state.json":"77520c33c2b46afedf0e196caee281252f61c4978f74e15552dccdaf7ce6ecd8","img-three-seas-bmqdw96k4.state.json":"b6fc3b003da8d88242dd77f45bda5fa0fa8fb90849ef9cd9ecc1979051b1f6d2","img-translated-bmqdvf8d7.state.json":"47ef648ad3043f03fe6a5b3938b9be036a637d00204ca643e4de2ae147355442","img-trash-bmq3i6ez8.state.json":"00e7a3d082dd93e980b5cb71a1ececd21254b909671071fe482d4231b6ce10a1","img-trash-bmq3i7t9l.state.json":"0ae9dbaf109630c19bc798f9d029a429115493296f30289f0942024b12900f8b","img-trash-bmq3i9gs8.state.json":"852d4560f6875957ff53c36f586882ae1a20e04d805c81ce21d56f96877260a3","img-trash-bmq3i9qo7.state.json":"1fac0cb12a3b5a8fdf9c69873d32282cbb1782dbaf99eb7b70a67961d0882b37","img-trash-bmq3iaz2l.state.json":"190fdcb94c170864a6a82fa3ab0be45ade04e003d0d90fcd79b63639a6a2b3a1","img-trash-bmq3ibvsp.state.json":"b7c264244d62bdc154c1f6847335d27a496bf05d6851634d2753570a12a6146c","img-trash-bmq3icagx.state.json":"13eb3ece8c6c7404ae83f1ffb199ca896b8fbb687ebe9f5060ec020c87a7e72d","img-trash-bmq3ie8ky.state.json":"121d77a5e5571638e1188a08e3044724596937686d6a18af08b8e4fd72885713","img-trash-bmq3if6d8.state.json":"bfad9f815b2b77ecba42fc472b48f02e57a285be3170a90e18f7cc6ed89e9a12","img-trash-bmq3ifd9r.state.json":"d908a215205b7228c26d1dc1f8b9da431e2a0dd6d2f1a907a4d10ec41393560e","img-trash-bmq3igamo.state.json":"f3cb312e3135f5fd1a879ba850d07f341749a3dc7f70d35d3e6bcbddac408e1b"};
const EXPORTED_KEY = "atelier:exported:v1";
async function sha256Hex(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
const OG_W = 1200, OG_H = 630;
// The preview picture of a project: its cover file in images/ if it has one,
// otherwise the first image on its page (top-most, then left-most).
function firstImageBlock(layout) {
  return (layout || []).filter((b) => b.type === "image")
    .sort((a, b) => (a.y - b.y) || (a.x - b.x))[0] || null;
}
async function slotDataUrl(slotId) {
  const st = window.__imageSlotStore;
  const fn = st ? st.fileFor(slotId) : "img-" + slotId.replace(/[^a-z0-9_-]/gi, "_") + ".state.json";
  try {
    const r = await fetch(fn, { cache: "no-store" });
    if (!r.ok) return null;
    const v = (await r.json())[slotId];
    const u = v && (typeof v === "string" ? v : v.u);
    return u && /^data:image\//i.test(u) ? u : null;
  } catch (e) { return null; }
}
// Crop any image to 1200×630 (the size link previews use) and encode as JPEG,
// which every app (WhatsApp, LinkedIn, X, iMessage…) reads. Returns base64.
function toOgJpeg(src) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const c = document.createElement("canvas"); c.width = OG_W; c.height = OG_H;
        const k = Math.max(OG_W / img.naturalWidth, OG_H / img.naturalHeight);
        const w = img.naturalWidth * k, h = img.naturalHeight * k;
        const g = c.getContext("2d"); g.fillStyle = "#fff"; g.fillRect(0, 0, OG_W, OG_H);
        g.drawImage(img, (OG_W - w) / 2, (OG_H - h) / 2, w, h);
        resolve(c.toDataURL("image/jpeg", 0.82).split(",")[1] || null);
      } catch (e) { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}

// Small WebP copy of an image (longest side ≤ max px) for the Works hover
// preview — a fraction of the full picture's size. Returns base64.
function toThumbWebp(src, max) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = () => {
      try {
        const k = Math.min(1, max / Math.max(img.naturalWidth, img.naturalHeight));
        const c = document.createElement("canvas");
        c.width = Math.max(1, Math.round(img.naturalWidth * k));
        c.height = Math.max(1, Math.round(img.naturalHeight * k));
        c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
        // WebP where the browser can encode it; Safari can't, so JPEG there.
        let u = c.toDataURL("image/webp", 0.82), ext = "webp";
        if (!/^data:image\/webp/.test(u)) { u = c.toDataURL("image/jpeg", 0.84); ext = "jpg"; }
        resolve(/^data:image\/(webp|jpeg)/.test(u) ? { b64: u.split(",")[1], ext } : null);
      } catch (e) { resolve(null); }
    };
    img.onerror = () => resolve(null);
    img.src = src;
  });
}
// Subresource-integrity hash of a CDN script (best effort; null if the editor
// can't fetch it — the tag is then written without integrity).
async function sriOf(url) {
  try {
    const r = await fetch(url);
    if (!r.ok) return null;
    const h = new Uint8Array(await crypto.subtle.digest("SHA-384", await r.arrayBuffer()));
    let bin = ""; for (let i = 0; i < h.length; i++) bin += String.fromCharCode(h[i]);
    return "sha384-" + btoa(bin);
  } catch (e) { return null; }
}
const EXPORTED_THUMBS_KEY = "atelier:exported-thumbs:v1";
const EXPORTED_FILES_KEY = "atelier:exported-files:v1";
// Short content hash for file names / cache-busting (falls back to FNV-1a).
async function shortHash(text) {
  try { return (await sha256Hex(text)).slice(0, 10); }
  catch (e) { let h = 0x811c9dc5; for (let i = 0; i < text.length; i++) { h ^= text.charCodeAt(i); h = Math.imul(h, 16777619) >>> 0; } return h.toString(16); }
}

// ── Logo glide between pages ──
// Whenever the logo sits at a different size / place on the next page (home's
// large logo ↔ the small corner logo on Works / projects, the centred one on
// About / Contact, the shrunk header after scrolling…), it glides from where
// it was to where it now is — growing or shrinking — instead of jumping.
function visibleLogo() {
  const els = document.querySelectorAll(".hm-logo, .topbar-logo");
  for (const el of els) {
    const r = el.getBoundingClientRect();
    if (r.width > 0 && r.height > 0 && el.getClientRects().length) return el;
  }
  return null;
}
function captureLogo() {
  const el = visibleLogo();
  window.__logoFrom = el ? el.getBoundingClientRect() : null;
}
function animateLogo() {
  const from = window.__logoFrom;
  window.__logoFrom = null;
  const el = visibleLogo();
  if (!el || !el.animate) return;
  try { if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return; } catch (e) {}
  // Landing opened fresh (phone or desktop): the logo comes in first (then
  // the links, the picture and its caption — see the CSS), sliding up like
  // the Works rows.
  if (!from) {
    if (el.classList.contains("hm-logo") || (el.classList.contains("topbar-logo") && document.querySelector(".page-home")))
      el.animate([{ opacity: 0, transform: "translateY(24px)" }, { opacity: 1, transform: "none" }],
        { duration: 650, delay: 60, easing: "cubic-bezier(.2,.75,.25,1)", fill: "backwards" });
    return;
  }
  const to = el.getBoundingClientRect();
  const dx = (from.left + from.width / 2) - (to.left + to.width / 2);
  const dy = (from.top + from.height / 2) - (to.top + to.height / 2);
  const k = from.width / (to.width || 1);
  if (Math.abs(dx) < 2 && Math.abs(dy) < 2 && Math.abs(k - 1) < 0.02) return;
  el.animate([
    { transform: "translate(" + dx + "px," + dy + "px) scale(" + k + ")" },
    { transform: "none" },
  ], { duration: 650, easing: "cubic-bezier(.33,0,.2,1)" });
}

function isRoutedSite() {
  // the editing page (/edit/) is one page: it switches views in place
  if (window.__EDIT_SITE) return false;
  try {
    const h = location.hostname;
    return /(^|\.)emirhanaltuner\.com$/.test(h) || /\.github\.io$/.test(h) || h === "localhost" || h === "127.0.0.1";
  } catch (e) { return false; }
}
function slugify(s) {
  const tr = { "ç": "c", "ğ": "g", "ı": "i", "ö": "o", "ş": "s", "ü": "u", "İ": "i" };
  return String(s || "").replace(/[çğıöşüİ]/gi, (c) => tr[c.toLowerCase()] || tr[c] || c)
    .normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase()
    .replace(/&/g, " and ").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
}
// Code projects keep their id as the address (/projects/trash/); projects made in
// the editor (id "new-…") get one from their title.
function projectSlug(p) {
  if (!p) return "";
  if (p.slug) return p.slug;
  if (!/^new-/.test(p.id)) return p.id;
  let s = slugify(p.title) || p.id;
  // Never reuse a code project's address (e.g. "Little Did They Know" vs the
  // project whose id is little-did-they-know): add the year to keep it unique.
  if (PROJECTS.some((q) => q.id === s)) s += "-" + (p.year || p.id.slice(4));
  return s;
}
function findProject(list, key) {
  if (!key) return null;
  return list.find((p) => p.id === key) || list.find((p) => projectSlug(p) === key) || null;
}
function parseRoute(pathname, search) {
  let filter = "all";
  try { filter = new URLSearchParams(search || "").get("filter") || "all"; } catch (e) {}
  const parts = String(pathname || "/").replace(/(index|404)\.html$/, "").split("/").filter(Boolean);
  if (!parts.length) return { page: "home", selId: null, filter };
  if (parts[0] === "projects") {
    if (parts[1]) { let k = parts[1]; try { k = decodeURIComponent(k); } catch (e) {} return { page: "detail", selId: k, filter: "all" }; }
    return { page: "projects", selId: null, filter };
  }
  if (parts[0] === "about" || parts[0] === "contact") return { page: parts[0], selId: null, filter: "all" };
  return { page: "home", selId: null, filter: "all", unknown: true };
}
function routePath(page, selId, filter, list) {
  if (page === "projects") return "/projects/" + (filter && filter !== "all" ? "?filter=" + encodeURIComponent(filter) : "");
  if (page === "detail") { const p = findProject(list, selId); return "/projects/" + encodeURIComponent(p ? projectSlug(p) : (selId || "")) + "/"; }
  if (page === "about" || page === "contact") return "/" + page + "/";
  return "/";
}

// ── Static page builder (one small HTML file per address) ─────────────────
function stripHtml(s) { return String(s || "").replace(/<[^>]*>/g, " ").replace(/&nbsp;/g, " ").replace(/\s+/g, " ").trim(); }
function escHtml(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }
function clip(s, n) { s = String(s || ""); return s.length > n ? s.slice(0, n - 1).replace(/\s+\S*$/, "") + "…" : s; }
function describeProject(p, layout) {
  let t = p.text || "";
  if (!t) {
    const b = (layout || []).find((x) => x.type === "text" && Array.isArray(x.body) && stripHtml(x.body.join(" ")).length > 40);
    if (b) t = b.body.join(" ");
  }
  t = stripHtml(t);
  if (!t) t = [p.title, p.year, p.disciplines || p.tags].filter(Boolean).join(" · ") + " — " + SITE_NAME;
  return clip(t, 200);
}
// Takes the site's index.html and gives it this page's title / description /
// preview tags plus <base href="/"> so scripts, fonts and images still load from
// the site root when the page lives in a sub-folder.
function pageHtml(template, o) {
  const url = SITE_URL + o.path;
  const img = o.image ? SITE_URL + "/" + o.image : "";
  const meta = [
    '<base href="/" />',
    "<title>" + escHtml(o.title) + "</title>",
    '<meta name="description" content="' + escHtml(o.desc) + '" />',
    o.noindex ? '<meta name="robots" content="noindex" />' : '<link rel="canonical" href="' + url + '" />',
    '<meta property="og:type" content="website" />',
    '<meta property="og:site_name" content="' + SITE_NAME + '" />',
    '<meta property="og:title" content="' + escHtml(o.title) + '" />',
    '<meta property="og:description" content="' + escHtml(o.desc) + '" />',
    '<meta property="og:url" content="' + url + '" />',
    img ? '<meta property="og:image" content="' + img + '" />' : "",
    img && /\.jpg$/.test(img) ? '<meta property="og:image:width" content="' + OG_W + '" /><meta property="og:image:height" content="' + OG_H + '" />' : "",
    '<meta name="twitter:card" content="' + (img ? "summary_large_image" : "summary") + '" />',
    o.ld ? '<script type="application/ld+json">' + JSON.stringify(o.ld).replace(/</g, "\\u003c") + "</script>" : "",
  ].filter(Boolean).join("\n");
  const html = template.replace(/<base[^>]*>\s*/i, "").replace(/<title>[\s\S]*?<\/title>\s*/i, "");
  // Right after <meta charset> (which must stay first), else right after <head>.
  if (/<meta charset[^>]*>/i.test(html)) return html.replace(/<meta charset[^>]*>/i, (m) => m + "\n" + meta);
  return html.replace(/<head([^>]*)>/i, (m) => m + "\n" + meta);
}

// Minimal .zip writer (no compression) for the "Download files for GitHub" route.
const _crcTable = (() => { const t = new Uint32Array(256); for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
function _crc32(b) { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = _crcTable[(c ^ b[i]) & 0xFF] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
function makeZip(files) {
  const enc = new TextEncoder(); const parts = []; const central = []; let off = 0;
  for (const f of files) {
    const name = enc.encode(f.path);
    const data = f.b64 ? Uint8Array.from(atob(f.b64), (ch) => ch.charCodeAt(0)) : enc.encode(f.text);
    const crc = _crc32(data);
    const h = new DataView(new ArrayBuffer(30));
    h.setUint32(0, 0x04034b50, true); h.setUint16(4, 20, true); h.setUint16(6, 0x0800, true);
    h.setUint32(14, crc, true); h.setUint32(18, data.length, true); h.setUint32(22, data.length, true); h.setUint16(26, name.length, true);
    parts.push(new Uint8Array(h.buffer), name, data);
    const c = new DataView(new ArrayBuffer(46));
    c.setUint32(0, 0x02014b50, true); c.setUint16(4, 20, true); c.setUint16(6, 20, true); c.setUint16(8, 0x0800, true);
    c.setUint32(16, crc, true); c.setUint32(20, data.length, true); c.setUint32(24, data.length, true); c.setUint16(28, name.length, true); c.setUint32(42, off, true);
    central.push(new Uint8Array(c.buffer), name);
    off += 30 + name.length + data.length;
  }
  const cSize = central.reduce((s, a) => s + a.length, 0);
  const e = new DataView(new ArrayBuffer(22));
  e.setUint32(0, 0x06054b50, true); e.setUint16(8, files.length, true); e.setUint16(10, files.length, true);
  e.setUint32(12, cSize, true); e.setUint32(16, off, true);
  return new Blob([...parts, ...central, new Uint8Array(e.buffer)], { type: "application/zip" });
}

const TWEAK_DEFAULTS = /*EDITMODE-BEGIN*/{
  "showGrid": true,
  "showCoords": true,
  "editLayout": false,
  "columns": 48,
  "gridWidth": 1200,
  "rowHeight": 25
}/*EDITMODE-END*/;

function App() {
  const [t, setTweak] = useTweaks(TWEAK_DEFAULTS);
  // Route state persists to sessionStorage so a viewport resize / reload that
  // remounts the app keeps you on the same page instead of snapping back home.
  // On the live site the address bar is the source of truth instead (see URL routing).
  const ssGet = (k, d) => { try { return sessionStorage.getItem(k) || d; } catch (e) { return d; } };
  const routedRef = React.useRef(null);
  if (routedRef.current === null) routedRef.current = isRoutedSite();
  const ROUTED = routedRef.current;
  const initRoute = React.useMemo(() => (ROUTED ? parseRoute(location.pathname, location.search) : null), []);
  const [page, setPage] = React.useState(() => ROUTED ? initRoute.page : ssGet("atelier:page", "home"));
  const [selId, setSelId] = React.useState(() => ROUTED ? initRoute.selId : (ssGet("atelier:selId", "") || null));
  const [filter, setFilter] = React.useState(() => ROUTED ? initRoute.filter : ssGet("atelier:filter", "all"));
  const [hydrated, setHydrated] = React.useState(false);
  React.useEffect(() => { try { sessionStorage.setItem("atelier:page", page); } catch (e) {} }, [page]);
  React.useEffect(() => { try { sessionStorage.setItem("atelier:selId", selId || ""); } catch (e) {} }, [selId]);
  React.useEffect(() => { try { sessionStorage.setItem("atelier:filter", filter); } catch (e) {} }, [filter]);
  // One durable content object (layouts / headers / selected / published). Seeds
  // instantly from the offline cache, then the project-file sidecar hydrates over
  // it once the fetch lands. All writes go through persistContent → project file.
  const [content, setContent] = React.useState(readLocalContent);
  const contentRef = React.useRef(content);
  contentRef.current = content;
  const editedRef = React.useRef(false); // true once the author changes anything this session
  const [selBlock, setSelBlock] = React.useState(null);
  const [copied, setCopied] = React.useState(false);

  // Hydrate from the project-file sidecar once on mount. The sidecar is the shared
  // source of truth, so it wins over the initial local cache — UNLESS the author
  // already made an edit before the fetch resolved (then their change wins).
  React.useEffect(() => {
    let alive = true;
    fetch(CONTENT_FILE).then((r) => (r.ok ? r.json() : null)).then((j) => {
      if (!alive || !j || typeof j !== "object") return;
      setContent((prev) => {
        const next = editedRef.current ? mergeContent(j, prev) : mergeContent(prev, j);
        contentRef.current = next;
        return next;
      });
    }).catch(() => {}).then(() => { if (alive) setHydrated(true); });
    return () => { alive = false; };
  }, []);

  // Apply an updater to one section and persist the whole object to the sidecar.
  const writeSection = (section, updater) => {
    editedRef.current = true;
    setContent((prev) => {
      const next = Object.assign({}, prev, { [section]: updater(prev[section] || {}) });
      contentRef.current = next;
      persistContent(next);
      return next;
    });
  };

  const layouts = content.layouts;
  const headers = content.headers;
  const selectedProjects = content.selected;
  const publishedProjects = content.published;
  // homePinned: { id: orderIndex } — empty until author first touches it, then seed from DEFAULT_HOME_ORDER
  const rawHomePinned = content.homePinned || {};
  const homePinned = Object.keys(rawHomePinned).length > 0
    ? rawHomePinned
    : Object.fromEntries(DEFAULT_HOME_ORDER.map((id, i) => [id, i]));
  // filterOrder: ordered list of top-bar category names (empty strings are
  // reserved future slots). Author-controlled; seeded from DEFAULT_FILTER_ORDER.
  const filterOrder = normFilterOrder(content.filterOrder);
  // Code projects + any author-created projects (persisted in the sidecar).
  const allProjects = React.useMemo(
    () => [...PROJECTS, ...Object.values(content.projects || {})],
    [content.projects]
  );

  // allProjects with header overrides merged in — used for filter derivation so
  // discipline edits on the project page are immediately reflected in the filter bar.
  const mergedProjects = React.useMemo(
    () => allProjects.map((p) => {
      const override = headers[p.id];
      return override ? { ...p, ...override } : p;
    }),
    [allProjects, headers]
  );
  const popRef = React.useRef(false);
  const pageRef = React.useRef(page); pageRef.current = page;
  const selRef = React.useRef(selId); selRef.current = selId;
  const leaveRef = React.useRef(0);
  // A filter picked in the menu is applied only once the old list has faded
  // out (in go below), so the list never swaps in one cut.
  const filterNext = React.useRef(null);
  const setFilterSoft = React.useCallback((k) => { filterNext.current = k; }, []);
  const go = (p, id) => {
    const doGo = () => {
      leaveRef.current = 0;
      if (filterNext.current !== null) { setFilter(filterNext.current); filterNext.current = null; }
      popRef.current = false;
      // Leaving a project for Works → the list scrolls back to that project.
      if (p === "projects" && pageRef.current === "detail") window.__worksReturnTo = (routeMerged && routeMerged.id) || selRef.current;
      captureLogo();
      if (id) setSelId(id); setPage(p); setSelBlock(null); window.scrollTo(0, 0);
      document.body.classList.remove("page-leaving");
    };
    // The page you leave fades out (~0.2 s) before the next one fades in, so
    // nothing vanishes in one cut. The logo stays put and glides instead.
    let reduce = false;
    try { reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch (e) {}
    if (reduce || t.editLayout) { clearTimeout(leaveRef.current); return doGo(); }
    document.body.classList.add("page-leaving");
    clearTimeout(leaveRef.current);
    leaveRef.current = setTimeout(doGo, 220);
  };
  React.useLayoutEffect(() => { animateLogo(); }, [page]);
  const isInfoPage = page === "about" || page === "contact";
  const infoBase = isInfoPage ? INFO_PAGES.find((ip) => ip.id === page) : null;
  // selId can be an id or (from a shared link) an address slug — resolve either.
  const routeMerged = page === "detail" ? findProject(mergedProjects, selId) : null;
  const routeProject = routeMerged ? allProjects.find((p) => p.id === routeMerged.id) : null;
  const baseProject = infoBase || routeProject || allProjects.find((p) => p.id === selId) || allProjects[0];
  const publishedOf = (p) => { const o = content.published[p.id]; return o !== undefined ? o : (p.published !== false); };
  // Live site: a link to a project that doesn't exist (or is a draft) falls back home.
  const routeMissing = ROUTED && page === "detail" && (!routeMerged || (!publishedOf(routeMerged) && !t.editLayout));

  // ── Keep the address bar in sync with the page (live site only) ──
  const firstSyncRef = React.useRef(true);
  React.useEffect(() => {
    if (!ROUTED) return;
    if (routeMissing) { if (hydrated) { popRef.current = true; setPage("home"); } return; }
    const target = routePath(page, selId, filter, mergedProjects);
    const cur = location.pathname + location.search;
    if (target !== cur) {
      try {
        if (firstSyncRef.current || popRef.current) history.replaceState(null, "", target);
        else history.pushState(null, "", target);
      } catch (e) {}
    }
    // Count each page change in GoatCounter (it counts the first load itself).
    if (!firstSyncRef.current && target !== cur) {
      try { if (window.goatcounter && window.goatcounter.count) window.goatcounter.count({ path: target }); } catch (e) {}
    }
    firstSyncRef.current = false; popRef.current = false;
  }, [page, selId, filter, routeMissing, hydrated, routeMerged && projectSlug(routeMerged)]);
  // Browser Back / Forward.
  React.useEffect(() => {
    if (!ROUTED) return;
    const onPop = () => {
      const r = parseRoute(location.pathname, location.search);
      if (r.page === "projects" && pageRef.current === "detail") window.__worksReturnTo = selRef.current;
      captureLogo();
      popRef.current = true;
      setPage(r.page); setSelId(r.selId); setFilter(r.filter); setSelBlock(null);
      window.scrollTo(0, 0);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);
  // Tab title per page.
  React.useEffect(() => {
    if (!ROUTED) return;
    const name = page === "detail" && routeMerged ? routeMerged.title
      : page === "projects" ? "Works" : page === "about" ? "About" : page === "contact" ? "Contact" : "";
    document.title = name ? stripHtml(name) + " — " + SITE_NAME : SITE_NAME;
  }, [page, routeMerged && routeMerged.title]);

  // Build the static page for every address (index, 404, projects, about,
  // contact, one per published project) + sitemap.xml / robots.txt.
  // withImages: also (re)build the preview pictures in og/ — slower, so only
  // when images are being published too.
  const buildSitePages = async (withImages, onStatus) => {
    const r = await fetch("index.html", { cache: "no-store" });
    if (!r.ok) throw new Error("Could not read index.html to build the pages.");
    // The editing page's own block (/edit/ only) never goes into the live pages.
    const rawTpl = await r.text();
    // …nor the editor's hidden click point (the live site has /edit/ instead).
    const srcTpl = rawTpl.replace(/<!--EDIT-ONLY-->[\s\S]*?<!--\/EDIT-ONLY-->\s*/g, "")
      .replace(/<!--ADMIN-DOT-->[\s\S]*?<!--\/ADMIN-DOT-->\s*/g, "");
    const lay = contentRef.current.layouts || {};
    const pub = mergedProjects.filter(publishedOf);
    const out = [];

    // ── Speed 1: compile the site's code ONCE here, so visitors no longer
    // download Babel (~900 KB) and compile every .jsx file in their browser.
    // Every text/babel script (in page order) → one plain app.js.
    if (onStatus) onStatus("Compiling code…");
    if (!window.Babel || !window.Babel.transform) throw new Error("Compiler not available — reload the editor and try again.");
    let bundle = "";
    for (const m of srcTpl.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/gi)) {
      if (!/type=["']text\/babel["']/i.test(m[1])) continue;
      const src = (m[1].match(/\ssrc=["']([^"']+)["']/i) || [])[1];
      let code = m[2];
      if (src) {
        const fr = await fetch(src.split("?")[0], { cache: "no-store" });
        if (!fr.ok) throw new Error("Could not read " + src + ".");
        code = await fr.text();
        // the source itself also goes up, for the editing page (/edit/)
        out.push({ path: src.split("?")[0], text: code });
        // The editing panel never runs on the live site — ship a stub instead
        // (smaller download, faster start). The editor here keeps the real one.
        if (/(^|\/)GridTweaks\.jsx$/i.test(src.split("?")[0])) code = "function GridTweaks() { return null; }\nwindow.GridTweaks = GridTweaks;";
      }
      try {
        bundle += "\n;/* ── " + (src || "start") + " ── */\n" +
          window.Babel.transform(code, { presets: ["react"], sourceType: "script" }).code + "\n";
      } catch (e) { throw new Error("Code error in " + (src || "start script") + ": " + e.message); }
    }
    const appVer = await shortHash(bundle);
    // The editing page: emirhanaltuner.com/edit/ (this editor, without Claude).
    out.push({ path: "edit/index.html", text: rawTpl });
    out.push({ path: "app.js", text: bundle });

    // ── Speed 2: small WebP copies of each project's Works hover picture
    // (media/<slot>-<hash>.webp), so the preview pops up at once. Only new or
    // changed ones go into the zip; the list is written into every page.
    const thumbs = {}, newThumbs = {};
    let knownThumbs = {};
    try { knownThumbs = JSON.parse(localStorage.getItem(EXPORTED_THUMBS_KEY)) || {}; } catch (e) {}
    const store = window.__imageSlotStore;
    // Editing page (/edit/): pictures not changed in this browser are already on
    // GitHub — take their entries from the live site instead of rebuilding them.
    const live = window.__EDIT_SITE ? window.__editLive : null;
    if (window.__EDIT_SITE && !(live && live.files && live.thumbs))
      throw new Error("Could not read the live site's picture list. Check the connection and try again.");
    const unchanged = (slot) => !!(live && store && !window.__editOverlayHas(store.fileFor(slot)));
    for (const p of pub) {
      const bid = window.previewBlockId ? window.previewBlockId(p, lay[p.id] || p.layout || []) : null;
      if (!bid || !store) continue;
      const slot = p.id + "-" + bid;
      if (unchanged(slot) && live.thumbs[slot]) { thumbs[slot] = live.thumbs[slot]; continue; }
      try {
        const fr = await fetch(store.fileFor(slot), { cache: "no-store" });
        if (!fr.ok) continue;
        const txt = await fr.text();
        let v = (JSON.parse(txt) || {})[slot];
        if (typeof v === "string") v = { u: v };
        if (!v || !/^data:image\//i.test(v.u || "")) continue;
        const base = "media/" + slot.replace(/[^a-z0-9_-]/gi, "_") + "-" + (await shortHash(txt));
        let path = knownThumbs[base + ".webp"] ? base + ".webp" : knownThumbs[base + ".jpg"] ? base + ".jpg" : null;
        if (!path) {
          if (onStatus) onStatus("Hover picture: " + stripHtml(p.title) + "…");
          const th = await toThumbWebp(v.u, 1280);
          if (!th) continue;
          path = base + "." + th.ext;
          out.push({ path, b64: th.b64 });
          newThumbs[path] = 1;
        }
        thumbs[slot] = [path, Number(v.s) || 1, Number(v.x) || 0, Number(v.y) || 0];
      } catch (e) {}
    }
    out.newThumbs = newThumbs;

    // ── Speed 3: every picture as its own file (media/full/<slot>-<hash>.<ext>),
    // straight from the stored image (no re-encoding). The browser loads them
    // lazily and caches them, instead of downloading big base64 text files.
    // Only new or changed ones go into the zip; the list is written into every page.
    const files = {}, newFiles = {};
    let knownFiles = {};
    try { knownFiles = JSON.parse(localStorage.getItem(EXPORTED_FILES_KEY)) || {}; } catch (e) {}
    let shardNames = store ? (await store.listFiles()).filter((f) => f !== store.indexFile) : [];
    if (live) {
      for (const sid of Object.keys(live.files)) if (unchanged(sid)) files[sid] = live.files[sid];
      shardNames = shardNames.filter((fn) => window.__editOverlayHas(fn));
    }
    let nShard = 0;
    for (const fn of shardNames) {
      nShard++;
      if (onStatus && nShard % 8 === 1) onStatus("Picture files " + nShard + "/" + shardNames.length + "…");
      try {
        const fr = await fetch(fn, { cache: "no-store" });
        if (!fr.ok) continue;
        const j = JSON.parse(await fr.text()) || {};
        for (const sid of Object.keys(j)) {
          let v = j[sid];
          if (typeof v === "string") v = { u: v };
          const m = v && /^data:image\/(webp|jpeg|jpg|png|gif|avif);base64,/i.exec(v.u || "");
          if (!m) continue;
          const ext = { jpeg: "jpg" }[m[1].toLowerCase()] || m[1].toLowerCase();
          const b64 = v.u.slice(m[0].length);
          const path = "media/full/" + sid.replace(/[^a-z0-9_-]/gi, "_") + "-" + (await shortHash(b64)) + "." + ext;
          if (!knownFiles[path]) { out.push({ path, b64 }); newFiles[path] = 1; }
          files[sid] = [path, Number(v.s) || 1, Number(v.x) || 0, Number(v.y) || 0];
        }
      } catch (e) {}
    }
    out.newFiles = newFiles;

    // The live page template: production React (smaller, faster), no Babel,
    // one compiled app.js, and the hover-picture list for image-slot.js.
    const REACT = "https://unpkg.com/react@18.3.1/umd/react.production.min.js";
    const REACT_DOM = "https://unpkg.com/react-dom@18.3.1/umd/react-dom.production.min.js";
    const tag = async (u) => { const i = await sriOf(u); return '<script src="' + u + '"' + (i ? ' integrity="' + i + '"' : "") + ' crossorigin="anonymous"></script>'; };
    const reactTag = await tag(REACT), reactDomTag = await tag(REACT_DOM);
    let firstBabel = true;
    let tpl = srcTpl
      .replace(/<script[^>]*\/react@[^"']*\/umd\/react\.development\.js[^>]*><\/script>/i, () => reactTag)
      .replace(/<script[^>]*\/react-dom@[^"']*\/umd\/react-dom\.development\.js[^>]*><\/script>/i, () => reactDomTag)
      .replace(/<script[^>]*@babel\/standalone[^>]*><\/script>\s*/i, "")
      .replace(/<script\b[^>]*type=["']text\/babel["'][^>]*>[\s\S]*?<\/script>\s*/gi, () => {
        if (!firstBabel) return "";
        firstBabel = false;
        return '<script src="app.js?v=' + appVer + '"></script>\n';
      })
      .replace(/<script src="image-slot\.js[^"]*"><\/script>/i, (m) =>
        "<script>window.__IMG_THUMBS=" + JSON.stringify(thumbs).replace(/</g, "\\u003c") +
        ";window.__IMG_FILES=" + JSON.stringify(files).replace(/</g, "\\u003c") + ";</script>\n  " + m);
    if (firstBabel || !/app\.js\?v=/.test(tpl)) throw new Error("Could not prepare the page template.");
    // Visitor counter (GoatCounter) — live site only, so editing here isn't counted.
    tpl = tpl.replace(/<\/head>/i, '<script data-goatcounter="https://emirhanportfolio.goatcounter.com/count" async src="https://gc.zgo.at/count.js"></script>\n</head>');
    // Preview pictures: og/<slug>.jpg per project.
    const ogOk = {};
    for (const p of pub) {
      const slug = projectSlug(p);
      const fb = firstImageBlock(lay[p.id] || p.layout || []);
      if (!withImages) { ogOk[p.id] = !!(OG_IMAGES[p.id] || fb); continue; }
      if (onStatus) onStatus("Preview picture: " + stripHtml(p.title) + "…");
      let src = OG_IMAGES[p.id] || null;
      if (!src && fb) src = await slotDataUrl(p.id + "-" + fb.id);
      const b64 = src ? await toOgJpeg(src) : null;
      if (b64) { out.push({ path: "og/" + slug + ".jpg", b64 }); ogOk[p.id] = true; }
    }
    const ogFor = (p) => (ogOk[p.id] ? "og/" + projectSlug(p) + ".jpg" : "");
    const trash = pub.find((p) => p.id === "trash");
    const OG_DEFAULT = (trash && ogOk.trash) ? ogFor(trash) : "images/trash.webp";
    const add = (file, o) => out.push({ path: file, text: pageHtml(tpl, o) });
    // Hidden "who is this" card for Google (schema.org Person + WebSite), on the
    // home and About pages. The description is the About text's first sentence
    // and the profiles are the Instagram / LinkedIn links on the Contact page,
    // so it stays in step with what you write there.
    const blocksText = (pid) => (lay[pid] || (INFO_PAGES.find((x) => x.id === pid) || {}).layout || [])
      .filter((b) => b.type === "text").map((b) => [].concat(b.body || []).join("\n"));
    const aboutHtml = blocksText("about")[0] || "";
    const firstSentence = (stripHtml(aboutHtml).match(/^.*?[.!?](\s|$)/) || [stripHtml(aboutHtml)])[0].trim();
    const sameAs = [...new Set(blocksText("contact").concat(blocksText("about")).join("\n")
      .match(/https?:\/\/(?:www\.)?(?:instagram\.com|linkedin\.com)\/[^"'\s<>]+/gi) || [])];
    const PERSON_ID = SITE_URL + "/#person";
    const personLd = {
      "@context": "https://schema.org",
      "@graph": [
        { "@type": "Person", "@id": PERSON_ID, name: SITE_NAME, url: SITE_URL + "/",
          description: firstSentence || SITE_DESC,
          jobTitle: "Exhibition Designer, Scenographer and Researcher",
          worksFor: { "@type": "Organization", name: "SALT", url: "https://saltonline.org" },
          address: { "@type": "PostalAddress", addressLocality: "Istanbul", addressCountry: "TR" },
          knowsAbout: ["Exhibition design", "Scenography", "Spatial design", "Communication design", "Curatorial research"],
          ...(OG_DEFAULT ? { image: SITE_URL + "/" + OG_DEFAULT } : {}),
          ...(sameAs.length ? { sameAs } : {}) },
        { "@type": "WebSite", "@id": SITE_URL + "/#website", url: SITE_URL + "/", name: SITE_NAME,
          publisher: { "@id": PERSON_ID }, inLanguage: "en" },
      ],
    };
    add("index.html", { path: "/", title: SITE_NAME, desc: SITE_DESC, image: OG_DEFAULT, ld: personLd });
    add("404.html", { path: "/", title: SITE_NAME, desc: SITE_DESC, image: OG_DEFAULT, noindex: true });
    add("projects/index.html", { path: "/projects/", title: "Works — " + SITE_NAME, desc: "Selected exhibition design, scenography, communication design and programs by " + SITE_NAME + ".", image: OG_DEFAULT });
    const aboutLayout = lay.about || (INFO_PAGES.find((x) => x.id === "about") || {}).layout || [];
    add("about/index.html", { path: "/about/", title: "About — " + SITE_NAME, desc: describeProject({ title: "About" }, aboutLayout), image: OG_DEFAULT,
      ld: { ...personLd, "@graph": [personLd["@graph"][0], { "@type": "ProfilePage", url: SITE_URL + "/about/", mainEntity: { "@id": PERSON_ID } }] } });
    add("contact/index.html", { path: "/contact/", title: "Contact — " + SITE_NAME, desc: "Get in touch with " + SITE_NAME + ".", image: OG_DEFAULT });
    for (const p of pub) {
      const slug = projectSlug(p);
      if (!slug) continue;
      const pl = lay[p.id] || p.layout || [];
      add("projects/" + slug + "/index.html", {
        path: "/projects/" + encodeURIComponent(slug) + "/",
        title: stripHtml(p.title) + " — " + SITE_NAME,
        desc: describeProject(p, pl),
        image: ogFor(p) || OG_DEFAULT,
      });
    }
    const urls = ["/", "/projects/", "/about/", "/contact/", ...pub.map((p) => "/projects/" + encodeURIComponent(projectSlug(p)) + "/")];
    out.push({ path: "sitemap.xml", text: '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
      urls.map((u) => "  <url><loc>" + SITE_URL + u + "</loc></url>").join("\n") + "\n</urlset>\n" });
    out.push({ path: "robots.txt", text: "User-agent: *\nAllow: /\nDisallow: /edit/\nSitemap: " + SITE_URL + "/sitemap.xml\n" });
    // The site's own code: every local script index.html loads (App.jsx, Home.jsx,
    // TopBar.jsx, image-slot.js …), so code changes made here go live with the save.
    const codeFiles = [...srcTpl.matchAll(/<script[^>]*\ssrc="([^"]+)"/gi)].map((m) => m[1].split("?")[0])
      .filter((u) => u && !/^(https?:)?\/\//i.test(u) && !u.startsWith("/") && !u.includes(".."));
    for (const f of [...new Set(codeFiles)].filter((u) => !/\.jsx$/i.test(u))) {
      try { const a = await fetch(f, { cache: "no-store" }); if (a.ok) out.push({ path: f, text: await a.text() }); } catch (e) {}
    }
    // Self-hosted fonts + site icons (binary → base64).
    for (const f of ["fonts/SpaceGrotesk-Variable.woff2", "fonts/Zodiak-Variable.woff2", "fonts/Zodiak-VariableItalic.woff2",
                     "favicon.svg", "favicon-32.png", "apple-touch-icon.png"]) {
      try {
        const fr = await fetch(f);
        if (!fr.ok) continue;
        const bytes = new Uint8Array(await fr.arrayBuffer());
        let bin = ""; for (let i = 0; i < bytes.length; i += 0x8000) bin += String.fromCharCode.apply(null, bytes.subarray(i, i + 0x8000));
        out.push({ path: f, b64: btoa(bin) });
      } catch (e) {}
    }
    return out;
  };
  // Merge any saved header edits over the code project (links array is replaced wholesale).
  const headOverride = headers[baseProject.id] || {};
  // Merge selected override (if undefined in override, use base project's selected).
  const selectedOverride = selectedProjects[baseProject.id];
  const publishedOverride = publishedProjects[baseProject.id];
  const project = { ...baseProject, ...headOverride,
    selected: selectedOverride !== undefined ? selectedOverride : baseProject.selected,
    published: publishedOverride !== undefined ? publishedOverride : (baseProject.published !== false) };

  const defaultLayout = (pid) =>
    ((allProjects.find((p) => p.id === pid) || INFO_PAGES.find((ip) => ip.id === pid) || {}).layout) || [];
  const layout = layouts[project.id] || defaultLayout(project.id);
  const setLayout = (arr) => writeSection("layouts", (m) => ({ ...m, [project.id]: arr }));

  const actions = {
    add: (type) => {
      const id = "b" + Date.now().toString(36);
      const maxY = layout.reduce((m, b) => Math.max(m, b.y + (b.type === "text" || b.type === "link" ? 4 : 8)), 1);
      const nb = type === "image"
        ? { id, type: "image", w: 600, x: 1, y: maxY, ratio: "3/2" }
        : type === "video"
        ? { id, type: "video", w: 800, x: 1, y: maxY, ratio: "16/9", url: "" }
        : type === "link"
        ? { id, type: "link", w: 400, x: 1, y: maxY, href: "", body: ["Link text — edit me, then add a URL in the panel."] }
        : { id, type: "text", w: 500, x: 1, y: maxY, body: ["New text block — edit me in the panel."] };
      setLayout([...layout, nb]);
      setSelBlock(id);
    },
    update: (id, patch) => setLayout(layout.map((b) => (b.id === id ? { ...b, ...patch } : b))),
    del: (id) => { setLayout(layout.filter((b) => b.id !== id)); setSelBlock(null); },
    copy: () => {
      const clean = layout.map((b) => {
        const o = { id: b.id, type: b.type, w: b.w, x: b.x, y: b.y };
        if (b.type === "image") { o.ratio = b.ratio; if (b.caption) o.caption = b.caption; }
        else if (b.type === "video") { o.ratio = b.ratio; o.url = b.url; if (b.caption) o.caption = b.caption; }
        else if (b.type === "link") { o.body = b.body; o.href = b.href; }
        else o.body = b.body;
        return o;
      });
      try { navigator.clipboard.writeText("layout: " + JSON.stringify(clean, null, 2)); } catch (e) {}
      setCopied(true); setTimeout(() => setCopied(false), 1400);
    },
    reset: () => {
      writeSection("layouts", (m) => { const next = { ...m }; delete next[project.id]; return next; });
      setSelBlock(null);
    },
    // Header edits for the OPEN detail project.
    updateHeader: (patch) => writeSection("headers",
      (m) => ({ ...m, [baseProject.id]: { ...(m[baseProject.id] || {}), ...patch } })),
    // Header edits for ANY project by id (used by the editable Projects ledger).
    updateHeaderFor: (pid, patch) => writeSection("headers",
      (m) => ({ ...m, [pid]: { ...(m[pid] || {}), ...patch } })),
    // Selected state toggle — persisted to the project-file sidecar.
    updateSelected: (isSelected) => writeSection("selected",
      (m) => ({ ...m, [baseProject.id]: isSelected })),
    // Published ("Show in website") toggle — persisted to the project-file sidecar.
    updatePublished: (isPublished) => writeSection("published",
      (m) => ({ ...m, [baseProject.id]: isPublished })),
    // Create a new project — persists it to the sidecar (durable) and navigates to it.
    // Homepage pin/unpin and reorder actions
    toggleHomePin: (id) => writeSection("homePinned", (m) => {
      const cur = Object.keys(m).length > 0 ? m : Object.fromEntries(DEFAULT_HOME_ORDER.map((id2,i)=>[id2,i]));
      const next = { ...cur };
      if (id in next) {
        delete next[id];
        const sorted = Object.entries(next).sort((a,b)=>a[1]-b[1]);
        const out = {}; sorted.forEach(([k],i)=>{ out[k]=i; }); return out;
      } else {
        const max = Object.values(next).length > 0 ? Math.max(...Object.values(next)) + 1 : 0;
        return { ...next, [id]: max };
      }
    }),
    moveHomeUp: (id) => writeSection("homePinned", (m) => {
      const src = Object.keys(m).length > 0 ? m : Object.fromEntries(DEFAULT_HOME_ORDER.map((id2,i)=>[id2,i]));
      const sorted = Object.entries(src).sort((a,b)=>a[1]-b[1]);
      const idx = sorted.findIndex(([k])=>k===id); if (idx<=0) return src;
      [sorted[idx-1],sorted[idx]]=[sorted[idx],sorted[idx-1]];
      const out={}; sorted.forEach(([k],i)=>{out[k]=i;}); return out;
    }),
    moveHomeDown: (id) => writeSection("homePinned", (m) => {
      const src = Object.keys(m).length > 0 ? m : Object.fromEntries(DEFAULT_HOME_ORDER.map((id2,i)=>[id2,i]));
      const sorted = Object.entries(src).sort((a,b)=>a[1]-b[1]);
      const idx = sorted.findIndex(([k])=>k===id); if (idx<0||idx>=sorted.length-1) return src;
      [sorted[idx],sorted[idx+1]]=[sorted[idx+1],sorted[idx]];
      const out={}; sorted.forEach(([k],i)=>{out[k]=i;}); return out;
    }),
    updateHomeTitleColor: (id, color) => writeSection("homeTitleColors", (m) => ({ ...m, [id]: color })),
    // ── Top-bar category order ─────────────────────────────────────────────────
    // The list is the source of truth for filter ordering; the TopBar reads it.
    // New tags not in the list auto-appear after it (handled in TopBar), so the
    // top bar stays in sync as projects gain new disciplines.
    moveFilterUp: (i) => writeSection("filterOrder", (m) => {
      const a = normFilterOrder(m);
      if (i > 0 && i < a.length) { const t = a[i-1]; a[i-1] = a[i]; a[i] = t; }
      return a;
    }),
    moveFilterDown: (i) => writeSection("filterOrder", (m) => {
      const a = normFilterOrder(m);
      if (i >= 0 && i < a.length-1) { const t = a[i+1]; a[i+1] = a[i]; a[i] = t; }
      return a;
    }),
    renameFilter: (i, name) => writeSection("filterOrder", (m) => {
      const a = normFilterOrder(m);
      if (i >= 0 && i < a.length) a[i] = String(name || "").toLowerCase().trim();
      return a;
    }),
    addFilterSlot: () => writeSection("filterOrder", (m) => { const a = normFilterOrder(m); a.push(""); return a; }),
    removeFilterSlot: (i) => writeSection("filterOrder", (m) => {
      const a = normFilterOrder(m);
      if (i >= 0 && i < a.length) a.splice(i, 1);
      return a;
    }),
    createProject: (data) => {
      const id = "new-" + Date.now().toString(36);
      const newProject = {
        id,
        title: data.title || "Untitled",
        year: data.year || String(new Date().getFullYear()),
        disciplines: data.disciplines || "",
        tags: data.disciplines || "",
        location: "",
        links: [],
        selected: true, // new projects are in the selected view by default
        published: false, // start as a DRAFT (hidden from the live site) until you publish it
      };
      writeSection("projects", (m) => ({ ...m, [id]: newProject }));
      go("detail", id);
    },
    // "Download update": ONE zip with everything GitHub needs, ready to drag
    // onto the repo's upload page — code, content, page addresses, fonts/icons,
    // only the NEW or CHANGED image files, and (optionally) link-preview pictures.
    exportUpdate: async (withPreviews, onStatus) => {
      const say = onStatus || (() => {});
      if (window.__editSeed) await window.__editSeed;
      say("Building pages…");
      const files = await buildSitePages(!!withPreviews, say);
      files.push({ path: "atelier-content.state.json", text: JSON.stringify(contentRef.current) });
      let record = {};
      try { record = JSON.parse(localStorage.getItem(EXPORTED_KEY)) || {}; } catch (e) {}
      const known = Object.assign({}, PUBLISHED_SHARDS, record);
      const packed = {};
      say("Checking images…");
      const names = window.__imageSlotStore ? await window.__imageSlotStore.listFiles() : [];
      for (const fn of names) {
        // editing page: only files changed in this browser differ from GitHub
        if (window.__EDIT_SITE && !window.__editOverlayHas(fn)) continue;
        try {
          const r = await fetch(fn, { cache: "no-store" });
          if (!r.ok) continue;
          const txt = await r.text();
          if (!txt || txt.length < 2) continue;
          if (fn === "img-index.state.json") { files.push({ path: fn, text: txt }); continue; }
          let h = null;
          try { h = await sha256Hex(txt); } catch (e) {}
          if (h && known[fn] === h) continue; // already on GitHub
          files.push({ path: fn, text: txt });
          if (h) packed[fn] = h;
        } catch (e) {}
      }
      say("Zipping…");
      // GitHub's upload page takes at most 100 files at a time, so a big update
      // is split into several zips (pictures first, pages + code in the last
      // one) — upload them one after another, in order.
      const MAX = 95;
      const media = files.filter((f) => /^media\//.test(f.path)), rest = files.filter((f) => !/^media\//.test(f.path));
      const groups = [];
      for (let i = 0; i < media.length; i += MAX) groups.push(media.slice(i, i + MAX));
      for (let i = 0; i < rest.length; i += MAX) groups.push(rest.slice(i, i + MAX));
      if (!groups.length) groups.push([]);
      const d = new Date(), pad = (n) => String(n).padStart(2, "0");
      const stamp = "site-update-" + d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()) + "-" + pad(d.getHours()) + pad(d.getMinutes());
      for (let g = 0; g < groups.length; g++) {
        const zip = makeZip(groups[g]);
        const name = stamp + (groups.length > 1 ? "-part" + (g + 1) + "of" + groups.length : "") + ".zip";
        const url = URL.createObjectURL(zip);
        const a = document.createElement("a"); a.href = url; a.download = name;
        document.body.appendChild(a); a.click();
        setTimeout(() => { try { document.body.removeChild(a); } catch (e) {} URL.revokeObjectURL(url); }, 4000);
        if (g < groups.length - 1) await new Promise((r) => setTimeout(r, 900));
      }
      try { localStorage.setItem(EXPORTED_KEY, JSON.stringify(Object.assign(record, packed))); } catch (e) {}
      try {
        let kt = {}; try { kt = JSON.parse(localStorage.getItem(EXPORTED_THUMBS_KEY)) || {}; } catch (e) {}
        localStorage.setItem(EXPORTED_THUMBS_KEY, JSON.stringify(Object.assign(kt, files.newThumbs || {})));
        let kf = {}; try { kf = JSON.parse(localStorage.getItem(EXPORTED_FILES_KEY)) || {}; } catch (e) {}
        localStorage.setItem(EXPORTED_FILES_KEY, JSON.stringify(Object.assign(kf, files.newFiles || {})));
      } catch (e) {}
      if (window.__editMarkExported) { window.__editMarkExported(); window.__editRefreshBar && window.__editRefreshBar(); }
      return { files: files.length, images: Object.keys(packed).length, parts: groups.length };
    },
  };

  const selectedBlock = (t.editLayout ? layout.find((b) => b.id === selBlock) : null) || null;

  // Resolve a project's published state (localStorage override wins over code default).
  const isPublished = (p) => {
    const o = publishedProjects[p.id];
    return o !== undefined ? o : (p.published !== false);
  };

  // Previous / next project (project page): steps through the Works list for
  // the current filter, wrapping around; falls back to all published projects
  // when this one isn't in the filtered list.
  let prevP = null, nextP = null;
  if (page === "detail" && routeMerged && window.worksList) {
    let list = window.worksList(mergedProjects, filter, isPublished, t.editLayout);
    if (!list.some((x) => x.id === routeMerged.id)) list = window.worksList(mergedProjects.map((x) => ({ ...x, selected: true })), "all", isPublished, t.editLayout);
    const i = list.findIndex((x) => x.id === routeMerged.id);
    if (i >= 0 && list.length > 1) {
      prevP = list[(i - 1 + list.length) % list.length];
      nextP = list[(i + 1) % list.length];
    }
  }
  // Desktop: ← / → keys move between projects (not while typing or editing).
  React.useEffect(() => {
    if (page !== "detail" || t.editLayout || !prevP || !nextP) return;
    const onKey = (e) => {
      if (e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      const tg = e.target;
      if (tg && (tg.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName))) return;
      if (e.key === "ArrowLeft") go("detail", prevP.id);
      else if (e.key === "ArrowRight") go("detail", nextP.id);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [page, t.editLayout, prevP && prevP.id, nextP && nextP.id]);

  return (
    <div className={"ds-page app page-" + page + (t.editLayout ? " editing" : "")}>
      <SiteCursor editing={t.editLayout} />
      <TopBar page={page} filter={filter} setFilter={setFilterSoft} go={go} projects={mergedProjects} filterOrder={filterOrder} />
      {page === "home" && <Home go={go} setFilter={setFilterSoft} projects={mergedProjects} isPublished={isPublished} editing={t.editLayout} homePinned={homePinned} titleColors={content.homeTitleColors || {}} />}
      {page === "projects" && <Projects projects={mergedProjects} filter={filter} go={go} layouts={layouts}
                                         isPublished={isPublished} editing={t.editLayout} />}
      {page === "detail" && !routeMissing && (
        <Detail project={project} layout={layout} tweaks={t}
                editing={t.editLayout} headOverride={headOverride}
                onHeaderChange={actions.updateHeader}
                selectedId={t.editLayout ? selBlock : null}
                onSelect={setSelBlock} onChange={actions.update}
                prevP={prevP} nextP={nextP} go={go} />
      )}
      {isInfoPage && (
        <InfoGrid page={page} project={project} layout={layout} tweaks={t}
                  editing={t.editLayout}
                  onHeaderChange={actions.updateHeader}
                  selectedId={t.editLayout ? selBlock : null}
                  onSelect={setSelBlock} onChange={actions.update} go={go} />
      )}
      <GridTweaks page={page} t={t} setTweak={setTweak}
                  selected={selectedBlock} actions={actions} copied={copied}
                  projectSelected={project.selected} onProjectSelectedChange={actions.updateSelected}
                  projectPublished={project.published} onProjectPublishedChange={actions.updatePublished}
                  projectHoverImage={page === "detail" && window.previewBlockId ? window.previewBlockId(project, layout) : null}
                  onCreateProject={actions.createProject}
                  homePinned={homePinned} allProjects={mergedProjects} homeTitleColors={content.homeTitleColors || {}} filterOrder={filterOrder} />
    </div>
  );
}
window.App = App;
