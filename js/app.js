(() => {
  "use strict";
  const $ = (s, c = document) => c.querySelector(s);
  const $$ = (s, c = document) => Array.from(c.querySelectorAll(s));

  /* Footer year */
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  /* App bar: tonal elevation once the page scrolls */
  const bar = $(".appbar");
  const onScroll = () => bar.classList.toggle("scrolled", window.scrollY > 8);
  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* Mobile menu */
  const btn = $(".menu-btn");
  const nav = $("#nav");
  const setMenu = (open) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  };
  btn.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
  nav.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

  /* Scroll-spy for the nav */
  const links = $$("#nav a[href^='#']");
  const byId = new Map(links.map((a) => [a.getAttribute("href").slice(1), a]));
  if ("IntersectionObserver" in window) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((en) => {
          if (!en.isIntersecting) return;
          links.forEach((a) => a.removeAttribute("aria-current"));
          const a = byId.get(en.target.id);
          if (a) a.setAttribute("aria-current", "true");
        });
      },
      { rootMargin: "-40% 0px -55% 0px" }
    );
    byId.forEach((_, id) => { const el = document.getElementById(id); if (el) io.observe(el); });
  }

  /* Doctor filter chips */
  const chips = $$(".chip[data-filter]");
  const docs = $$(".doc");
  const count = $("#doc-count");
  const apply = (f) => {
    let n = 0;
    docs.forEach((d) => {
      const show = f === "all" || d.dataset.loc.split(" ").includes(f);
      d.hidden = !show;
      if (show) n++;
    });
    chips.forEach((c) => c.setAttribute("aria-pressed", String(c.dataset.filter === f)));
    if (count) count.textContent = `Showing ${n} of ${docs.length} doctors`;
  };
  chips.forEach((c) => c.addEventListener("click", () => apply(c.dataset.filter)));
  apply("all");
  $$("[data-goto]").forEach((a) => a.addEventListener("click", () => apply(a.dataset.goto)));

  /* Material ripple on buttons, chips and the FAB */
  document.addEventListener("pointerdown", (e) => {
    const t = e.target.closest(".btn, .chip, .fab");
    if (!t || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const r = t.getBoundingClientRect();
    const size = Math.max(r.width, r.height) * 2;
    const s = document.createElement("span");
    s.className = "ripple";
    s.style.width = s.style.height = `${size}px`;
    s.style.left = `${e.clientX - r.left - size / 2}px`;
    s.style.top = `${e.clientY - r.top - size / 2}px`;
    t.appendChild(s);
    s.addEventListener("animationend", () => s.remove());
  });
})();
