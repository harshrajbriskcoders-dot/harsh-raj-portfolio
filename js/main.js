/* ============================================================
   HARSH RAJ — Shopify Developer Portfolio
   Data + rendering + interactions
   ============================================================ */
"use strict";

/* ------------------------------------------------------------
   DATA
------------------------------------------------------------ */
const SERVICES = [
  {
    icon: "theme",
    title: "Shopify Theme Development",
    description:
      "Custom Shopify themes and sections built with Liquid, HTML, CSS, JavaScript, and responsive design principles.",
    tags: [
      "Shopify 2.0", "Custom sections", "Custom templates", "Product pages",
      "Collection pages", "Cart functionality", "Responsive layouts",
    ],
  },
  {
    icon: "code",
    title: "Shopify Custom Development",
    description: "Custom functionality designed around specific store requirements.",
    tags: [
      "Custom product functionality", "Cart drawers", "Product bundles",
      "Upsells", "Quantity-based discounts", "Dynamic storefront functionality",
    ],
  },
  {
    icon: "app",
    title: "Shopify App Development",
    description:
      "Building and customizing Shopify applications and admin/storefront functionality.",
    tags: ["Shopify APIs", "GraphQL", "React", "Shopify Polaris", "Admin functionality"],
  },
  {
    icon: "checkout",
    title: "Checkout UI Extensions",
    description:
      "Building customized checkout experiences using Shopify Checkout UI Extensions — an area I currently work with at Briskcoders Pvt. Ltd.",
    tags: [
      "Checkout customization", "Checkout UI components",
      "Checkout information displays", "Customer experience improvements",
      "Shopify extension development",
    ],
  },
  {
    icon: "speed",
    title: "Shopify Performance Optimization",
    featured: true,
    description:
      "I optimize Shopify stores to improve loading performance and Core Web Vitals while maintaining the visual experience.",
    tags: [
      "LCP optimization", "FCP optimization", "Image optimization", "WebP/AVIF",
      "Responsive image sizing", "Image loading priority", "CSS optimization",
      "JavaScript optimization", "Lazy loading",
      "Render-blocking resource optimization", "Shopify theme performance",
    ],
  },
  {
    icon: "plug",
    title: "Shopify App & Third-Party Integrations",
    description:
      "Integrating third-party apps and services into Shopify stores to extend functionality.",
    tags: [
      "B2B Wholesale", "Wishlist", "Judge.me", "Recharge",
      "Payment integrations", "Other Shopify applications",
    ],
  },
];

const PROJECTS = [
  {
    name: "E-commerce Shopify Website",
    category: "Custom Theme Development",
    description:
      "Frontend development of a custom Shopify theme with UI implementation, animations, and mobile responsive development.",
    tech: ["Liquid", "HTML", "CSS", "JavaScript", "jQuery"],
    code: "{{ section.settings.title }}",
    badge: "Theme",
    url: "",
  },
  {
    name: "Shopify Product Inventory Management",
    category: "Shopify App",
    description:
      "Shopify app development with a responsive admin interface built using Shopify Polaris components.",
    tech: ["React.js", "Shopify", "Shopify Polaris"],
    code: "<AppProvider>{/* admin */}</AppProvider>",
    badge: "App",
    url: "",
  },
  {
    name: "E-commerce Shopify Website — UK Client",
    category: "Shopify Development",
    description:
      "Functional specification analysis, UI development, responsive development, and Shopify Liquid development for a UK-based store.",
    tech: ["Liquid", "HTML", "CSS", "JavaScript", "jQuery"],
    code: "{% render 'card-product' %}",
    badge: "Liquid",
    url: "",
  },
];

const INTEGRATIONS = [
  { name: "Kwik Mini Cart", type: "Cart & Storefront" },
  { name: "Digital Products", type: "Product & Delivery" },
  { name: "Translate & Adapt", type: "Localization" },
  { name: "Klaviyo", type: "Email & Marketing" },
  { name: "Shopify Flow", type: "Automation" },
  { name: "Checkout Blocks", type: "Checkout" },
  { name: "Checkout UI Extensions", type: "Checkout Development" },
  { name: "Collective Supplier", type: "B2B & Marketplace" },
  { name: "Collective Retailer", type: "B2B & Marketplace" },
  { name: "One Click Upsell", type: "Upsell & Conversion" },
  { name: "Giveaway Gator", type: "Giveaways & Entries" },
  { name: "Appstle Loyalty", type: "Loyalty" },
  { name: "Appstle Subscriptions", type: "Subscriptions" },
  { name: "Printful", type: "Print on Demand" },
];

