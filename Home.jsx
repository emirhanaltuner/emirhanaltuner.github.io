// Home — landing page. ONE large project visual anchored flush to the BOTTOM of the
// screen, horizontally centered, cross-fading through the pinned projects on a timer.
// No text sits on the images. HOVER an image: it turns orange (duotone) and the
// project's title (Zodiak italic), disciplines and year appear over it in blue; the
// whole image is then one link to the project. Rotation keeps going while hovered;
// it pauses only while a file is dragged over the stage, so drops land on the right slot.
// A custom dot cursor follows the mouse on desktop: orange, white over the image.
//
// ── Visuals ──
// Projects with a file in images/<id>.webp show it by default; DRAG a new image onto
// the stage (or click an empty one) to replace it. Drops persist and keep their ratio.
const HOME_IMAGES = {
  "forward-march": "images/forward-march.webp",
  "90s-onstage": "images/90s-onstage.webp",
  "climavore": "images/climavore.webp",
  "no-records": "images/no-records.webp",
  "trash": "images/trash.webp",
  "one-and-many": "images/one-and-many.webp",
  "little-did-they-know": "images/little-did-they-know.webp",
};
// Fixed display order on the landing rotation (first → last).
const HOME_ORDER = [
  "trash", "no-records", "one-and-many", "90s-onstage",
  "climavore", "little-did-they-know", "forward-march",
];
// Natural aspect ratios (w/h) of the default images, so the caption can magnet to the
// image edge before the bitmap has even decoded. A dropped image updates this on load.
const HOME_RATIOS = {
  "forward-march": 1920 / 1440,
  "90s-onstage": 1920 / 1280,
  "three-seas": 1920 / 1280,
  "no-records": 1920 / 1280,
  "trash": 1920 / 1280,
  "one-and-many": 1920 / 1084,
  "little-did-they-know": 1920 / 1280,
};
const ROTATE_MS = 5000; // image changes every 5 seconds

