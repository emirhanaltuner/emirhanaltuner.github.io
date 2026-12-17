
// Detail — project page. A 220px top area holds the title; the title→meta and
// meta→links rhythm is 50px each for clean space. The header width matches the grid
// width below it, flush-left, so everything aligns. Media (images + text) lives in
// the per-project 2D coordinate grid (see MediaGrid.jsx).
//
// HEADER EDITING: when Edit mode (Tweaks → Edit mode) is on, the title, year,
// location, disciplines and links become click-to-edit in place. Edits commit on
// blur and persist to localStorage (see App.jsx updateHeader / atelier:headers:v1).

// Format a location string as "VENUE • City, Country": the first comma-separated
// segment is the venue (uppercased + bold), the remainder follows a bullet separator.
function formatLocation(loc) {
  const parts = String(loc).split(",").map((s) => s.trim()).filter(Boolean);
  const venue = parts.shift() || "";
  const rest = parts.join(", ");
  return (
    <strong className="loc">
      <span className="loc-venue">{venue.toUpperCase()}</span>
      {rest && <React.Fragment>{" "}<span className="loc-rest"><span className="loc-dot">• </span>{rest}</span></React.Fragment>}
    </strong>
  );
}

// Editable — an uncontrolled contentEditable field. Seeds its text from `value` and
// commits the trimmed text on blur. Single-line fields blur on Enter; multi-line is
// off by default. Shows `placeholder` (via CSS) when empty.
function Editable({ tag, value, placeholder, className, onCommit }) {
  const Tag = tag || "span";
  const ref = React.useRef(null);
  // Keep the DOM text in sync when value changes from outside (e.g. project switch),
  // but never while the field is focused so we don't fight the caret.
  React.useEffect(() => {
    const el = ref.current;
    if (!el || el === document.activeElement) return;
    if (el.textContent !== (value || "")) el.textContent = value || "";
  }, [value]);
  return (
    <Tag ref={ref} className={"editable" + (className ? " " + className : "")}
         contentEditable suppressContentEditableWarning spellCheck={false}
         data-empty={!value} data-placeholder={placeholder || ""}
         onFocus={(e) => { if (!e.currentTarget.textContent) e.currentTarget.textContent = ""; }}
         onInput={(e) => e.currentTarget.setAttribute("data-empty", !e.currentTarget.textContent.trim())}
         onKeyDown={(e) => { if (e.key === "Enter") { e.preventDefault(); e.currentTarget.blur(); } }}
         onBlur={(e) => onCommit((e.currentTarget.textContent || "").trim())} />
  );
}
// Shared so the Projects ledger can reuse the same click-to-edit field.
window.Editable = Editable;