const STORES = [
  "https://www.strongtheorysystems.com/",
  "https://www.dogfordog.com/",
  "https://www.edibleblooms.com.au/",
  "https://warleysuperstoreonline.com/",
  "https://warleyfoodservice.com/",
  "https://tackleworld.com.au/",
  "https://duracraftsfurniture.com/",
];

const EXPERIENCE = [
  {
    current: true,
    company: "Briskcoders Pvt. Ltd.",
    role: "Shopify Developer",
    date: "January 2025 – Present",
    description:
      "Working as a Shopify Developer, developing and customizing Shopify stores, working with Shopify APIs, Checkout UI Extensions, theme development, integrations, custom functionality, and performance optimization.",
    tags: [
      "Shopify theme development", "Shopify Liquid", "JavaScript", "Shopify APIs",
      "Checkout UI Extensions", "Shopify performance optimization",
      "Store customization", "Third-party integrations", "Responsive frontend development",
    ],
  },
  {
    current: false,
    company: "Base2Brand Infotech Pvt. Ltd.",
    role: "Shopify Developer",
    date: "October 2023 – January 2025",
    description:
      "Built custom Shopify themes and functionality including cart drawers, product bundling, upselling, and dynamic discount systems. Integrated B2B wholesale, wishlist, Judge.me, and Recharge Subscriptions. Worked on store optimization, SEO and speed optimization.",
    tags: [
      "Custom Shopify theme development", "Cart drawers", "Product bundling",
      "Upselling", "Dynamic discount systems", "B2B wholesale integrations",
      "Wishlist integrations", "Judge.me", "Recharge Subscriptions",
      "Shopify APIs", "Liquid", "Store optimization", "SEO and speed optimization",
    ],
  },
  {
    current: false,
    company: "B2B Campus",
    role: "Web Designer Training",
    date: "Completed July 2023",
    description:
      "Completed professional web designer training covering modern frontend development fundamentals.",
    tags: ["Web design", "Frontend fundamentals"],
  },
];

const SKILL_GROUPS = [
  {
    label: "Shopify",
    skills: [
      "Shopify", "Shopify 2.0", "Liquid", "Shopify Admin API",
      "Shopify Storefront API", "Shopify AJAX API", "GraphQL",
      "Shopify Checkout UI Extensions", "Shopify App Development", "Shopify Polaris",
    ],
  },
  {
    label: "Frontend",
    skills: ["HTML5", "CSS3", "JavaScript", "jQuery", "React.js", "Responsive Web Design"],
  },
  {
    label: "Performance",
    skills: [
      "Shopify Speed Optimization", "Core Web Vitals", "LCP Optimization",
      "FCP Optimization", "Image Optimization", "WebP/AVIF", "Responsive Images",
      "CSS Optimization", "JavaScript Optimization", "Lazy Loading",
      "Resource Loading Optimization",
    ],
  },
  {
    label: "Integrations",
    skills: [
      "B2B Wholesale", "Wishlist applications", "Judge.me Reviews",
      "Recharge Subscriptions", "Third-party Shopify apps", "Payment integrations",
    ],
  },
  {
    label: "Development",
    skills: ["Git", "GitHub", "REST APIs", "GraphQL", "JSON"],
  },
];

const PROCESS = [
  { num: "01", title: "Understand", desc: "Understand the store, requirements and business goals." },
  { num: "02", title: "Plan", desc: "Plan the technical approach and user experience." },
  { num: "03", title: "Build", desc: "Develop the Shopify theme, functionality, integrations or app." },
  { num: "04", title: "Test", desc: "Test responsiveness, functionality, performance and edge cases." },
  { num: "05", title: "Optimize", desc: "Improve performance, usability and overall store experience." },
];

