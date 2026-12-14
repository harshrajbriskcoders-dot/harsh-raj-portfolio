/* ============================================================
   HARSH RAJ — Shopify Developer Portfolio
   Interactions
   ============================================================ */
"use strict";

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ------------------------------------------------------------
   Dynamic facts: year, years of experience, local time (IST)
------------------------------------------------------------ */
const CAREER_START = new Date(2023, 9, 1); // October 2023: first Shopify role

function initFacts() {
  const year = $("#year");
  if (year) year.textContent = new Date().getFullYear();

  const years = Math.max(1, Math.floor((Date.now() - CAREER_START) / (365.25 * 24 * 3600 * 1000)));
  $$(".js-years").forEach((el) => (el.textContent = years));

  const timeEls = $$(".js-time");
  if (!timeEls.length) return;
  let fmt;
  try {
    fmt = new Intl.DateTimeFormat("en-IN", { timeZone: "Asia/Kolkata", hour: "numeric", minute: "2-digit", hour12: true });
  } catch (e) {
    return;
  }
  const tick = () => {
    const t = fmt.format(new Date()).toUpperCase();
    timeEls.forEach((el) => (el.textContent = t));
  };
  tick();
  setInterval(tick, 30000);
}

/* ------------------------------------------------------------
   Theme toggle (dark / light, remembered)
------------------------------------------------------------ */
function initTheme() {
  const btn = $("#theme-toggle");
  const meta = $('meta[name="theme-color"]');
  const root = document.documentElement;

  const apply = (theme) => {
    root.setAttribute("data-theme", theme);
    if (meta) meta.setAttribute("content", theme === "light" ? "#f4f1ea" : "#0c0c0b");
    btn?.setAttribute("aria-label", theme === "light" ? "Switch to dark theme" : "Switch to light theme");
  };
  apply(root.getAttribute("data-theme") || "dark");

  btn?.addEventListener("click", () => {
    const next = root.getAttribute("data-theme") === "light" ? "dark" : "light";
    apply(next);
    try { localStorage.setItem("hr-theme", next); } catch (e) {}
  });
}

/* ------------------------------------------------------------
   Navbar: scrolled state, mobile menu, scroll spy
------------------------------------------------------------ */
function initNav() {
  const header = $("#site-header");
  const toggle = $("#nav-toggle");
  const menu = $("#nav-menu");
  const links = $$(".nav-link");

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    document.documentElement.classList.toggle("menu-open", open);
  };

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  $$("a", menu).forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia("(min-width: 921px)").addEventListener("change", (e) => e.matches && setOpen(false));

  // Scroll spy
  const sections = links.map((l) => $(l.getAttribute("href"))).filter(Boolean);
  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) => {
          const on = l.getAttribute("href") === `#${entry.target.id}`;
          l.classList.toggle("is-active", on);
          if (on) l.setAttribute("aria-current", "true");
          else l.removeAttribute("aria-current");
        });
      });
    },
    { rootMargin: "-45% 0px -50% 0px" }
  );
  sections.forEach((s) => spy.observe(s));

  // Clear the highlight while in the hero
  const hero = $("#home");
  new IntersectionObserver(([e]) => {
    if (e.isIntersecting && e.intersectionRatio > 0.5) {
      links.forEach((l) => { l.classList.remove("is-active"); l.removeAttribute("aria-current"); });
    }
  }, { threshold: [0.5] }).observe(hero);

  return header;
}