function Detail({ project, layout, tweaks, editing, headOverride, onHeaderChange,
                  selectedId, onSelect, onChange, prevP, nextP, go }) {
  const p = project;
  const gw = (tweaks && tweaks.gridWidth) || 1400;
  // When the venue doesn't fit beside the year it starts a new line; then the
  // "|" after the year is dropped (measured with it shown, so it can't flicker).
  const metaRef = React.useRef(null);
  React.useLayoutEffect(() => {
    const el = metaRef.current;
    if (!el) return;
    const check = () => {
      const yr = el.firstElementChild, loc = el.querySelector(".loc");
      el.classList.remove("loc-wrapped");
      if (yr && loc && loc.offsetTop > yr.offsetTop + 4) el.classList.add("loc-wrapped");
    };
    check();
    const ro = window.ResizeObserver ? new ResizeObserver(check) : null;
    if (ro) ro.observe(el);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(check);
    return () => { if (ro) ro.disconnect(); };
  }, [p.id, p.year, p.location, editing]);
  const change = onHeaderChange || (() => {});

  // Phones: tapping a picture shows a small expand button in its corner;
  // tapping that opens the picture full screen. (A tap is a click; a swipe
  // that scrolls the page is not, so scrolling never opens anything.)
  const [zoomSrc, setZoomSrc] = React.useState(null);
  const [zoomOn, setZoomOn] = React.useState(false);
  React.useEffect(() => {
    if (editing) return;
    let btn = null, timer = 0, shownAt = 0;
    const hide = () => { clearTimeout(timer); if (btn) { btn.remove(); btn = null; } };
    const onClick = (e) => {
      if (!window.matchMedia("(max-width:1100px)").matches) return;
      if (e.target.closest && e.target.closest(".zoom-btn")) return;
      const slot = e.target.closest && e.target.closest(".grid-mobile image-slot[data-filled]");
      if (!slot || slot.closest(".gv-facade")) { hide(); return; }
      const img = slot.shadowRoot && slot.shadowRoot.querySelector(".frame img");
      const src = img && (img.currentSrc || img.src);
      const block = slot.closest(".grid-block");
      if (!src || !block) return;
      hide();
      btn = document.createElement("button");
      btn.type = "button"; btn.className = "zoom-btn"; btn.setAttribute("aria-label", "View larger");
      btn.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="M14 4h6v6M20 4l-7 7M10 20H4v-6M4 20l7-7"/></svg>';
      btn.onclick = (ev) => { ev.stopPropagation(); hide(); setZoomSrc(src); requestAnimationFrame(() => requestAnimationFrame(() => setZoomOn(true))); };
      // top-right of the picture, kept below the sticky header if the
      // picture's top is hidden under it
      const head = document.querySelector(".topbar");
      const hb = head ? head.getBoundingClientRect().bottom : 0;
      const bt = block.getBoundingClientRect().top;
      if (bt < hb) btn.style.top = (hb - bt + 10) + "px";
      block.appendChild(btn);
      shownAt = window.scrollY;
      timer = setTimeout(hide, 3500);
    };
    const onScroll = () => { if (btn && Math.abs(window.scrollY - shownAt) > 40) hide(); };
    document.addEventListener("click", onClick);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => { document.removeEventListener("click", onClick); window.removeEventListener("scroll", onScroll); hide(); };
  }, [editing, p.id]);
  const closeZoom = () => { setZoomOn(false); setTimeout(() => setZoomSrc(null), 300); };
  React.useEffect(() => {
    if (!zoomSrc) return;
    const k = (e) => { if (e.key === "Escape") closeZoom(); };
    document.addEventListener("keydown", k);
    const o = document.body.style.overflow; document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", k); document.body.style.overflow = o; };
  }, [zoomSrc]);

  // Links. Every project page carries // saltonline.org by default; if the project's
  // own links don't already include it, it's prepended — UNLESS the links have been
  // user-edited (headOverride has a `links` key), in which case the stored array is
  // authoritative and the auto-prepend steps aside so removals stick.
  const SALT = { label: "// saltonline.org", href: "https://saltonline.org" };
  const ownLinks = p.links || [];
  const linksEdited = !!(headOverride && Object.prototype.hasOwnProperty.call(headOverride, "links"));
  const hasSalt = ownLinks.some((l) => {
    const label = typeof l === "string" ? l : l.label;
    return /saltonline\.org/i.test(label);
  });
  const links = linksEdited ? ownLinks : (hasSalt ? ownLinks : [SALT, ...ownLinks]);
  // Normalize to {label, href} objects for editing/rendering.
  const linkObjs = links.map((l) => (typeof l === "string" ? { label: l, href: "" } : { label: l.label, href: l.href || "" }));

  const commitLinks = (arr) => change({ links: arr.map((l) => ({ label: l.label, href: l.href })) });
  const setLink = (i, patch) => commitLinks(linkObjs.map((l, j) => (j === i ? { ...l, ...patch } : l)));
  const addLink = () => commitLinks([...linkObjs, { label: "// link", href: "" }]);
  const removeLink = (i) => commitLinks(linkObjs.filter((_, j) => j !== i));

  return (
    <div className="wrap-wide detail-wide fade">
      {zoomSrc && ReactDOM.createPortal(
        <div className={"zoom-view" + (zoomOn ? " on" : "")} onClick={closeZoom} role="dialog" aria-label={p.title}>
          <img src={zoomSrc} alt={"Emirhan Altuner, " + String(p.title || "").replace(/<[^>]*>/g, "")} />
          <button type="button" className="zoom-close" aria-label="Close" onClick={closeZoom}>×</button>
        </div>, document.body)}
      <div className={"detail-head" + (editing ? " editing-head" : "")} style={{ width: gw }}>
        {editing
          ? <Editable tag="h1" className="detail-title" value={p.title} placeholder="Project title"
                      onCommit={(v) => change({ title: v })} />
          : <h1 className="detail-title">{p.title}</h1>}

        {editing ? (
          <div className="detail-meta">
            <Editable className="meta-edit" value={p.year} placeholder="year"
                      onCommit={(v) => change({ year: v })} />
            <span className="sep">|</span>
            <Editable className="meta-edit" value={p.location} placeholder="venue, city, country"
                      onCommit={(v) => change({ location: v })} />
            <span className="sep">|</span>
            <Editable className="meta-edit disc" value={p.disciplines} placeholder="disciplines"
                      onCommit={(v) => change({ disciplines: v })} />
          </div>
        ) : (
          <div className="detail-meta" ref={metaRef}>
            <span>{p.year}</span>
            {p.location &&
              <React.Fragment><span className="sep sep-loc">|</span>{formatLocation(p.location)}</React.Fragment>}
            {p.disciplines &&
              <React.Fragment><span className="sep sep-disc">|</span><span className="disc">{String(p.disciplines).replace(/\b\w/g, (c) => c.toUpperCase())}</span></React.Fragment>}
          </div>
        )}

        {editing ? (
          <div className="detail-links editing-links">
            {linkObjs.map((l, i) => (
              <div className="dlink-edit" key={i}>
                <Editable className="dlink dlink-label" value={l.label} placeholder="// label"
                          onCommit={(v) => setLink(i, { label: v })} />
                <input className="dlink-href" type="text" placeholder="https://…" spellCheck={false}
                       value={l.href}
                       onChange={(e) => setLink(i, { href: e.target.value })} />
                <button type="button" className="dlink-del" title="Remove link"
                        onClick={() => removeLink(i)}>×</button>
              </div>
            ))}
            {linkObjs.length < 3 &&
              <button type="button" className="dlink-add" onClick={addLink}>+ link</button>}
          </div>
        ) : (
          linkObjs.length > 0 &&
            <div className="detail-links">
              {linkObjs.map((l, i) => (
                <a key={i} className="dlink" href={l.href || undefined}
                   target={l.href ? "_blank" : undefined}
                   rel={l.href ? "noopener noreferrer" : undefined}>
                  {/* "//" stays plain; the words after it carry a thin underline */}
                  {/^\/\/\s*/.test(l.label)
                    ? <React.Fragment>{"// "}<span className="dl-t">{l.label.replace(/^\/\/\s*/, "")}</span></React.Fragment>
                    : <span className="dl-t">{l.label}</span>}
                </a>
              ))}
            </div>
        )}

        {/* An optional sentence under the links (e.g. where the project was
            published). HTML, so it can carry a link; edited as raw text. */}
        {editing
          ? <Editable tag="p" className="detail-note" value={p.note}
                      placeholder="note under the links (optional) — e.g. Published in …"
                      onCommit={(v) => change({ note: v })} />
          : (p.note && <p className="detail-note" dangerouslySetInnerHTML={{ __html: p.note }} />)}
      </div>
      <MediaGrid project={p} layout={layout} tweaks={tweaks}
                 selectedId={selectedId} onSelect={onSelect} onChange={onChange} />
      {/* Previous / next project, at the end of the page */}
      {!editing && prevP && nextP && go && (
        <nav className="detail-nav" style={{ width: gw }} aria-label="More projects">
          <a className="dn dn-prev" href="#" onClick={(e) => { e.preventDefault(); go("detail", prevP.id); }}>
            <span className="dn-arrow" aria-hidden="true">←</span>
            <span className="dn-title">{prevP.title}</span>
          </a>
          <a className="dn dn-next" href="#" onClick={(e) => { e.preventDefault(); go("detail", nextP.id); }}>
            <span className="dn-title">{nextP.title}</span>
            <span className="dn-arrow" aria-hidden="true">→</span>
          </a>
        </nav>
      )}
    </div>
  );
}
window.Detail = Detail;