const WHY = [
  {
    icon: "code",
    title: "Custom Shopify Development",
    desc: "Purpose-built themes, sections, and functionality tailored to each store's requirements — not off-the-shelf templates.",
  },
  {
    icon: "speed",
    title: "Performance Focused",
    desc: "Every build considers loading performance, Core Web Vitals, and image delivery from the start.",
  },
  {
    icon: "responsive",
    title: "Responsive Development",
    desc: "Stores built to work cleanly across desktop, tablet, and mobile, where most shoppers browse.",
  },
  {
    icon: "puzzle",
    title: "Problem Solving",
    desc: "Comfortable working through complex requirements, app integrations, and custom storefront logic.",
  },
];

const FOOTER_LINKS = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#projects" },
  { label: "Integrations", href: "#integrations" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

const FOOTER_SOCIAL = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/harsh-raj-473226253" },
  { label: "WhatsApp", href: "https://wa.me/917667249960" },
  { label: "Email", href: "mailto:harshraj8578@gmail.com" },
];

/* ------------------------------------------------------------
   ICONS (inline SVG, stroke-based)
------------------------------------------------------------ */
const ICONS = {
  theme:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/></svg>',
  code:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polyline points="16 18 22 12 16 6"/><polyline points="8 6 2 12 8 18"/></svg>',
  app:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="4" width="16" height="16" rx="2"/><path d="M9 4v16M4 9h5"/></svg>',
  checkout:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1.5"/><circle cx="19" cy="21" r="1.5"/><path d="M2 3h3l2.6 12.4a2 2 0 0 0 2 1.6h8.7a2 2 0 0 0 2-1.6L22 7H6"/></svg>',
  speed:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>',
  plug:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 2v6M15 2v6"/><path d="M6 8h12v4a6 6 0 0 1-12 0V8z"/><path d="M12 18v4"/></svg>',
  responsive:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="4" width="14" height="12" rx="2"/><rect x="16" y="9" width="6" height="11" rx="1.5"/></svg>',
  puzzle:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 7V4a1 1 0 0 0-1-1h-2a1 1 0 0 0-1 1v3a1 1 0 0 1-1 1H4a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h5a1 1 0 0 1 1 1v3a1 1 0 0 0 1 1h2a1 1 0 0 0 1-1v-3a1 1 0 0 1 1-1h5a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1h-5a1 1 0 0 1-1-1z"/></svg>',
  arrow:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12h14M13 6l6 6-6 6"/></svg>',
  external:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/></svg>',
};

/* ------------------------------------------------------------
   RENDERING
------------------------------------------------------------ */
function renderServices() {
  const grid = document.getElementById("services-grid");
  grid.innerHTML = SERVICES.map(
    (s) => `
    <article class="service-card reveal${s.featured ? " service-card--featured" : ""}">
      <div class="service-icon" aria-hidden="true">${ICONS[s.icon]}</div>
      <h3 class="service-title">${s.title}</h3>
      <p class="service-desc">${s.description}</p>
      <ul class="service-list">
        ${s.tags.map((t) => `<li>${t}</li>`).join("")}
      </ul>
    </article>`
  ).join("");
}

function renderProjects() {
  const grid = document.getElementById("projects-grid");
  grid.innerHTML = PROJECTS.map(
    (p) => `
    <article class="project-card reveal">
      <div class="project-thumb">
        <span class="project-thumb-badge">${p.badge}</span>
        <code class="project-thumb-code">${p.code}</code>
      </div>
      <div class="project-body">
        <p class="project-category">${p.category}</p>
        <h3 class="project-name">${p.name}</h3>
        <p class="project-desc">${p.description}</p>
        <div class="project-tech">
          ${p.tech.map((t) => `<span>${t}</span>`).join("")}
        </div>
        ${p.url ? `<a href="${p.url}" class="project-btn" target="_blank" rel="noopener noreferrer">View Project ${ICONS.external}</a>` : `<a href="#contact" class="project-btn">Project link coming soon ${ICONS.arrow}</a>`}
      </div>
    </article>`
  ).join("");
}

function renderIntegrations() {
  const grid = document.getElementById("integration-grid");
  if (!grid) return;
  grid.innerHTML = INTEGRATIONS.map(
    (item, index) => `
      <article class="integration-card reveal" style="--integration-index:${index}">
        <span class="integration-mark">${String(index + 1).padStart(2, "0")}</span>
        <div>
          <h3>${item.name}</h3>
          <p>${item.type}</p>
        </div>
      </article>`
  ).join("");
}

