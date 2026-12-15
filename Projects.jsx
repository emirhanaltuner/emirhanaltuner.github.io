// Projects — hairline works ledger. Desktop look (big Zodiak Light titles on orange
// hairlines) lives in the .page-projects CSS; mobile keeps its own compact list.
//
// Hover (desktop, fine pointer): the title glides right and turns orange italic,
// and the project's first image pops up beside the mouse and follows it with a
// soft, eased lag. Preview images are preloaded in the background on open.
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
// The preview picture's proportion (w/h), from its block on the project page
// (e.g. "4/5" → 0.8). The preview box takes this shape, its LONG side always
// the same length — landscape, portrait and square all read at one size.
function previewRatio(p, layouts) {
  const lay = (layouts && layouts[p.id]) || p.layout || [];
  const id = previewBlockId(p, lay);
  const b = id && lay.find((x) => x.id === id);
  const [w, h] = String((b && b.ratio) || "3/2").split("/").map(Number);
  return w > 0 && h > 0 ? w / h : 1.5;
}
function previewSlotId(p, layouts) {
  const id = previewBlockId(p, (layouts && layouts[p.id]) || p.layout || []);
  return id ? p.id + "-" + id : null;
}

// ── Background: a soft colour glow from an edge of the page, picked at random
// (colour + position) on load and again on every project hover, cross-faded.
// Colours are not tied to projects. The glow stays near the edges; the middle
// of the page stays cream.
const WORKS_BG_COLORS = ["#efb34d", "#e8914a", "#e88f7b", "#ecdb9a", "#b8ae6f", "#f3d244", "#f2a27c"];
// Directions the glow can rise from (CSS gradient angles): bottom-left corner,
// bottom-right corner, the bottom edge; each varies a little at random.
const WORKS_BG_DIRS = [[30, 55], [305, 330], [-8, 8]];
function worksBgGradient(color, angle, flatBottom) {
  const h = color.replace("#", ""), r = parseInt(h.slice(0, 2), 16), g = parseInt(h.slice(2, 4), 16), b = parseInt(h.slice(4, 6), 16);
  const c = (a) => "rgba(" + r + "," + g + "," + b + "," + a + ")";
  // phones: hold the full colour along the bottom edge so it meets the strip
  // under Safari's bottom bar without a visible seam
  if (flatBottom) return "linear-gradient(0deg, " + c(0.92) + " 0%, " + c(0.92) + " 5%, " + c(0.55) + " 22%, " + c(0.18) + " 42%, " + c(0) + " 62%)";
  return "linear-gradient(" + angle + "deg, " + c(0.92) + " 0%, " + c(0.55) + " 18%, " + c(0.18) + " 40%, " + c(0) + " 62%)";
}

// The Works list for a filter, in display order — shared with the project
// page's previous / next links so they step through exactly this list.
function worksList(projects, filter, isPublished, editing) {
  return projects.
  filter((p) => filter === "everything" ? true : filter === "all" ? p.selected !== false
    : (window.catMatches ? window.catMatches(filter, p) : (p.disciplines || p.tags || "").toLowerCase().includes(filter)))
  // Drafts ("Show in website" off) are hidden from the live ledger. In Edit mode they
  // stay listed (marked "draft") so you can reach and keep working on them.
  .filter((p) => editing || (isPublished ? isPublished(p) : true))
  // newest first — sort by year descending (stable, so same-year order is preserved)
  .slice().
  sort((a, b) => Number(b.year) - Number(a.year));
}
window.worksList = worksList;

