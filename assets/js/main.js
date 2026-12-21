/* =========================================================================
   Shared behaviour for every page.
   Content comes from data.js (loaded first).
   ========================================================================= */

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/* ---------- Icons (inline SVG, stroke style) ---------- */
const ICON_PATHS = {
  arrow: '<path d="M7 17 17 7M8 7h9v9"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  code: '<path d="m16 18 6-6-6-6M8 6l-6 6 6 6"/>',
  pen: '<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>',
  rocket: '<path d="M4.5 16.5c-1.5 1.3-2 5-2 5s3.7-.5 5-2c.7-.8.7-2.1-.1-2.9a2.2 2.2 0 0 0-2.9-.1Z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.9A12.9 12.9 0 0 1 22 2c0 2.7-.8 7.5-6 11a22.4 22.4 0 0 1-4 2Z"/><path d="M9 12H4s.6-3 2-4c1.6-1.1 5 0 5 0M12 15v5s3-.6 4-2c1.1-1.6 0-5 0-5"/>',
  book: '<path d="M2 4h6a4 4 0 0 1 4 4v13a3 3 0 0 0-3-3H2Z"/><path d="M22 4h-6a4 4 0 0 0-4 4v13a3 3 0 0 1 3-3h7Z"/>',
  download: '<path d="M12 3v12M6 11l6 6 6-6M4 21h16"/>',
  print: '<path d="M6 9V2h12v7M6 18H4a2 2 0 0 1-2-2v-5a2 2 0 0 1 2-2h16a2 2 0 0 1 2 2v5a2 2 0 0 1-2 2h-2"/><path d="M6 14h12v8H6z"/>',
  mail: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m22 7-10 6L2 7"/>',
  github: '<path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.1-1.3-.3-2.5-1-3.5.3-1.2.3-2.4 0-3.5 0 0-1 0-3 1.5a10.6 10.6 0 0 0-6 0C8 2 7 2 7 2c-.3 1.1-.3 2.3 0 3.5a5.4 5.4 0 0 0-1 3.5c0 3.5 3 5.5 6 5.5-.4.5-.7 1-.9 1.6-.2.6-.2 1.2-.1 1.9v4"/><path d="M9 18c-4.5 2-5-2-7-2"/>',
  linkedin: '<path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-4 0v7h-4v-7a6 6 0 0 1 6-6Z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/>',
  truck: '<path d="M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2M15 18H9M19 18h2a1 1 0 0 0 1-1v-3.7a1 1 0 0 0-.2-.6l-3.5-4.3a1 1 0 0 0-.8-.4H14"/><circle cx="17" cy="18" r="2"/><circle cx="7" cy="18" r="2"/>',
};

function icon(name) {
  return `<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON_PATHS[name] || ""}</svg>`;
}

function fillIcons(root = document) {
  root.querySelectorAll("[data-icon]").forEach((el) => {
    el.innerHTML = icon(el.dataset.icon);
    el.removeAttribute("data-icon");
  });
}

const esc = (s = "") =>
  String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const DEVICON = (path) => `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${path}.svg`;

/* ---------- Header, mobile menu and footer ---------- */
const NAV = [
  ["index.html", "Home", "home"],
  ["about.html", "My story", "about"],
  ["projects.html", "Projects", "projects"],
  ["experience.html", "Experience", "experience"],
  ["articles.html", "Articles", "articles"],
  ["cv.html", "CV", "cv"],
];