function Home({ go, setFilter, projects, isPublished, editing, homePinned, titleColors }) {
  // Landing shows pinned projects in author-defined order.
  // Fallback to HOME_ORDER+HOME_IMAGES when homePinned is empty.
  const pinned = homePinned || {};
  const pinnedIds = Object.entries(pinned).sort((a,b)=>a[1]-b[1]).map(([id])=>id);
  const shown = pinnedIds
    .map(id => projects.find(p => p.id === id))
    .filter(Boolean)
    .filter((p) => editing || (isPublished ? isPublished(p) : true));
  const [i, setI] = React.useState(0);
  const [paused, setPaused] = React.useState(false);   // file dragged over the stage
  const [hover, setHover] = React.useState(false);     // mouse over the image
  // Phones: each new picture shows in its own colours for a moment, then
  // eases into the orange duotone (CSS keys off .is-toned, mobile only).
  const [toned, setToned] = React.useState(false);
  // (the first picture arrives late in the opening sequence, so it keeps its
  // own colours a little longer)
  const tonedFirst = React.useRef(true);
  React.useEffect(() => {
    setToned(false);
    const t = setTimeout(() => setToned(true), tonedFirst.current ? 2800 : 1600);
    tonedFirst.current = false;
    return () => clearTimeout(t);
  }, [i]);
  const stageRef = React.useRef(null);
  const dragDepth = React.useRef(0);
  // Safety net: any drop / drag end anywhere un-pauses the rotation.
  React.useEffect(() => {
    const reset = () => { dragDepth.current = 0; setPaused(false); };
    window.addEventListener("drop", reset); window.addEventListener("dragend", reset);
    return () => { window.removeEventListener("drop", reset); window.removeEventListener("dragend", reset); };
  }, []);

  React.useEffect(() => {
    // Keeps rotating while hovered too (the title block follows the image);
    // only a file dragged over the stage pauses it.
    if (paused || !shown.length) return;
    const id = setInterval(() => setI((n) => (n + 1) % shown.length), ROTATE_MS);
    return () => clearInterval(id);
  }, [paused, shown.length]);

  const current = shown[i] || shown[0];
  // Caption (phones): the old one fades out, then the new one slides in —
  // the very first one arrives last in the opening sequence (.first).
  const [capI, setCapI] = React.useState(i);
  const [capOut, setCapOut] = React.useState(false);
  const firstCap = React.useRef(true);
  React.useEffect(() => {
    if (capI === i) return;
    let phone = false;
    try { phone = window.matchMedia("(max-width: 1100px)").matches; } catch (e) {}
    if (!phone) { firstCap.current = false; setCapI(i); return; }
    setCapOut(true);
    const t = setTimeout(() => { firstCap.current = false; setCapI(i); setCapOut(false); }, 320);
    return () => clearTimeout(t);
  }, [i]);
  const capP = shown[capI] || current;
  // Disciplines two per line, joined with " + ": a third one starts a new line.
  // "exhibition design, production, communication design" →
  //   Exhibition Design + Production
  //   Communication Design
  const discList = capP ? String(capP.disciplines || capP.tags || "")
    .split(",").map((t) => t.trim()).filter(Boolean)
    .map((t) => t.replace(/\b\w/g, (c) => c.toUpperCase())) : [];
  const discLines = [];
  for (let k = 0; k < discList.length; k += 2) discLines.push(discList.slice(k, k + 2).join(" + "));

  return (
    <div className="home-hero fade">
      {/* Mobile-only minimal landing: centered logo with works / about / contact
          below, on flat cream (no image). Hidden on desktop via CSS. */}
      <nav className="home-mobile-nav">
        <button className="hm-logo" onClick={() => go("home")} aria-label="home">
          <SiteLogo />
        </button>
        <div className="hm-links">
          <button className="hm-link" onClick={() => { if (setFilter) setFilter("all"); go("projects"); }}>Works</button>
          <button className="hm-link" onClick={() => go("about")}>About</button>
          <button className="hm-link" onClick={() => go("contact")}>Contact</button>
        </div>
      </nav>
      <div className={"home-stage" + (hover && !editing && !paused ? " is-hover" : "") + (paused ? " is-drag" : "") + (toned ? " is-toned" : "")} ref={stageRef}
           onDragEnter={() => { dragDepth.current++; setPaused(true); }}
           onDragLeave={() => { dragDepth.current = Math.max(0, dragDepth.current - 1); if (!dragDepth.current) setPaused(false); }}
           onDrop={() => { dragDepth.current = 0; setPaused(false); }}>
        <div className="home-figure">
          {shown.map((p, idx) => {
            const src = HOME_IMAGES[p.id];
            return (
              <image-slot key={p.id} id={"home-" + p.id} alt={"Emirhan Altuner, " + String(p.title || "").replace(/<[^>]*>/g, "")} shape="rect" fit="cover" position="50% 50%"
                          {...(src ? { src } : {})} data-store-width="2600" data-store="home"
                          class={idx === i ? "on" : ""}
                          placeholder={"drop image — " + p.title}></image-slot>
            );
          })}
          <div className="home-tint" aria-hidden="true"></div>
          {current && !editing && (
            <button type="button" className="home-hit"
                    aria-label={"Open " + current.title}
                    onMouseEnter={() => setHover(true)} onMouseLeave={() => setHover(false)}
                    onClick={() => go("detail", current.id)}>
              {/* desktop: laid out on the picture (display:contents);
                  mobile: a caption under the picture */}
              <span className={"home-cap" + (firstCap.current ? " first" : "") + (capOut ? " out" : "")} key={capP.id}>
                <span className="home-ttl">{capP.title}</span>
                {discLines.length > 0 && (
                  <span className="home-sub">
                    {discLines.map((l, k) => <span key={k} className="home-sub-line">{l}</span>)}
                  </span>
                )}
                {capP.year && <span className="home-sub home-yr">{capP.year}</span>}
              </span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
window.Home = Home;


// SiteCursor — the dot cursor, on every page (desktop / fine pointer only).
// Orange dot; grows over links & buttons; over a picture-link (the landing image,
// a Works row) it grows and turns white with an orange outline.
function SiteCursor({ editing }) {
  const dotRef = React.useRef(null);
  React.useEffect(() => {
    const fine = window.matchMedia && window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const dot = dotRef.current;
    if (!fine || !dot) return;
    const move = (e) => {
      dot.style.transform = "translate(" + e.clientX + "px," + e.clientY + "px) translate(-50%,-50%)";
      dot.classList.add("show");
      const t = e.target && e.target.closest ? e.target : null;
      // over the editing panel the normal pointer shows instead of the dot
      if (t && t.closest(".twk-panel")) { dot.classList.remove("show"); return; }
      const img = !!(t && t.closest(".home-hit, .work-row"));
      dot.classList.toggle("on-img", img);
      dot.classList.toggle("on-link", !img && !!(t && t.closest("button, a, [role=button]")));
    };
    const leave = () => dot.classList.remove("show");
    window.addEventListener("mousemove", move, { passive: true });
    document.addEventListener("mouseleave", leave);
    return () => { window.removeEventListener("mousemove", move); document.removeEventListener("mouseleave", leave); };
  }, [editing]);
  if (editing) return null;
  // Portalled to <body> so no page's transformed wrapper can pin it.
  return ReactDOM.createPortal(<div className="home-cursor" ref={dotRef} aria-hidden="true"></div>, document.body);
}
window.SiteCursor = SiteCursor;
