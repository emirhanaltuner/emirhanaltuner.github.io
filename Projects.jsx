// Projects — hairline works ledger. Desktop look (big Zodiak Light titles on orange
// hairlines) lives in the .page-projects CSS; mobile keeps its own compact list.
//
// Hover (desktop, fine pointer): the title glides right and turns orange italic,
// and the project's first image pops up beside the mouse and follows it with a
// soft, eased lag. Images load only once a row has been hovered.
//
// Rows always navigate to the detail page on click. Title / year / categories are
// edited on each project's detail page; App feeds this list header-merged projects.

// The preview picture of a project: the image chosen in the panel on its page
// ("Works hover image", stored as p.hoverImage), else the first image on its
// page (top-most, then left-most).
function previewBlockId(p, layout) {
  const imgs = (layout || []).filter((x) => x.type === "image");
  if (p.hoverImage && imgs.some((b) => b.id === p.hoverImage)) return p.hoverImage;
  const b = imgs.slice().sort((a, c) => (a.y - c.y) || (a.x - c.x))[0];
  return b ? b.id : null;
}
window.previewBlockId = previewBlockId;
function previewSlotId(p, layouts) {
  const id = previewBlockId(p, (layouts && layouts[p.id]) || p.layout || []);
  return id ? p.id + "-" + id : null;
}

function Projects({ projects, filter, go, isPublished, editing, layouts }) {
  const rows = projects.
  filter((p) => filter === "all" ? p.selected !== false
    : (window.catMatches ? window.catMatches(filter, p) : (p.disciplines || p.tags || "").toLowerCase().includes(filter)))
  // Drafts ("Show in website" off) are hidden from the live ledger. In Edit mode they
  // stay listed (marked "draft") so you can reach and keep working on them.
  .filter((p) => editing || (isPublished ? isPublished(p) : true))
  // newest first — sort by year descending (stable, so same-year order is preserved)
  .slice().
  sort((a, b) => Number(b.year) - Number(a.year));

  // ── Cursor-following preview ──
  const [hoverSlot, setHoverSlot] = React.useState(null);
  const [seen, setSeen] = React.useState([]);          // slots hovered at least once (lazy load)
  const boxRef = React.useRef(null);
  const enabled = React.useMemo(() => {
    try { return window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1101px)").matches; }
    catch (e) { return false; }
  }, []);
  React.useEffect(() => {
    if (!enabled) return;
    const target = { x: -9999, y: -9999 }, cur = { x: -9999, y: -9999 };
    let raf = 0, first = true;
    const place = () => {
      const box = boxRef.current;
      if (box) {
        const w = box.offsetWidth, h = box.offsetHeight;
        // beside the cursor (to its right, a bit above), kept inside the window
        const tx = Math.min(target.x + 28, window.innerWidth - w - 16);
        const ty = Math.max(16, Math.min(target.y - h * 0.36, window.innerHeight - h - 16));
        if (first) { cur.x = tx; cur.y = ty; first = false; }
        cur.x += (tx - cur.x) * 0.16;      // soft lag
        cur.y += (ty - cur.y) * 0.16;
        box.style.transform = "translate3d(" + cur.x.toFixed(1) + "px," + cur.y.toFixed(1) + "px,0)";
      }
      raf = requestAnimationFrame(place);
    };
    const move = (e) => { target.x = e.clientX; target.y = e.clientY; };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(place);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, [enabled]);
  const enter = (slot) => {
    if (!enabled || editing || !slot) return;
    setHoverSlot(slot);
    setSeen((s) => (s.includes(slot) ? s : [...s, slot]));
  };

  return (
    <div className="projects fade">
      <div className="works2">
        {rows.map((p) => {
        const draft = isPublished && !isPublished(p);
        const slot = previewSlotId(p, layouts);
        return (
          <div className={"work-row" + (draft ? " is-draft" : "")} key={p.id} onClick={() => go("detail", p.id)}
               onMouseEnter={() => enter(slot)} onMouseLeave={() => setHoverSlot(null)}>
            <div className="w-ttl">
              {p.title}
              {draft && <span className="draft-tag">draft</span>}
            </div>
            <div className="w-yr">{p.year}</div>
            <div className="w-tags">{String(p.disciplines || p.tags || "").split(",").map((t) => t.trim()).filter(Boolean)
              .map((t) => t.replace(/\b\w/g, (c) => c.toUpperCase())).join(", ")}</div>
          </div>
        );
        })}
      </div>
      {/* Portalled to <body>: .projects' fade-in animation leaves a transform that
          would otherwise pin this position:fixed preview to the list. */}
      {enabled && ReactDOM.createPortal(
        <div className={"work-preview" + (hoverSlot && !editing ? " on" : "")} ref={boxRef} aria-hidden="true">
          <div className="wp-inner">
            {seen.map((id) => (
              <image-slot key={id} id={id} shape="rect" fit="cover" position="50% 50%"
                          class={id === hoverSlot ? "on" : ""}></image-slot>
            ))}
          </div>
        </div>,
        document.body)}
    </div>);

}
window.Projects = Projects;