function buildChrome() {
  const page = document.body.dataset.page;
  const current = (key) => (key === page ? ' aria-current="page"' : "");
  const links = NAV.map(([href, label, key]) => `<a href="${href}"${current(key)}>${label}</a>`).join("");

  const header = document.querySelector("[data-site-header]");
  if (header) {
    header.classList.add("header");
    header.innerHTML = `
      <a class="logo" href="index.html" aria-label="${esc(SITE.name)}, home">${esc(SITE.shortName)}<sup>KE</sup></a>
      <nav aria-label="Main">${links}</nav>
      <div class="header-actions">
        <a class="pill dark" href="contact.html"${current("contact")}>Let's talk ${icon("arrow")}</a>
        <button class="menu-toggle" type="button" aria-label="Open menu" aria-expanded="false" aria-controls="mobile-menu">
          <span></span><span></span><span></span>
        </button>
      </div>`;

    const menu = document.createElement("div");
    menu.className = "mobile-menu";
    menu.id = "mobile-menu";
    menu.innerHTML = `${links}<a href="contact.html"${current("contact")}>Let's talk</a><small>${esc(SITE.location)} · ${esc(SITE.email)}</small>`;
    document.body.appendChild(menu);
    menu.querySelectorAll("a").forEach((a, i) => (a.style.transitionDelay = `${0.1 + i * 0.05}s`));

    const toggle = header.querySelector(".menu-toggle");
    const setOpen = (open) => {
      document.body.classList.toggle("menu-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };
    toggle.addEventListener("click", () => setOpen(!document.body.classList.contains("menu-open")));
    menu.addEventListener("click", (e) => e.target.closest("a") && setOpen(false));
    document.addEventListener("keydown", (e) => e.key === "Escape" && setOpen(false));
  }

  const footer = document.querySelector("[data-site-footer]");
  if (footer) {
    footer.classList.add("site-footer");
    footer.innerHTML = `
      <a class="logo" href="index.html">${esc(SITE.shortName)}<sup>KE</sup></a>
      <div class="footer-mid">
        <a href="${SITE.socials.github}" target="_blank" rel="noopener noreferrer">GitHub</a>
        <a href="${SITE.socials.linkedin}" target="_blank" rel="noopener noreferrer">LinkedIn</a>
        <a href="${SITE.blog}" target="_blank" rel="noopener noreferrer">Blog</a>
        <a href="mailto:${SITE.email}">Email</a>
        <a href="${SITE.cv}" download>Download CV</a>
      </div>
      <div class="footer-right">
        <div>Nairobi local time · <time data-clock></time></div>
        <div>Still building. Always writing. © ${new Date().getFullYear()} ${esc(SITE.name)}</div>
        <a class="back-top" href="#top">Back to top ${icon("up")}</a>
      </div>`;
  }
}

/* ---------- Live Nairobi clock ---------- */
function startClock() {
  const clocks = document.querySelectorAll("[data-clock]");
  if (!clocks.length) return;
  const fmt = new Intl.DateTimeFormat("en-GB", {
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    timeZone: "Africa/Nairobi",
  });
  const tick = () => clocks.forEach((c) => (c.textContent = fmt.format(new Date())));
  tick();
  setInterval(tick, 1000);
}

/* ---------- Letter-by-letter headline ---------- */
function splitHeadline(el) {
  let delay = 0;
  const step = 24;
  const walk = (node) => {
    [...node.childNodes].forEach((child) => {
      if (child.nodeType === Node.TEXT_NODE) {
        const frag = document.createDocumentFragment();
        child.textContent.split(/(\s+)/).forEach((part) => {
          if (!part) return;
          if (/^\s+$/.test(part)) {
            const sp = document.createElement("span");
            sp.className = "headline-space";
            sp.textContent = " ";
            frag.appendChild(sp);
            return;
          }
          const word = document.createElement("span");
          word.className = "headline-word";
          [...part].forEach((ch) => {
            const letter = document.createElement("span");
            letter.className = "headline-letter";
            letter.textContent = ch;
            letter.style.setProperty("--letter-delay", `${(delay += step)}ms`);
            word.appendChild(letter);
          });
          frag.appendChild(word);
        });
        child.replaceWith(frag);
      } else if (child.nodeType === Node.ELEMENT_NODE && child.tagName !== "BR") {
        walk(child);
      }
    });
  };
  el.setAttribute("aria-label", el.textContent.replace(/\s+/g, " ").trim());
  walk(el);
  [...el.children].forEach((c) => c.setAttribute("aria-hidden", "true"));
}

/* ---------- Scroll reveal ---------- */
function observeReveals(root = document) {
  const items = root.querySelectorAll("[data-reveal]:not(.is-in)");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    items.forEach((el) => el.classList.add("is-in"));
    return;
  }
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
  );
  items.forEach((el) => io.observe(el));
}