function renderStores() {
  const list = document.getElementById("stores-list");
  list.innerHTML = STORES.map((url) => {
    const name = url.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");
    return `
    <li>
      <a class="store-link" href="${url}" target="_blank" rel="noopener noreferrer">
        <span>${name}</span>${ICONS.external}
      </a>
    </li>`;
  }).join("");
}

function renderExperience() {
  const tl = document.getElementById("timeline");
  tl.innerHTML = EXPERIENCE.map(
    (e) => `
    <article class="timeline-item reveal">
      <span class="timeline-date">${e.date}</span>
      <h3 class="timeline-role">${e.role}${e.current ? " · Current" : ""}</h3>
      <p class="timeline-company">${e.company}</p>
      <p class="timeline-desc">${e.description}</p>
      <ul class="timeline-tags">
        ${e.tags.map((t) => `<li>${t}</li>`).join("")}
      </ul>
    </article>`
  ).join("");
}

function renderSkills() {
  const wrap = document.getElementById("skills-wrap");
  wrap.innerHTML = SKILL_GROUPS.map(
    (g) => `
    <div class="skills-group reveal">
      <h3 class="skills-group-label">${g.label}</h3>
      <div class="skills-group-tags">
        ${g.skills.map((s) => `<span class="skill-pill"><span class="skill-dot" aria-hidden="true"></span>${s}</span>`).join("")}
      </div>
    </div>`
  ).join("");
}

function renderProcess() {
  const grid = document.getElementById("process-grid");
  grid.innerHTML = PROCESS.map(
    (p) => `
    <li class="process-step reveal">
      <span class="process-num">${p.num}</span>
      <h3 class="process-title">${p.title}</h3>
      <p class="process-desc">${p.desc}</p>
    </li>`
  ).join("");
}

function renderWhy() {
  const grid = document.getElementById("why-grid");
  grid.innerHTML = WHY.map(
    (w) => `
    <article class="why-card reveal">
      <h3 class="why-title">${ICONS[w.icon]} ${w.title}</h3>
      <p class="why-desc">${w.desc}</p>
    </article>`
  ).join("");
}

function renderFooter() {
  document.getElementById("footer-links-list").innerHTML = FOOTER_LINKS.map(
    (l) => `<li><a href="${l.href}">${l.label}</a></li>`
  ).join("");
  document.getElementById("footer-social-list").innerHTML = FOOTER_SOCIAL.map(
    (l) => `<li><a href="${l.href}"${l.href.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : ""}>${l.label}</a></li>`
  ).join("");
}

/* ------------------------------------------------------------
   NAVBAR
------------------------------------------------------------ */
function initNavbar() {
  const header = document.getElementById("site-header");
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("nav-menu");
  const links = document.querySelectorAll(".nav-link");

  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 24);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();

  const closeMenu = () => {
    menu.classList.remove("is-open");
    toggle.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
  };

  toggle.addEventListener("click", () => {
    const open = menu.classList.toggle("is-open");
    toggle.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
  });

  links.forEach((link) => link.addEventListener("click", closeMenu));

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeMenu();
  });

  document.addEventListener("click", (e) => {
    if (!menu.contains(e.target) && !toggle.contains(e.target)) closeMenu();
  });

  /* Scroll spy */
  const sections = [...links]
    .map((l) => document.querySelector(l.getAttribute("href")))
    .filter(Boolean);

  const spy = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        links.forEach((l) =>
          l.classList.toggle("is-active", l.getAttribute("href") === `#${entry.target.id}`)
        );
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );
  sections.forEach((s) => spy.observe(s));
}

/* ------------------------------------------------------------
   SCROLL REVEAL
------------------------------------------------------------ */
function initReveal() {
  const els = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    els.forEach((el) => el.classList.add("is-visible"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          io.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  els.forEach((el) => io.observe(el));
}

/* ------------------------------------------------------------
   INIT
------------------------------------------------------------ */
renderServices();
renderProjects();
renderIntegrations();
renderStores();
renderExperience();
renderSkills();
renderProcess();
renderWhy();
renderFooter();
initNavbar();
initReveal();