/* ------------------------------------------------------------
   Scroll-linked UI: header, progress bar, WhatsApp button
------------------------------------------------------------ */
function initScrollUI(header) {
  const bar = $("#scroll-progress");
  const wa = $("#wa-float");
  let ticking = false;

  const update = () => {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    header.classList.toggle("is-scrolled", y > 16);
    if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, y / max) : 0})`;
    if (wa) wa.classList.toggle("is-shown", y > window.innerHeight * 0.7);
    ticking = false;
  };

  window.addEventListener("scroll", () => {
    if (!ticking) { requestAnimationFrame(update); ticking = true; }
  }, { passive: true });
  window.addEventListener("resize", update);
  update();
}

/* ------------------------------------------------------------
   Scroll reveal
------------------------------------------------------------ */
function initReveal() {
  const els = $$(".reveal");
  const done = (el) => {
    el.classList.add("is-visible");
    // Once the entrance has played, drop the reveal class so hover
    // transitions aren't slowed down by the stagger delay.
    const cleanup = (e) => {
      if (e.target !== el || e.propertyName !== "opacity") return;
      el.classList.remove("reveal");
      el.removeEventListener("transitionend", cleanup);
    };
    el.addEventListener("transitionend", cleanup);
  };

  if (reduceMotion || !("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        done(entry.target);
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -60px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   Hero code editor: tabs that auto-cycle
------------------------------------------------------------ */
function initEditor() {
  const editor = $("#editor");
  if (!editor) return;
  const tabs = $$(".editor-tab", editor);
  const panes = $$(".editor-pane", editor);
  const progress = $("#editor-progress");
  const CYCLE = 5000;
  let index = 0;
  let timer = null;
  let paused = false;
  let visible = true;
  let userChose = false;

  editor.style.setProperty("--cycle", `${CYCLE}ms`);

  const show = (i, focus = false) => {
    index = (i + tabs.length) % tabs.length;
    tabs.forEach((t, n) => {
      const on = n === index;
      t.classList.toggle("is-active", on);
      t.setAttribute("aria-selected", String(on));
      t.tabIndex = on ? 0 : -1;
      panes[n].hidden = !on;
      panes[n].classList.toggle("is-active", on);
    });
    if (focus) tabs[index].focus();
  };

  const stop = () => {
    clearTimeout(timer);
    progress?.classList.remove("is-running");
  };
  const start = () => {
    stop();
    if (reduceMotion || paused || !visible || userChose) return;
    if (progress) { void progress.offsetWidth; progress.classList.add("is-running"); }
    timer = setTimeout(() => { show(index + 1); start(); }, CYCLE);
  };

  tabs.forEach((tab, n) => {
    tab.addEventListener("click", () => { userChose = true; stop(); show(n); });
    tab.addEventListener("keydown", (e) => {
      if (e.key === "ArrowRight" || e.key === "ArrowLeft") {
        e.preventDefault();
        userChose = true;
        stop();
        show(index + (e.key === "ArrowRight" ? 1 : -1), true);
      }
    });
  });

  editor.addEventListener("mouseenter", () => { paused = true; stop(); });
  editor.addEventListener("mouseleave", () => { paused = false; start(); });
  editor.addEventListener("focusin", () => { paused = true; stop(); });
  editor.addEventListener("focusout", () => { paused = false; start(); });

  new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    visible ? start() : stop();
  }).observe(editor);
}

/* ------------------------------------------------------------
   Performance waterfall: before / after
------------------------------------------------------------ */
function initWaterfall() {
  const wf = $("#wf");
  if (!wf) return;
  const buttons = $$(".wf-toggle button");
  const note = $("#wf-note");
  const NOTES = {
    before: "Before: a heavy hero image and render-blocking CSS and JS push back the main content.",
    after: "After: the LCP image gets fetch priority and a modern format, CSS is trimmed, and scripts are deferred or lazy-loaded.",
  };
  let touched = false;

  const set = (state) => {
    wf.classList.toggle("is-after", state === "after");
    buttons.forEach((b) => {
      const on = b.dataset.wf === state;
      b.classList.toggle("is-on", on);
      b.setAttribute("aria-pressed", String(on));
    });
    if (note) note.textContent = NOTES[state];
  };

  buttons.forEach((b) => b.addEventListener("click", () => { touched = true; set(b.dataset.wf); }));

  // Play the optimisation once when it scrolls into view
  if (reduceMotion) return;
  const io = new IntersectionObserver(([e]) => {
    if (!e.isIntersecting) return;
    io.disconnect();
    setTimeout(() => { if (!touched) set("after"); }, 1400);
  }, { threshold: 0.6 });
  io.observe(wf);
}

/* ------------------------------------------------------------
   Card spotlight that follows the cursor
------------------------------------------------------------ */
function initSpotlight() {
  if (!window.matchMedia("(hover: hover)").matches) return;
  $$(".spotlight").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    });
  });
}

/* ------------------------------------------------------------
   Copy email
------------------------------------------------------------ */
function initCopy() {
  const btn = $("#copy-email");
  const toast = $("#copy-toast");
  if (!btn) return;
  let t;

  const fallbackCopy = (text) => {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.setAttribute("readonly", "");
    ta.style.cssText = "position:fixed;opacity:0";
    document.body.appendChild(ta);
    ta.select();
    let ok = false;
    try { ok = document.execCommand("copy"); } catch (e) {}
    ta.remove();
    return ok;
  };

  btn.addEventListener("click", async () => {
    const text = btn.dataset.copy;
    let ok = false;
    try {
      await navigator.clipboard.writeText(text);
      ok = true;
    } catch (e) {
      ok = fallbackCopy(text);
    }
    toast.textContent = ok ? "Email copied" : "Press Ctrl+C to copy";
    btn.classList.toggle("is-copied", ok);
    toast.classList.add("is-shown");
    clearTimeout(t);
    t = setTimeout(() => {
      toast.classList.remove("is-shown");
      btn.classList.remove("is-copied");
    }, 2000);
  });
}

/* ------------------------------------------------------------
   Init
------------------------------------------------------------ */
initFacts();
initTheme();
initScrollUI(initNav());
initReveal();
initEditor();
initWaterfall();
initSpotlight();
initCopy();