/* ---------- Project cards rise and straighten as you scroll ---------- */
function scrollLinkedCards() {
  if (reduceMotion) return;
  const cards = [...document.querySelectorAll(".project-card")];
  if (!cards.length) return;
  let ticking = false;
  const update = () => {
    const vh = window.innerHeight;
    cards.forEach((card, i) => {
      const top = card.getBoundingClientRect().top;
      const p = Math.min(1, Math.max(0, (vh - top) / (vh * 0.55)));
      const ease = 1 - Math.pow(1 - p, 3);
      const rot = (i % 2 ? 9 : -14) * (1 - ease);
      card.style.transform = `translateY(${(1 - ease) * 150}px) scale(${0.97 + 0.03 * ease}) rotate(${rot}deg)`;
      card.style.opacity = String(Math.min(1, ease * 1.4));
    });
    ticking = false;
  };
  const onScroll = () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  };
  update();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onScroll);
}

/* ---------- Renderers ---------- */
function projectCard(p) {
  const art = p.phones
    ? `<div class="phone-pair" role="img" aria-label="${esc(p.alt || p.title)}">
         ${p.phones.map((src, i) => `<div class="phone phone-${i + 1}"><span class="phone-notch"></span><img src="${esc(src)}" alt="" loading="lazy" width="390" height="844"></div>`).join("")}
         ${p.badge ? `<span class="phone-badge"><span class="material-symbols-outlined" aria-hidden="true">sms</span>${esc(p.badge)}</span>` : ""}
       </div>`
    : p.image
    ? `<img class="product-screenshot" src="${esc(p.image)}" alt="${esc(p.alt || p.title)}" loading="lazy" width="${(p.imageSize || [960, 481])[0]}" height="${(p.imageSize || [960, 481])[1]}">`
    : `<div class="project-graphic">
         <span>${esc(p.graphic?.kicker || "")}</span>
         <h4>${esc(p.graphic?.line || p.title)}<em>${esc(p.graphic?.em || "")}</em></h4>
         <div class="graphic-foot"><span>${p.graphic?.foot || ""}</span><span class="truck">${icon("truck")}</span></div>
       </div>`;
  const building = /develop|soon|progress/i.test(p.status || "");
  const inner = `
    <div class="project-art theme-${esc(p.theme || "lavender")}">
      ${art}
      <span class="art-tag">${esc(p.tag)} ${p.url ? icon("arrow") : ""}</span>
    </div>
    <div class="project-details">
      ${p.role ? `<p class="project-role">${esc(p.role)}</p>` : ""}
      <div class="project-title"><h3>${esc(p.title)}</h3>${p.url ? icon("arrow") : ""}</div>
      <p>${esc(p.description)}</p>
      <span class="project-status${building ? " is-building" : ""}"><i></i> ${esc(p.status || "")}</span>
    </div>`;
  return `<article class="project-card">${
    p.url ? `<a href="${esc(p.url)}" target="_blank" rel="noopener noreferrer">${inner}</a>` : `<div>${inner}</div>`
  }</article>`;
}

function renderProjects() {
  document.querySelectorAll("[data-projects]").forEach((el) => {
    const limit = Number(el.dataset.limit) || Infinity;
    const want = el.dataset.projects;
    const list = PROJECTS.filter((p) =>
      want === "featured" ? p.featured : want === "all" ? true : (p.group || "personal") === want
    ).slice(0, limit);
    el.innerHTML = list.map(projectCard).join("");
  });
}

function renderTech() {
  document.querySelectorAll("[data-tech]").forEach((el) => {
    const chips = TECH.map(
      ([label, path]) =>
        `<span class="tech-chip" data-label="${esc(label)}"><img src="${DEVICON(path)}" alt="${esc(label.split(" — ")[0])}" loading="lazy" width="84" height="84"></span>`
    ).join("");
    // Two copies so the strip loops seamlessly; the second is hidden from screen readers.
    el.innerHTML = `<div class="marquee-track">${chips}<span style="display:contents" aria-hidden="true">${chips}</span></div>`;
  });
}

function techItems(list) {
  return list
    .map((t, i) => {
      const cut = t.indexOf(":");
      const label = t.slice(0, cut);
      const path = t.slice(cut + 1);
      const iconHtml = path.startsWith("si:")
        ? `<img src="https://cdn.simpleicons.org/${esc(path.slice(3))}" alt="" loading="lazy">`
        : path.includes("/")
        ? `<img src="${DEVICON(path)}" alt="" loading="lazy">`
        : `<span class="tech-monogram" aria-hidden="true">${esc(path)}</span>`;
      return `<div class="tech-item" style="--i:${i}"><div class="tech-icon">${iconHtml}</div><span class="tech-label">${esc(label)}</span></div>`;
    })
    .join("");
}