function Projects({ projects, filter, go, isPublished, editing, layouts }) {
  const rows = worksList(projects, filter, isPublished, editing);

  // ── Cursor-following preview ──
  const [hoverSlot, setHoverSlot] = React.useState(null);
  const [seen, setSeen] = React.useState([]);          // slots hovered at least once (lazy load)
  const boxRef = React.useRef(null);
  const enabled = React.useMemo(() => {
    try { return window.matchMedia("(hover: hover) and (pointer: fine) and (min-width: 1101px)").matches; }
    catch (e) { return false; }
  }, []);
  // Visibility as seen by the animation loop: when the preview (re)appears after
  // being hidden for a moment, it snaps to the cursor and fades in on the spot
  // instead of sliding over from where it last was (or from off-screen).
  const showRef = React.useRef({ on: false, hiddenAt: 0, snap: true });
  React.useEffect(() => {
    const st = showRef.current, on = !!(hoverSlot && !editing);
    if (on && !st.on && performance.now() - st.hiddenAt > 300) st.snap = true;
    if (!on && st.on) st.hiddenAt = performance.now();
    st.on = on;
  }, [hoverSlot, editing]);
  React.useEffect(() => {
    if (!enabled) return;
    const target = { x: 0, y: 0 }, cur = { x: 0, y: 0 };
    let raf = 0, moved = false;
    const place = () => {
      const box = boxRef.current;
      if (box && moved) {
        const w = box.offsetWidth, h = box.offsetHeight;
        // beside the cursor (to its right, a bit above), kept inside the window
        const tx = target.x + 28; // free to run off the right edge
        const ty = Math.max(16, Math.min(target.y - h * 0.36, window.innerHeight - h - 16));
        if (showRef.current.snap) { cur.x = tx; cur.y = ty; showRef.current.snap = false; }
        cur.x += (tx - cur.x) * 0.16;      // soft lag
        cur.y += (ty - cur.y) * 0.16;
        box.style.transform = "translate3d(" + cur.x.toFixed(1) + "px," + cur.y.toFixed(1) + "px,0)";
      }
      raf = requestAnimationFrame(place);
    };
    const move = (e) => { target.x = e.clientX; target.y = e.clientY; moved = true; };
    window.addEventListener("mousemove", move, { passive: true });
    raf = requestAnimationFrame(place);
    return () => { window.removeEventListener("mousemove", move); cancelAnimationFrame(raf); };
  }, [enabled]);
  // background cross-fade between two stacked layers
  const bgA = React.useRef(null), bgB = React.useRef(null);
  const bgState = React.useRef({ active: 0, key: "" });
  const nextBg = React.useCallback(() => {
    const st = bgState.current, layers = [bgA.current, bgB.current];
    if (!layers[0] || !layers[1]) return;
    let color, at, key, guard = 0;
    do {
      color = WORKS_BG_COLORS[Math.floor(Math.random() * WORKS_BG_COLORS.length)];
      // phones: the glow always rises from the bottom edge, so the strip under
      // Safari's bottom bar can carry the same colour (see below)
      const d = mobileRef.current ? 2 : Math.floor(Math.random() * WORKS_BG_DIRS.length), [lo, hi] = WORKS_BG_DIRS[d];
      at = Math.round(lo + Math.random() * (hi - lo));
      key = color + "|" + d;
    } while ((key === st.key || (st.key && st.key.split("|")[0] === color)) && ++guard < 12);
    const incoming = layers[1 - st.active], outgoing = layers[st.active];
    incoming.style.backgroundImage = worksBgGradient(color, at, mobileRef.current);
    incoming.classList.add("on"); outgoing.classList.remove("on");
    st.active = 1 - st.active; st.key = key;
    // Safari (iPhone) never draws fixed layers under its bottom bar — it shows
    // the page's own background there. Give the page the glow's bottom colour
    // (92% of it over the cream) so the gradient appears to run to the edge.
    if (mobileRef.current) {
      const h = color.replace("#", ""), mix = (i, c) => Math.round(parseInt(h.slice(i, i + 2), 16) * 0.92 + c * 0.08);
      const bottom = "rgb(" + mix(0, 245) + "," + mix(2, 240) + "," + mix(4, 235) + ")";
      document.documentElement.style.backgroundColor = bottom;
      document.body.style.backgroundColor = "transparent";   // let the page canvas show (the glow layer covers the screen itself)
    }
  }, []);
  const mobileRef = React.useRef(false);
  // leaving Works: the page goes back to plain cream
  React.useEffect(() => () => {
    document.documentElement.style.backgroundColor = "";
    document.body.style.backgroundColor = "";
  }, []);
  React.useEffect(() => { nextBg(); }, [nextBg]);
  const lastRow = React.useRef(null);
  // Preload: shortly after the page opens, mount every listed project's
  // preview picture in the (hidden) preview box, a few at a time from the top
  // of the list down, so hovering shows it at once instead of fetching then.
  // Phones / narrow screens: no hover, so the row crossing the middle of the
  // screen while you scroll becomes the "active" one (title slides right,
  // orange italic) and its picture shows as a thumbnail bottom-right.
  const mobile = React.useMemo(() => {
    try { return !enabled && window.matchMedia("(max-width: 1100px)").matches; } catch (e) { return false; }
  }, [enabled]);
  mobileRef.current = mobile;
  const listRef = React.useRef(null);
  const holdRef = React.useRef(null);   // {id, until}: keep the returned-to row active briefly
  // Back from a project page: land on that project's row, not the top.
  React.useEffect(() => {
    const id = window.__worksReturnTo;
    window.__worksReturnTo = null;
    if (!id || !listRef.current) return;
    holdRef.current = { id, until: performance.now() + 600 };
    const el = listRef.current.querySelector('.work-row[data-pid="' + String(id).replace(/"/g, "") + '"]');
    if (el) {
      const r = el.getBoundingClientRect();
      window.scrollTo(0, Math.max(0, window.scrollY + r.top - window.innerHeight * 0.4));
    }
  }, []);
  const [activeId, setActiveId] = React.useState(null);
  const rowIds = rows.map((p) => p.id).join("|");
  React.useEffect(() => {
    if (!mobile || editing) { setActiveId(null); return; }
    let raf = 0;
    const pick = () => {
      raf = 0;
      const list = listRef.current;
      if (!list) return;
      const hold = holdRef.current;
      if (hold && performance.now() < hold.until) { setActiveId(hold.id); return; }
      // Every project gets an equal share of the scroll: how far down the page
      // you are picks the project (top → first, bottom → last, each one in
      // between in turn), so none is skipped or flicks past.
      const rowsEl = list.querySelectorAll(".work-row[data-pid]");
      if (!rowsEl.length) return;
      const max = Math.max(1, document.documentElement.scrollHeight - window.innerHeight);
      const prog = Math.min(1, Math.max(0, window.scrollY / max));
      const idx = Math.min(rowsEl.length - 1, Math.floor(prog * rowsEl.length));
      setActiveId(rowsEl[idx].getAttribute("data-pid"));
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(pick); };
    pick();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [mobile, editing, rowIds]);
  // Phones: a title that would wrap onto two lines once it turns italic
  // (italic Medium is wider) is set on two lines from the start, broken at the
  // same place, so nothing jumps when a project becomes the active one.
  React.useLayoutEffect(() => {
    if (!mobile) return;
    const fit = () => {
      const list = listRef.current;
      if (!list) return;
      list.querySelectorAll(".work-row > .w-ttl").forEach((el) => {
        el.style.maxWidth = "";
        const cs = getComputedStyle(el);
        const measure = (style, weight, text) => {
          const probe = document.createElement("span");
          probe.textContent = text == null ? el.textContent : text;
          probe.style.cssText = "position:absolute;visibility:hidden;white-space:nowrap;font-style:" + style + ";font-weight:" + weight +
            ";font-family:" + cs.fontFamily + ";font-size:" + cs.fontSize + ";letter-spacing:" + cs.letterSpacing;
          document.body.appendChild(probe);
          const w = probe.offsetWidth;
          probe.remove();
          return w;
        };
        const avail = el.parentElement.clientWidth - 4;
        const regW = measure("normal", cs.fontWeight), itW = measure("italic", 500);
        const regLines = Math.ceil(regW / avail), itLines = Math.ceil(itW / avail);
        // regular would sit on fewer lines than italic → break it where the
        // italic breaks: the width of italic's first line ("Little Did They")
        // — so both read "Little Did They / Know".
        if (regLines < itLines) {
          const words = el.textContent.trim().split(/\s+/);
          let firstW = 0;
          for (let k = 1; k < words.length; k++) {
            const w = measure("italic", 500, words.slice(0, k).join(" "));
            if (w > avail) break;
            firstW = w;
          }
          if (firstW) el.style.maxWidth = Math.ceil(firstW) + 3 + "px";
        }
      });
    };
    fit();
    window.addEventListener("resize", fit);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(fit);
    return () => window.removeEventListener("resize", fit);
  }, [mobile, rowIds]);

  // Phones: one glow per visit — it stays while you scroll, and changes only
  // when you pick another category.
  const firstFilter = React.useRef(true);
  React.useEffect(() => {
    if (firstFilter.current) { firstFilter.current = false; return; }
    if (mobile) nextBg();
  }, [filter]);
  React.useEffect(() => { if (activeId) lastRow.current = activeId; }, [activeId]);
  const activeProject = activeId ? rows.find((p) => p.id === activeId) : null;
  const activeSlot = activeProject ? previewSlotId(activeProject, layouts) : null;
  // Make sure the active project's picture is mounted right away (don't wait
  // for the background preload to reach it).
  React.useEffect(() => {
    if (activeSlot) setSeen((s) => (s.includes(activeSlot) ? s : [...s, activeSlot]));
  }, [activeSlot]);

  const slotKey = editing || !(enabled || mobile) ? "" : rows.map((p) => previewSlotId(p, layouts)).filter(Boolean).join("|");
  React.useEffect(() => {
    if (!slotKey) return;
    const queue = slotKey.split("|");
    let i = 0, t = 0;
    const step = () => {
      const batch = queue.slice(i, i + 3); i += 3;
      setSeen((s) => { const add = batch.filter((id) => !s.includes(id)); return add.length ? [...s, ...add] : s; });
      if (i < queue.length) t = setTimeout(step, 180);
    };
    t = setTimeout(step, 250);
    return () => clearTimeout(t);
  }, [slotKey]);

  const hoverRatioRef = React.useRef(1.5);
  if (hoverSlot) { const hp = rows.find((p) => previewSlotId(p, layouts) === hoverSlot); if (hp) hoverRatioRef.current = previewRatio(hp, layouts); }
  const hoverRatio = hoverRatioRef.current;

  const enter = (slot, pid) => {
    if (pid && pid !== lastRow.current) { lastRow.current = pid; nextBg(); }
    if (!enabled || editing || !slot) return;
    setHoverSlot(slot);
    setSeen((s) => (s.includes(slot) ? s : [...s, slot]));
  };

  return (
    <div className="projects fade">
      <div className="works2" ref={listRef} key={filter}>
        {rows.map((p) => {
        const draft = isPublished && !isPublished(p);
        const slot = previewSlotId(p, layouts);
        return (
          <div className={"work-row" + (draft ? " is-draft" : "") + (p.id === activeId ? " is-active" : "")} key={p.id}
               data-pid={p.id} onClick={() => go("detail", p.id)}
               onMouseEnter={() => enter(slot, p.id)} onMouseLeave={() => setHoverSlot(null)}>
            <div className="w-ttl">
              {p.title}
              {draft && <span className="draft-tag">draft</span>}
            </div>
            <div className="w-meta">
              <div className="w-yr">{p.year}</div>
              <div className="w-tags">{String(p.disciplines || p.tags || "").split(",").map((t) => t.trim()).filter(Boolean)
                .map((t) => t.replace(/\b\w/g, (c) => c.toUpperCase())).join(", ")}</div>
            </div>
          </div>
        );
        })}
      </div>
      {ReactDOM.createPortal(
        <div className="works-bg" aria-hidden="true"><div ref={bgA}></div><div ref={bgB}></div></div>,
        document.body)}
      {/* Portalled to <body>: .projects' fade-in animation leaves a transform that
          would otherwise pin this position:fixed preview to the list. */}
      {enabled && ReactDOM.createPortal(
        <div className={"work-preview" + (hoverSlot && !editing ? " on" : "")} ref={boxRef} aria-hidden="true"
             style={{ "--r": hoverRatio }}>
          <div className="wp-inner">
            {seen.map((id) => (
              <image-slot key={id} id={id} shape="rect" fit="cover" position="50% 50%" data-thumb=""
                          class={id === hoverSlot ? "on" : ""}></image-slot>
            ))}
          </div>
        </div>,
        document.body)}
      {mobile && !editing && ReactDOM.createPortal(
        <div className={"work-thumb" + (activeSlot ? " on" : "")} aria-hidden="true"
             style={{ "--r": activeProject ? previewRatio(activeProject, layouts) : 1.5 }}>
          {seen.map((id) => (
            <image-slot key={id} id={id} shape="rect" fit="cover" position="50% 50%" data-thumb=""
                        class={id === activeSlot ? "on" : ""}
                        style={{ opacity: id === activeSlot ? 1 : 0, zIndex: id === activeSlot ? 2 : 1 }}></image-slot>
          ))}
        </div>,
        document.body)}
    </div>);

}
window.Projects = Projects;
