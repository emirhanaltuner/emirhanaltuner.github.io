// TopBar — the single site header used on every page. Logo sits top-left always.
// Three modes by page:
//   • home               → simple nav (projects · about · contact) at the RIGHT corner
//   • projects / detail   → filter group CENTER + (about · contact) RIGHT, caret on active
//   • about / contact     → simple nav CENTER with the active item highlighted + caret
// The header is absolutely positioned over the top band so each page's content can
// begin at a fixed offset (250px / 220px) below it.
// Category ↔ project-tag matching, shared by the top bar and the Works list.
function catTokens(cat) {
  return String(cat || "").toLowerCase().split(/\s*(?:\+|&|,|\band\b)\s*/).map((x) => x.trim()).filter(Boolean);
}
function catTagMatch(cat, tag) {
  return catTokens(cat).some((k) => tag === k || tag.startsWith(k + " "));
}
function catMatches(cat, p) {
  const tags = String(p.disciplines || p.tags || "").toLowerCase().split(",").map((x) => x.trim()).filter(Boolean);
  return tags.some((t) => catTagMatch(cat, t));
}
window.catMatches = catMatches;

function TopBar({ page, filter, setFilter, go, projects, filterOrder }) {
  const [menuOpen, setMenuOpen] = React.useState(false);
  const [projOpen, setProjOpen] = React.useState(false);
  const [pickOpen, setPickOpen] = React.useState(false);   // mobile Works: category picker
  React.useEffect(() => { setPickOpen(false); }, [page, filter]);
  // Tap anywhere outside the category menu closes it (and doesn't open a project).
  React.useEffect(() => {
    if (!pickOpen) return;
    const onDown = (e) => {
      if (e.target.closest && e.target.closest(".proj-pick")) return;
      e.preventDefault(); e.stopPropagation();
      setPickOpen(false);
    };
    document.addEventListener("click", onDown, true);
    return () => document.removeEventListener("click", onDown, true);
  }, [pickOpen]);
  // Add a subtle border when page is scrolled
  // Toggle a hairline/pin state once the page is scrolled. Re-run on every page
  // change so a stale `.scrolled` from a previous page is cleared the moment a
  // fresh page loads at scrollTop 0 (e.g. about/contact open with the logo at
  // its landing position, then pin as you actually scroll).
  React.useEffect(() => {
    const el = document.querySelector(".topbar");
    const onScroll = () => el && el.classList.toggle("scrolled", window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [page]);
  // Top-bar categories = the panel's category list, in the panel's order (empty
  // slots skipped). A category matches a project through its parts: "exhibition
  // design + production" matches projects tagged "exhibition design" OR
  // "production"; "web" also matches "web projects" (see catMatches). Any tag no
  // category covers still auto-appears after them (alphabetically), so a new
  // discipline never goes missing.
  const filters = React.useMemo(() => {
    const cats = [];
    (filterOrder || []).forEach((name) => {
      const n = String(name || "").toLowerCase().trim();
      if (n && !cats.includes(n)) cats.push(n);
    });
    const extra = new Set();
    (projects || []).forEach((p) => {
      String(p.disciplines || p.tags || "").split(",").forEach((t) => {
        const tag = t.trim().toLowerCase();
        if (!tag || tag === "production") return;
        if (!cats.some((c) => catTagMatch(c, tag))) extra.add(tag);
      });
    });
    // "all" = Featured (the selected projects); "everything" = All projects
    return [["all", "selected"], ["everything", "all"], ...cats.map((c) => [c, c]), ...[...extra].sort().map((t) => [t, t])];
  }, [projects, filterOrder]);
  const simple = [["projects", "works"], ["about", "about"], ["contact", "contact"]];

  const mode = page === "home" ? "home"
    : (page === "about" || page === "contact") ? "info"
    : "filter"; // projects + detail

  const pick = (k) => { setFilter(k); go("projects"); };
  // Navigating to projects from the plain nav (home/about/contact) always
  // resets the filter to "selected" (all) so you land on the full list.
  const goProjects = () => { setFilter("all"); go("projects"); };

  // Mobile menu helpers — close the panel, then navigate / pick a filter.
  const goM = (p, id) => { setMenuOpen(false); setProjOpen(false); go(p, id); };
  const pickM = (k) => { setMenuOpen(false); setProjOpen(false); pick(k); };
  // Mobile: a slim cream bar holds only the logo + hamburger. The menu itself
  // is a full-width cream panel that slides DOWN from under the bar (below).
  const mobileNav = (
    <div className="topbar-mobile">
      <button className="hamburger" aria-label="menu" aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}>{menuOpen ? "\u00D7" : "\u2630"}</button>
    </div>
  );
  // Full-width slide-down panel. Always rendered (so the slide can animate);
  // visibility + slide are driven by the `open` class. works · about · contact,
  // with the category list tucked under works (tap the caret to reveal).
  const mobileMenu = (
    <div className={"mobile-menu" + (menuOpen ? " open" : "")}>
      <button className="mm-item" onClick={() => { setMenuOpen(false); setProjOpen(false); if (setFilter) setFilter("all"); go("projects"); }}>
        <span>Works</span>
        <span className={"mm-caret" + (projOpen ? " open" : "")}
              onClick={(e) => { e.stopPropagation(); setProjOpen((o) => !o); }}>{"\u2304"}</span>
      </button>
      {projOpen && (
        <div className="mm-sub">
          {filters.map(([k, label]) => (
            <button key={k} className={"mm-subitem" + (filter === k ? " active" : "")}
                    onClick={() => pickM(k)}>{label}</button>
          ))}
        </div>
      )}
      <button className="mm-item" onClick={() => goM("about")}>About</button>
      <button className="mm-item" onClick={() => goM("contact")}>Contact</button>
    </div>
  );

  // label whose width is reserved at bold, so the active state never shifts neighbors
  const Label = ({ text }) => (
    <span className="tlabel" data-t={text}><span>{text}</span></span>
  );

  const logo = (
    <button className="topbar-logo" onClick={() => go("home")} aria-label="home">
      <SiteLogo />
    </button>
  );

  // filter group (center) — used on projects / detail
  const filterNav = (
    <nav className="topbar-center">
      {filters.map(([k, label]) => (
        <button key={k} className={"tf" + (filter === k && page !== "detail" ? " active" : "")} onClick={() => pick(k)}>
          <Label text={label} />
          {filter === k && <span className={"caret" + (page === "detail" ? " caret-up" : "")}>{"\u2304"}</span>}
        </button>
      ))}
    </nav>
  );

  // simple nav — used on home (right) and about/contact (right, active highlighted)
  const simpleNav = (cls) => (
    <nav className={cls}>
      {simple.map(([k, label]) => {
        const active = mode === "info" && page === k;
        return (
          <button key={k} className="tf" onClick={() => k === "projects" ? goProjects() : go(k)}>
            <Label text={label} />
            {active && <span className="caret">{"\u2304"}</span>}
          </button>
        );
      })}
    </nav>
  );

  let center, right;
  if (mode === "filter") {
    center = filterNav;
    right = (
      <nav className="topbar-right">
        <a className="tf" onClick={() => go("about")}><Label text="about" /></a>
        <a className="tf" onClick={() => go("contact")}><Label text="contact" /></a>
      </nav>
    );
  } else if (mode === "info") {
    center = <nav className="topbar-center"></nav>;
    right = simpleNav("topbar-right");
  } else { // home
    center = <nav className="topbar-center"></nav>;
    right = simpleNav("topbar-right");
  }

  // Works (projects) page: same header as the landing (logo centred, About /
  // Contact right) with the category row centred underneath. "selected" shows
  // as "Featured", followed by a thin divider; labels are title-cased.
  const titleCase = (t) => String(t || "").replace(/\b\w/g, (c) => c.toUpperCase());
  // Mobile only (Works page): the current category top-right with an arrow;
  // tap to open the list of the others.
  const projPick = (
      <div className={"proj-pick" + (pickOpen ? " open" : "")}>
        <button type="button" className="pp-btn" aria-expanded={pickOpen} onClick={() => setPickOpen((o) => !o)}>
          <svg className="pp-arrow" viewBox="0 0 12 12" aria-hidden="true"><path d="M2 4.5 6 8.5 10 4.5" fill="none" stroke="currentColor" strokeWidth="1.2" /></svg>
          <span>{filter === "all" ? "Featured" : titleCase((filters.find(([k]) => k === filter) || [filter, filter])[1])}</span>
        </button>
        <div className="pp-list">
          {filters.filter(([k]) => page !== "projects" || k !== filter).map(([k, label]) => (
            <button type="button" key={k} className="pp-item" onClick={() => { setPickOpen(false); pick(k); }}>
              {k === "all" ? "Featured" : titleCase(label)}
            </button>
          ))}
        </div>
      </div>
  );
  if (page === "projects") {
    return (
      <React.Fragment>
        <header className="topbar topbar-home topbar-projects fade">
          <nav className="topbar-left"></nav>
          {logo}
          <nav className="topbar-right">
            <button className="tf" onClick={() => go("about")}><Label text="About" /></button>
            <button className="tf" onClick={() => go("contact")}><Label text="Contact" /></button>
          </nav>
          {projPick}
          <nav className="topbar-center proj-filters">
            {filters.map(([k, label], idx) => (
              <React.Fragment key={k}>
                <button className={"tf" + (filter === k ? " active" : "")} onClick={() => pick(k)}>
                  <Label text={k === "all" ? "Featured" : titleCase(label)} />
                </button>
                {idx === 0 && <span className="pf-sep" aria-hidden="true"></span>}
              </React.Fragment>
            ))}
          </nav>
          {mobileNav}
        </header>
        {mobileMenu}
      </React.Fragment>
    );
  }

  // About / Contact / project detail: same header as the landing (logo
  // centred, full-orange nav). The page you're on is left out of the nav.
  // On detail the filter row is still rendered for the mobile layout only.
  // From a project page "Works" returns to the list you came from (its
  // category kept — the list scrolls back to this project); from About /
  // Contact it opens the full Featured list.
  const backToWorks = () => (page === "detail" ? go("projects") : goProjects());
  if (mode === "info" || page === "detail") {
    return (
      <React.Fragment>
        <header className={"topbar topbar-home topbar-inner fade"}>
          <nav className="topbar-left">
            <button className="tf" onClick={backToWorks}><Label text="Works" /></button>
          </nav>
          {logo}
          <nav className="topbar-right">
            {page !== "about" && <button className="tf" onClick={() => go("about")}><Label text="About" /></button>}
            {page !== "contact" && <button className="tf" onClick={() => go("contact")}><Label text="Contact" /></button>}
          </nav>
          {page === "detail" && filterNav}
          {/* Mobile only (project pages): a plain "Works" top-right */}
          {page === "detail" && <button type="button" className="proj-works" onClick={backToWorks}>Works</button>}
          {mobileNav}
        </header>
        {mobileMenu}
      </React.Fragment>
    );
  }

  // Landing: Works left · logo centred · About / Contact right, all full orange.
  if (mode === "home") {
    return (
      <React.Fragment>
        <header className="topbar topbar-home fade">
          <nav className="topbar-left">
            <button className="tf" onClick={goProjects}><Label text="Works" /></button>
          </nav>
          {logo}
          <nav className="topbar-right">
            <button className="tf" onClick={() => go("about")}><Label text="About" /></button>
            <button className="tf" onClick={() => go("contact")}><Label text="Contact" /></button>
          </nav>
          {mobileNav}
        </header>
        {mobileMenu}
      </React.Fragment>
    );
  }

  return (
    <React.Fragment>
      <header className="topbar fade">
        {logo}
        {center}
        {right}
        {mobileNav}
      </header>
      {mobileMenu}
    </React.Fragment>
  );
}
window.TopBar = TopBar;