function renderExperience() {
  document.querySelectorAll("[data-experience]").forEach((el) => {
    el.innerHTML = EXPERIENCE.map(
      (job, i) => `
      <div class="timeline-item" data-reveal style="--reveal-delay:${i * 0.05}s">
        <div class="experience-icon"><span class="material-symbols-outlined" aria-hidden="true">${esc(job.icon || "work")}</span></div>
        <article class="experience-card">
          <div class="experience-top">
            <div>
              <h3 class="experience-role">${esc(job.role)}</h3>
              <p class="experience-company">${esc(job.company)}</p>
            </div>
            <div class="experience-meta"><strong>${esc(job.period)}</strong>${esc(job.location)}</div>
          </div>
          <ul class="experience-list">${job.points.map((pt) => `<li>${esc(pt)}</li>`).join("")}</ul>
          <button class="pill light-on-dark stack-toggle" type="button" aria-expanded="false">Show the stack</button>
          <div class="tech-overlay">
            <p class="eyebrow">Technologies used</p>
            <div class="tech-grid">${techItems(job.tech || [])}</div>
          </div>
        </article>
      </div>`
    ).join("");
  });

  document.querySelectorAll(".stack-toggle").forEach((btn) => {
    btn.addEventListener("click", () => {
      const card = btn.closest(".experience-card");
      const open = card.classList.toggle("show-tech");
      btn.setAttribute("aria-expanded", String(open));
      btn.textContent = open ? "Hide the stack" : "Show the stack";
    });
  });

  document.querySelectorAll("[data-path]").forEach((el) => {
    el.innerHTML = EXPERIENCE.map(
      (job) => `
      <a class="path-row" href="experience.html" data-reveal>
        <span class="period">${esc(job.period)}</span>
        <div><h3>${esc(job.role)}</h3><span class="company">${esc(job.company)} · ${esc(job.location)}</span></div>
        ${icon("arrow")}
      </a>`
    ).join("");
  });
}

const fmtDate = (d) =>
  new Date(d + "T00:00:00").toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
const pad = (n) => String(n).padStart(2, "0");
const sampleBadge = (a) => (a.sample ? ' <span class="sample-badge">Sample</span>' : "");
const articleTarget = (a) =>
  a.url && a.url !== "#" ? `href="${esc(a.url)}" target="_blank" rel="noopener noreferrer"` : 'href="articles.html"';

function sortedArticles() {
  return [...ARTICLES].sort((a, b) => (a.date < b.date ? 1 : -1));
}

function renderArticleCards() {
  document.querySelectorAll("[data-article-cards]").forEach((el) => {
    const limit = Number(el.dataset.limit) || 3;
    el.innerHTML = sortedArticles()
      .slice(0, limit)
      .map(
        (a, i) => `
        <a class="article-card${a.cover ? " has-cover" : ""}" ${articleTarget(a)} data-reveal style="--reveal-delay:${i * 0.1}s">
          ${a.cover ? `<div class="article-thumb"><img src="${esc(a.cover)}" alt="" loading="lazy"><span class="num">${pad(i + 1)}</span></div>` : `<span class="num">${pad(i + 1)}</span>`}
          <h3>${esc(a.title)}${sampleBadge(a)}</h3>
          <p>${esc(a.excerpt)}</p>
          <div class="article-meta"><span>${esc(a.topic)}</span><span>${esc(a.readTime)}</span></div>
          <div class="read-link"><span>READ THE ARTICLE</span>${icon("arrow")}</div>
        </a>`
      )
      .join("");
  });
}

function renderArticlesPage() {
  const feature = document.querySelector("[data-article-feature]");
  const index = document.querySelector("[data-article-index]");
  const filter = document.querySelector("[data-topic-filter]");
  if (!feature || !index) return;

  const all = sortedArticles();
  const topics = ["All", ...new Set(all.map((a) => a.topic))];
  filter.innerHTML = topics
    .map((t, i) => `<button type="button" aria-pressed="${i === 0}" data-topic="${esc(t)}">${esc(t)}</button>`)
    .join("");

  const draw = (topic) => {
    const list = topic === "All" ? all : all.filter((a) => a.topic === topic);
    if (!list.length) {
      feature.innerHTML = "";
      index.innerHTML = '<p class="empty-state">No articles in this topic yet.</p>';
      return;
    }
    const [first, ...rest] = list;
    const words = first.title.split(" ");
    const half = Math.ceil(words.length / 2);
    feature.innerHTML = `
      <a class="article-feature" ${articleTarget(first)} data-reveal>
        <div class="article-cover${first.cover ? " has-image" : ""}">
          ${first.cover ? `<img src="${esc(first.cover)}" alt="" loading="lazy">` : ""}
          <span class="big-num" aria-hidden="true">01</span>
          <p class="cover-word">Latest<em>${esc(first.topic)}.</em></p>
        </div>
        <div class="article-body">
          <div class="article-meta"><span>${esc(first.topic)}</span><span>${fmtDate(first.date)}</span><span>${esc(first.readTime)}</span></div>
          <h3>${esc(words.slice(0, half).join(" "))} <em>${esc(words.slice(half).join(" "))}</em>${sampleBadge(first)}</h3>
          <p>${esc(first.excerpt)}</p>
          <span class="read-link">Read the article ${icon("arrow")}</span>
        </div>
      </a>`;
    index.innerHTML = rest
      .map(
        (a, i) => `
        <a class="article-row" ${articleTarget(a)} data-reveal>
          <span class="num">${pad(i + 2)}</span>
          <span class="row-thumb">${a.cover ? `<img src="${esc(a.cover)}" alt="" loading="lazy">` : ""}</span>
          <div><h3>${esc(a.title)}${sampleBadge(a)}</h3><p>${esc(a.excerpt)}</p></div>
          <div class="row-meta"><strong>${esc(a.topic)}</strong>${fmtDate(a.date)} · ${esc(a.readTime)}</div>
          <span class="read-link">${icon("arrow")}</span>
        </a>`
      )
      .join("");
    observeReveals(feature.parentElement);
  };

  filter.addEventListener("click", (e) => {
    const btn = e.target.closest("button");
    if (!btn) return;
    filter.querySelectorAll("button").forEach((b) => b.setAttribute("aria-pressed", String(b === btn)));
    draw(btn.dataset.topic);
  });
  draw("All");
}

/* ---------- CV page ---------- */
function renderCV() {
  const el = document.querySelector("[data-cv-experience]");
  if (!el) return;
  el.innerHTML = EXPERIENCE.map(
    (job) => `
    <div class="cv-job">
      <div class="cv-job-top">
        <div><h4>${esc(job.role)}</h4><p class="where">${esc(job.company)} · ${esc(job.location)}</p></div>
        <p class="when">${esc(job.period)}</p>
      </div>
      <ul>${job.points.map((p) => `<li>${esc(p)}</li>`).join("")}</ul>
    </div>`
  ).join("");
}

/* ---------- Contact form → opens the visitor's email app ---------- */
function contactForm() {
  const form = document.querySelector("[data-contact-form]");
  if (!form) return;
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const data = new FormData(form);
    const subject = `Hello from ${data.get("name") || "your portfolio"}`;
    const body = `${data.get("message") || ""}\n\n— ${data.get("name") || ""}\n${data.get("email") || ""}`;
    window.location.href = `mailto:${SITE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  });
}

/* ---------- Fill SITE values into static markup ---------- */
function fillSiteValues() {
  document.querySelectorAll("[data-email]").forEach((a) => {
    a.href = `mailto:${SITE.email}`;
    if (!a.children.length && !a.textContent.trim()) a.textContent = SITE.email;
  });
  document.querySelectorAll("[data-email-text]").forEach((s) => (s.textContent = SITE.email));
  document.querySelectorAll("[data-cv-link]").forEach((a) => (a.href = SITE.cv));
  document.querySelectorAll("[data-blog-link]").forEach((a) => {
    a.href = SITE.blog;
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  });
  document.querySelectorAll("[data-social]").forEach((a) => (a.href = SITE.socials[a.dataset.social]));
}

/* ---------- Boot ---------- */
document.addEventListener("DOMContentLoaded", () => {
  buildChrome();
  fillSiteValues();
  renderProjects();
  renderTech();
  renderExperience();
  renderArticleCards();
  renderArticlesPage();
  renderCV();
  fillIcons();
  document.querySelectorAll("[data-split]").forEach(splitHeadline);
  observeReveals();
  scrollLinkedCards();
  startClock();
  contactForm();
});
