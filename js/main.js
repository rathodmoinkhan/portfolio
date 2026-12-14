/* ============================================================================
 * PORTFOLIO INTERACTIVE ENGINE & RENDERER
 * Clean, modular, accessible vanilla JavaScript powered by window.PORTFOLIO_DATA
 * ============================================================================ */

(function () {
  "use strict";

  const DATA = window.PORTFOLIO_DATA;
  if (!DATA) return;

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  /* --------------------------------------------------------------------------
     Utility Helpers
  -------------------------------------------------------------------------- */
  const escapeHtml = (str) =>
    String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");

  const $ = (selector, scope = document) => scope.querySelector(selector);
  const $$ = (selector, scope = document) => Array.from(scope.querySelectorAll(selector));

  function showToast(message) {
    const toast = $("#toast");
    if (!toast) return;
    toast.textContent = message;
    toast.classList.add("is-visible");
    clearTimeout(showToast._timer);
    showToast._timer = setTimeout(() => {
      toast.classList.remove("is-visible");
    }, 2800);
  }

  /* --------------------------------------------------------------------------
     SVG Icon Registry (Socials & Soft Skills)
  -------------------------------------------------------------------------- */
  const SOCIAL_ICONS = {
    linkedin: {
      label: "LinkedIn",
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>`
    },
    github: {
      label: "GitHub",
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/></svg>`
    },
    instagram: {
      label: "Instagram",
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`
    },
    email: {
      label: "Email",
      svg: `<svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>`
    }
  };

  const SOFT_ICONS = {
    message: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/></svg>`,
    users: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>`,
    compass: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polygon points="16.24 7.76 14.12 14.12 7.76 16.24 9.88 9.88 16.24 7.76"/></svg>`,
    cpu: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="4" y="4" width="16" height="16" rx="2"/><rect x="9" y="9" width="6" height="6"/><line x1="9" y1="1" x2="9" y2="4"/><line x1="15" y1="1" x2="15" y2="4"/><line x1="9" y1="20" x2="9" y2="23"/><line x1="15" y1="20" x2="15" y2="23"/><line x1="20" y1="9" x2="23" y2="9"/><line x1="20" y1="14" x2="23" y2="14"/><line x1="1" y1="9" x2="4" y2="9"/><line x1="1" y1="14" x2="4" y2="14"/></svg>`,
    clock: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="12" cy="12" r="10"/><polyline points="12 6 12 12 16 14"/></svg>`,
    sparkles: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3l1.8 5.4L19 10.2l-5.2 1.8L12 17.4l-1.8-5.4L5 10.2l5.2-1.8L12 3z"/><path d="M19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15z"/></svg>`,
    refresh: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polyline points="23 4 23 10 17 10"/><polyline points="1 20 1 14 7 14"/><path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"/></svg>`,
    zap: `<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"/></svg>`
  };

  /* --------------------------------------------------------------------------
     1. Hydrate Static & Dynamic Sections from PORTFOLIO_DATA
  -------------------------------------------------------------------------- */
  function hydrateProfile() {
    const p = DATA.profile;
    const setText = (id, val) => {
      const el = document.getElementById(id);
      if (el && val) el.textContent = val;
    };

    setText("preloader-initials", p.initials);
    setText("nav-initials", p.initials);
    setText("mobile-initials", p.initials);
    setText("footer-initials", p.initials);
    setText("nav-name", p.fullName);
    setText("hero-name", p.fullName);
    setText("hero-status", p.statusText);
    setText("hero-intro", p.heroIntro);
    setText("stat-projects", p.statProjects);
    setText("stat-degree", p.statDegree);
    setText("about-handle", p.handle);
    setText("about-full-name", p.fullName);
    setText("about-role-label", p.title.replace(/\|/g, "·"));
    setText("footer-name", p.fullName);
    setText("footer-title", p.title);
    setText("current-year", String(new Date().getFullYear()));

    const heroTitle = $("#hero-title");
    if (heroTitle) {
      heroTitle.innerHTML = p.title
        .split("|")
        .map((part) => escapeHtml(part.trim()))
        .join(` <span class="sep">|</span> `);
    }

    const copyright = $("#footer-copyright");
    if (copyright) {
      copyright.innerHTML = `&copy; <span id="current-year">${new Date().getFullYear()}</span> ${escapeHtml(
        p.fullName
      )}. All rights reserved.`;
    }

    ["hero-profile-img", "about-profile-img"].forEach((id) => {
      const img = document.getElementById(id);
      if (img) {
        img.src = p.profileImage;
        img.alt = `Portrait of ${p.fullName}`;
      }
    });

    // Social icon rows
    const socialMarkup = Object.entries(DATA.socials)
      .filter(([, url]) => Boolean(url))
      .map(([key, url]) => {
        const icon = SOCIAL_ICONS[key];
        if (!icon) return "";
        const isMail = key === "email" || url.startsWith("mailto:");
        return `
          <a
            href="${escapeHtml(url)}"
            class="social-btn magnetic"
            data-magnetic="0.3"
            aria-label="${escapeHtml(icon.label)}"
            title="${escapeHtml(icon.label)}"
            ${isMail ? "" : 'target="_blank" rel="noopener noreferrer"'}
          >${icon.svg}</a>
        `;
      })
      .join("");

    ["hero-socials", "mobile-socials", "footer-socials"].forEach((id) => {
      const el = document.getElementById(id);
      if (el) el.innerHTML = socialMarkup;
    });
  }

  function renderAbout() {
    const miniStats = $("#about-mini-stats");
    if (miniStats) {
      miniStats.innerHTML = DATA.about.miniStats
        .map(
          (item) => `
            <div class="mini-stat">
              <strong>${escapeHtml(item.value)}</strong>
              <span>${escapeHtml(item.label)}</span>
            </div>
          `
        )
        .join("");
    }

    const grid = $("#about-cards-grid");
    if (!grid) return;

    const a = DATA.about;
    grid.innerHTML = `
      <article class="about-info-card glass-card spotlight-card is-wide reveal">
        <div class="card-head-inline">
          <div class="card-icon-box">${SOFT_ICONS.sparkles}</div>
          <h3>Professional Introduction</h3>
        </div>
        <p>${escapeHtml(a.professionalIntro)}</p>
      </article>

      <article class="about-info-card glass-card spotlight-card reveal" data-delay="60">
        <div class="card-head-inline">
          <div class="card-icon-box">${SOFT_ICONS.compass}</div>
          <h3>Career Objective</h3>
        </div>
        <p>${escapeHtml(a.careerObjective)}</p>
      </article>

      <article class="about-info-card glass-card spotlight-card reveal" data-delay="120">
        <div class="card-head-inline">
          <div class="card-icon-box">${SOFT_ICONS.zap}</div>
          <h3>My Goals</h3>
        </div>
        <p>${escapeHtml(a.goals)}</p>
      </article>

      <article class="about-info-card glass-card spotlight-card is-wide reveal" data-delay="160">
        <div class="card-head-inline">
          <div class="card-icon-box">${SOFT_ICONS.cpu}</div>
          <h3>My Interests</h3>
        </div>
        <div class="chip-list">
          ${a.interests.map((tag) => `<span class="chip">${escapeHtml(tag)}</span>`).join("")}
        </div>
      </article>

      <article class="about-info-card glass-card spotlight-card is-wide reveal" data-delay="200">
        <div class="card-head-inline">
          <div class="card-icon-box">${SOFT_ICONS.users}</div>
          <h3>My Personal Information</h3>
        </div>
        <div class="personal-info-list">
          ${a.personalInfo
            .map(
              (info) => `
                <div class="personal-info-item">
                  <span class="personal-info-label">${escapeHtml(info.label)}</span>
                  <span class="personal-info-val">${escapeHtml(info.value)}</span>
                </div>
              `
            )
            .join("")}
        </div>
      </article>
    `;
  }

  function renderEducation() {
    const container = $("#education-timeline");
    if (!container) return;

    container.innerHTML = DATA.education
      .map(
        (edu, idx) => `
          <article class="timeline-item ${edu.isCurrent ? "is-current" : ""} reveal" data-delay="${idx * 80}">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-card glass-card spotlight-card">
              <div class="timeline-top">
                <span class="timeline-badge ${edu.isCurrent ? "is-live" : ""}">
                  ${escapeHtml(edu.status)}
                </span>
                <span class="timeline-year">${escapeHtml(edu.period)}</span>
              </div>
              <h3 class="timeline-title">${escapeHtml(edu.level)}</h3>
              <p class="timeline-org">${escapeHtml(edu.institution)}</p>
              <p class="timeline-desc">${escapeHtml(edu.description)}</p>
              <div class="timeline-meta">
                <span class="meta-pill">${escapeHtml(edu.score)}</span>
                ${edu.highlights.map((h) => `<span class="meta-pill">${escapeHtml(h)}</span>`).join("")}
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderSkills() {
    const circularGrid = $("#circular-skills-grid");
    if (circularGrid) {
      circularGrid.innerHTML = `
        <svg width="0" height="0" style="position:absolute" aria-hidden="true">
          <defs>
            <linearGradient id="skillRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stop-color="#06b6d4"/>
              <stop offset="50%" stop-color="#3b82f6"/>
              <stop offset="100%" stop-color="#8b5cf6"/>
            </linearGradient>
          </defs>
        </svg>
        ${DATA.technicalSkills.circular
          .map(
            (skill) => `
              <article class="circular-card glass-card spotlight-card">
                <div class="ring-wrap" data-ring-percent="${Number(skill.level)}">
                  <svg class="ring-svg" viewBox="0 0 100 100" aria-hidden="true">
                    <circle class="ring-bg" cx="50" cy="50" r="44"></circle>
                    <circle class="ring-progress" cx="50" cy="50" r="44" stroke="url(#skillRingGrad)"></circle>
                  </svg>
                  <span class="ring-value">${Number(skill.level)}%</span>
                </div>
                <h3>${escapeHtml(skill.name)}</h3>
                <span>${escapeHtml(skill.subtitle)}</span>
              </article>
            `
          )
          .join("")}
      `;
    }

    const techGrid = $("#technical-skills-grid");
    if (techGrid) {
      const categoryNames = {
        frontend: "Frontend",
        backend: "Backend & DB",
        languages: "Languages & Tools"
      };
      techGrid.innerHTML = DATA.technicalSkills.items
        .map(
          (skill, idx) => `
            <article class="skill-card glass-card spotlight-card reveal" data-category="${escapeHtml(skill.category)}" data-delay="${(idx % 4) * 50}">
              <div class="skill-card-head">
                <div class="skill-title-group">
                  <span class="skill-icon-badge">${escapeHtml(skill.code)}</span>
                  <div>
                    <h3>${escapeHtml(skill.name)}</h3>
                    <span class="skill-category-tag">${escapeHtml(categoryNames[skill.category] || skill.category)}</span>
                  </div>
                </div>
                <span class="skill-percent">${Number(skill.level)}%</span>
              </div>
              <div class="skill-bar-track" role="progressbar" aria-valuenow="${Number(skill.level)}" aria-valuemin="0" aria-valuemax="100" aria-label="${escapeHtml(skill.name)} proficiency">
                <div class="skill-bar-fill" data-bar-percent="${Number(skill.level)}"></div>
              </div>
            </article>
          `
        )
        .join("");
    }
  }

  function renderSoftSkills() {
    const grid = $("#soft-skills-grid");
    if (!grid) return;

    grid.innerHTML = DATA.softSkills
      .map(
        (skill, idx) => `
          <article class="soft-skill-card glass-card spotlight-card reveal" data-delay="${(idx % 4) * 60}">
            <div class="soft-icon" aria-hidden="true">
              ${SOFT_ICONS[skill.icon] || SOFT_ICONS.sparkles}
            </div>
            <h3>${escapeHtml(skill.name)}</h3>
            <p>${escapeHtml(skill.description)}</p>
          </article>
        `
      )
      .join("");
  }

  function renderProjects() {
    const grid = $("#projects-grid");
    if (!grid) return;

    grid.innerHTML = DATA.projects
      .map(
        (proj, idx) => `
          <article class="project-card glass-card spotlight-card tilt-card reveal" data-category="${escapeHtml(proj.category)}" data-delay="${idx * 70}">
            <div class="project-media">
              <img src="${escapeHtml(proj.image)}" alt="${escapeHtml(proj.name)} preview" loading="lazy" />
              <span class="project-badge">${escapeHtml(proj.badge)}</span>
            </div>
            <div class="project-body">
              <h3 class="project-title">${escapeHtml(proj.name)}</h3>
              <p class="project-desc">${escapeHtml(proj.description)}</p>
              <div class="project-tech">
                ${proj.technologies.map((tech) => `<span class="tech-pill">${escapeHtml(tech)}</span>`).join("")}
              </div>
              <div class="project-actions">
                <a href="${escapeHtml(proj.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-primary magnetic" data-magnetic="0.2">
                  <span>Live Demo</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
                    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6"/><polyline points="15 3 21 3 21 9"/><line x1="10" y1="14" x2="21" y2="3"/>
                  </svg>
                </a>
                <a href="${escapeHtml(proj.githubUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-sm btn-glass magnetic" data-magnetic="0.2">
                  <span>GitHub Code</span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2A10 10 0 0 0 2 12c0 4.42 2.87 8.17 6.84 9.5.5.08.66-.23.66-.5v-1.69c-2.77.6-3.36-1.34-3.36-1.34-.46-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.6.07-.6 1 .07 1.53 1.03 1.53 1.03.87 1.52 2.34 1.07 2.91.83.09-.65.35-1.09.63-1.34-2.22-.25-4.55-1.11-4.55-4.92 0-1.11.38-2 1.03-2.71-.1-.25-.45-1.29.1-2.64 0 0 .84-.27 2.75 1.02.79-.22 1.65-.33 2.5-.33.85 0 1.71.11 2.5.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.35.2 2.39.1 2.64.65.71 1.03 1.6 1.03 2.71 0 3.82-2.34 4.66-4.57 4.91.36.31.69.92.69 1.85V21c0 .27.16.59.67.5C19.14 20.16 22 16.42 22 12A10 10 0 0 0 12 2z"/>
                  </svg>
                </a>
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderCertificates() {
    const filterBar = $("#certificates-filter-bar");
    const grid = $("#certificates-grid");
    if (!grid) return;

    const categories = ["all", ...new Set(DATA.certificates.map((c) => c.category))];
    if (filterBar) {
      filterBar.innerHTML = categories
        .map(
          (cat, i) => `
            <button
              class="filter-btn ${i === 0 ? "active" : ""}"
              type="button"
              data-filter="${escapeHtml(cat)}"
              role="tab"
              aria-selected="${i === 0 ? "true" : "false"}"
            >
              ${cat === "all" ? "All Certificates" : escapeHtml(cat)}
            </button>
          `
        )
        .join("");
    }

    grid.innerHTML = DATA.certificates
      .map(
        (cert, idx) => `
          <article class="cert-card glass-card spotlight-card reveal" data-category="${escapeHtml(cert.category)}" data-delay="${(idx % 4) * 60}">
            <div class="cert-preview" data-cert-index="${idx}" role="button" tabindex="0" aria-label="Zoom preview of ${escapeHtml(cert.title)}">
              <img src="${escapeHtml(cert.image)}" alt="${escapeHtml(cert.title)} certificate" loading="lazy" />
              <div class="cert-zoom-hint">
                <span>
                  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="M21 21l-4.35-4.35M11 8v6M8 11h6"/></svg>
                  Click to Zoom
                </span>
              </div>
            </div>
            <div class="cert-body">
              <span class="cert-org">${escapeHtml(cert.organization)}</span>
              <h3 class="cert-title">${escapeHtml(cert.title)}</h3>
              <p class="cert-date">Completed: ${escapeHtml(cert.date)}</p>
              <button type="button" class="btn btn-sm btn-glow view-cert-btn" data-cert-index="${idx}">
                View Certificate
              </button>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderExperience() {
    const container = $("#experience-timeline");
    if (!container) return;

    container.innerHTML = DATA.experience
      .map(
        (exp, idx) => `
          <article class="timeline-item ${exp.badgeStyle === "is-live" ? "is-current" : ""} reveal" data-delay="${idx * 80}">
            <span class="timeline-node" aria-hidden="true"></span>
            <div class="timeline-card glass-card spotlight-card">
              <div class="timeline-top">
                <span class="timeline-badge ${escapeHtml(exp.badgeStyle)}">${escapeHtml(exp.type)}</span>
                <span class="timeline-year">${escapeHtml(exp.period)}</span>
              </div>
              <h3 class="timeline-title">${escapeHtml(exp.role)}</h3>
              <p class="timeline-org">${escapeHtml(exp.organization)}</p>
              <p class="timeline-desc">${escapeHtml(exp.description)}</p>
              <div class="timeline-meta">
                ${exp.tags.map((t) => `<span class="meta-pill">${escapeHtml(t)}</span>`).join("")}
              </div>
            </div>
          </article>
        `
      )
      .join("");
  }

  function renderContactChannels() {
    const container = $("#contact-channels");
    if (!container) return;

    const p = DATA.profile;
    const s = DATA.socials;

    container.innerHTML = `
      <div class="contact-channel-item">
        <div class="channel-left">
          <div class="channel-icon">${SOCIAL_ICONS.email.svg}</div>
          <div class="channel-meta">
            <span>Direct Email</span>
            <strong>${escapeHtml(p.email)}</strong>
          </div>
        </div>
        <button type="button" class="copy-btn" id="copy-email-btn" data-copy="${escapeHtml(p.email)}">Copy</button>
      </div>

      <a href="${escapeHtml(s.linkedin)}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
        <div class="channel-left">
          <div class="channel-icon">${SOCIAL_ICONS.linkedin.svg}</div>
          <div class="channel-meta">
            <span>LinkedIn Profile</span>
            <strong>Connect Professionally &rarr;</strong>
          </div>
        </div>
      </a>

      <a href="${escapeHtml(s.github)}" target="_blank" rel="noopener noreferrer" class="contact-channel-item">
        <div class="channel-left">
          <div class="channel-icon">${SOCIAL_ICONS.github.svg}</div>
          <div class="channel-meta">
            <span>GitHub Profile</span>
            <strong>Explore Source Repositories &rarr;</strong>
          </div>
        </div>
      </a>

      <div class="contact-channel-item">
        <div class="channel-left">
          <div class="channel-icon">${SOFT_ICONS.compass}</div>
          <div class="channel-meta">
            <span>Location &amp; Availability</span>
            <strong>${escapeHtml(p.location)} · ${escapeHtml(p.availability)}</strong>
          </div>
        </div>
      </div>
    `;

    const copyBtn = $("#copy-email-btn");
    if (copyBtn) {
      copyBtn.addEventListener("click", async () => {
        const email = copyBtn.getAttribute("data-copy");
        try {
          await navigator.clipboard.writeText(email);
          copyBtn.textContent = "Copied!";
          showToast(`Email copied: ${email}`);
          setTimeout(() => {
            copyBtn.textContent = "Copy";
          }, 1800);
        } catch {
          showToast(`Email: ${email}`);
        }
      });
    }
  }

  /* --------------------------------------------------------------------------
     2. Preloader with Initials
  -------------------------------------------------------------------------- */
  function initPreloader() {
    const preloader = $("#preloader");
    if (!preloader) return;

    const dismiss = () => {
      preloader.classList.add("is-done");
      document.body.classList.remove("is-loading");
    };

    if (prefersReducedMotion) {
      dismiss();
      return;
    }

    window.addEventListener("load", () => {
      setTimeout(dismiss, 950);
    });
    // Safety fallback so preloader never blocks content
    setTimeout(dismiss, 2200);
  }

  /* --------------------------------------------------------------------------
     3. Typing Text Animation
  -------------------------------------------------------------------------- */
  function initTypingEffect() {
    const el = $("#typing-text");
    const roles = DATA.profile.typingRoles;
    if (!el || !roles || !roles.length) return;

    if (prefersReducedMotion) {
      el.textContent = roles[0];
      return;
    }

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function tick() {
      const current = roles[roleIndex];
      if (!isDeleting) {
        charIndex++;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === current.length) {
          isDeleting = true;
          setTimeout(tick, 1700);
          return;
        }
        setTimeout(tick, 75);
      } else {
        charIndex--;
        el.textContent = current.slice(0, charIndex);
        if (charIndex === 0) {
          isDeleting = false;
          roleIndex = (roleIndex + 1) % roles.length;
          setTimeout(tick, 320);
          return;
        }
        setTimeout(tick, 42);
      }
    }

    tick();
  }

  /* --------------------------------------------------------------------------
     4. Floating Particle Constellation Canvas
  -------------------------------------------------------------------------- */
  function initParticles() {
    const canvas = $("#particles-canvas");
    if (!canvas || prefersReducedMotion) return;

    const ctx = canvas.getContext("2d");
    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = null;
    const pointer = { x: null, y: null };

    function resize() {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const count = Math.min(62, Math.max(24, Math.floor((width * height) / 24000)));
      particles = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.42,
        vy: (Math.random() - 0.5) * 0.42,
        r: Math.random() * 1.8 + 0.8,
        hue: Math.random() > 0.5 ? "56, 189, 248" : "139, 92, 246"
      }));
    }

    function step() {
      ctx.clearRect(0, 0, width, height);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.hue}, 0.65)`;
        ctx.fill();

        for (let j = i + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const distSq = dx * dx + dy * dy;
          if (distSq < 15600) {
            const alpha = (1 - Math.sqrt(distSq) / 125) * 0.16;
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.strokeStyle = `rgba(56, 189, 248, ${alpha})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }

        if (pointer.x !== null) {
          const dx = p.x - pointer.x;
          const dy = p.y - pointer.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(pointer.x, pointer.y);
            ctx.strokeStyle = `rgba(139, 92, 246, ${(1 - dist / 140) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.stroke();
          }
        }
      }

      rafId = requestAnimationFrame(step);
    }

    window.addEventListener("resize", resize);
    if (isDesktopPointer) {
      window.addEventListener("mousemove", (e) => {
        pointer.x = e.clientX;
        pointer.y = e.clientY;
      });
      window.addEventListener("mouseleave", () => {
        pointer.x = null;
        pointer.y = null;
      });
    }

    document.addEventListener("visibilitychange", () => {
      if (document.hidden && rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      } else if (!document.hidden && !rafId) {
        step();
      }
    });

    resize();
    step();
  }

  /* --------------------------------------------------------------------------
     5. Desktop Interactive Cursor, Spotlight Cards, Magnetic Buttons & 3D Tilt
  -------------------------------------------------------------------------- */
  function initDesktopEffects() {
    if (!isDesktopPointer || prefersReducedMotion) return;

    const ring = $("#cursor-ring");
    const dot = $("#cursor-dot");
    let mouseX = -100;
    let mouseY = -100;
    let ringX = -100;
    let ringY = -100;

    if (ring && dot) {
      window.addEventListener("mousemove", (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
        dot.style.left = `${mouseX}px`;
        dot.style.top = `${mouseY}px`;
        ring.classList.add("is-visible");
        dot.classList.add("is-visible");
      });

      const animateCursor = () => {
        ringX += (mouseX - ringX) * 0.18;
        ringY += (mouseY - ringY) * 0.18;
        ring.style.left = `${ringX}px`;
        ring.style.top = `${ringY}px`;
        requestAnimationFrame(animateCursor);
      };
      animateCursor();

      document.addEventListener("mouseover", (e) => {
        const interactive = e.target.closest("a, button, .cert-preview, input, textarea");
        if (interactive) {
          ring.classList.add("is-hover");
          dot.classList.add("is-hover");
        }
      });

      document.addEventListener("mouseout", (e) => {
        const interactive = e.target.closest("a, button, .cert-preview, input, textarea");
        if (interactive) {
          ring.classList.remove("is-hover");
          dot.classList.remove("is-hover");
        }
      });
    }

    // Spotlight cursor position inside cards
    document.addEventListener("mousemove", (e) => {
      const card = e.target.closest(".spotlight-card");
      if (!card) return;
      const rect = card.getBoundingClientRect();
      card.style.setProperty("--spot-x", `${e.clientX - rect.left}px`);
      card.style.setProperty("--spot-y", `${e.clientY - rect.top}px`);
    });

    // Magnetic buttons
    $$(".magnetic").forEach((el) => {
      const strength = parseFloat(el.dataset.magnetic || "0.25");
      el.addEventListener("mousemove", (e) => {
        const rect = el.getBoundingClientRect();
        const x = (e.clientX - rect.left - rect.width / 2) * strength;
        const y = (e.clientY - rect.top - rect.height / 2) * strength;
        el.style.transform = `translate(${x}px, ${y}px)`;
      });
      el.addEventListener("mouseleave", () => {
        el.style.transform = "";
      });
    });

    // 3D Tilt effect on project cards
    $$(".tilt-card").forEach((card) => {
      card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        const rotateX = (-y * 8).toFixed(2);
        const rotateY = (x * 8).toFixed(2);
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-4px)`;
      });

      card.addEventListener("mouseleave", () => {
        card.style.transform = "";
      });
    });
  }

  /* --------------------------------------------------------------------------
     6. Scroll Reveal, Skill Bars, Circular Rings & Navbar Active State
  -------------------------------------------------------------------------- */
  function initScrollAndObservers() {
    const header = $("#site-header");
    const progressBar = $("#scroll-progress");

    const onScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const pct = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
      if (progressBar) progressBar.style.width = `${pct}%`;
      if (header) header.classList.toggle("is-scrolled", scrollTop > 24);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    // Reveal Observer
    const revealEls = $$(".reveal");
    if ("IntersectionObserver" in window && !prefersReducedMotion) {
      const revealObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const delay = Number(entry.target.dataset.delay || 0);
            setTimeout(() => {
              entry.target.classList.add("is-revealed");
            }, delay);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
      );
      revealEls.forEach((el) => revealObserver.observe(el));
    } else {
      revealEls.forEach((el) => el.classList.add("is-revealed"));
    }

    // Skill Bars & Circular Rings Observer
    const animateBars = (target) => {
      $$(".skill-bar-fill", target).forEach((bar) => {
        bar.style.width = `${bar.dataset.barPercent}%`;
      });
    };

    const animateRings = (target) => {
      const circumference = 2 * Math.PI * 44; // r = 44 => ~276.46
      $$(".ring-wrap", target).forEach((wrap) => {
        const pct = Number(wrap.dataset.ringPercent || 0);
        const circle = $(".ring-progress", wrap);
        if (circle) {
          circle.style.strokeDashoffset = String(circumference - (pct / 100) * circumference);
        }
      });
    };

    const skillsSection = $("#skills");
    if (skillsSection && "IntersectionObserver" in window && !prefersReducedMotion) {
      const skillObserver = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            animateBars(skillsSection);
            animateRings(skillsSection);
            observer.unobserve(entry.target);
          });
        },
        { threshold: 0.15 }
      );
      skillObserver.observe(skillsSection);
    } else if (skillsSection) {
      animateBars(skillsSection);
      animateRings(skillsSection);
    }

    // Active nav link highlight by section
    const navLinks = $$(".desktop-nav .nav-link");
    const sections = $$("main section[id]");
    if ("IntersectionObserver" in window && sections.length) {
      const sectionObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const id = entry.target.getAttribute("id");
            navLinks.forEach((link) => {
              const target = link.getAttribute("href") === `#${id}`;
              link.classList.toggle("active", target);
            });
          });
        },
        { rootMargin: "-42% 0px -48% 0px" }
      );
      sections.forEach((sec) => sectionObserver.observe(sec));
    }
  }

  /* --------------------------------------------------------------------------
     7. Mobile Navigation Drawer
  -------------------------------------------------------------------------- */
  function initMobileNav() {
    const toggle = $("#menu-toggle");
    const drawer = $("#mobile-drawer");
    const backdrop = $("#mobile-backdrop");
    const closeBtn = $("#drawer-close");

    if (!toggle || !drawer) return;

    const setOpen = (open) => {
      drawer.classList.toggle("is-open", open);
      drawer.setAttribute("aria-hidden", String(!open));
      toggle.setAttribute("aria-expanded", String(open));
      document.body.classList.toggle("modal-open", open);
    };

    toggle.addEventListener("click", () => setOpen(true));
    if (backdrop) backdrop.addEventListener("click", () => setOpen(false));
    if (closeBtn) closeBtn.addEventListener("click", () => setOpen(false));

    $$(".mobile-nav-link", drawer).forEach((link) => {
      link.addEventListener("click", () => setOpen(false));
    });

    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && drawer.classList.contains("is-open")) {
        setOpen(false);
      }
    });
  }

  /* --------------------------------------------------------------------------
     8. Unified Category Filtering (Skills, Projects, Certificates)
  -------------------------------------------------------------------------- */
  function setupFilterGroup(barSelector, gridSelector, itemSelector) {
    const bar = $(barSelector);
    const grid = $(gridSelector);
    if (!bar || !grid) return;

    bar.addEventListener("click", (e) => {
      const btn = e.target.closest(".filter-btn");
      if (!btn) return;

      const filter = btn.dataset.filter;
      $$(".filter-btn", bar).forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });

      $$(itemSelector, grid).forEach((item) => {
        const cats = (item.dataset.category || "").split(/\s+/);
        const match = filter === "all" || cats.includes(filter);
        item.classList.toggle("is-hidden", !match);
        if (match) item.classList.add("is-revealed");
      });
    });
  }

  /* --------------------------------------------------------------------------
     9. Certificate Lightbox & Click-to-Zoom Modal
  -------------------------------------------------------------------------- */
  function initCertificateModal() {
    const modal = $("#cert-modal");
    const grid = $("#certificates-grid");
    if (!modal || !grid) return;

    const img = $("#modal-cert-img");
    const stage = $("#cert-modal-stage");
    const title = $("#modal-cert-title");
    const org = $("#modal-cert-org");
    const date = $("#modal-cert-date");
    const credId = $("#modal-cert-id");
    const verify = $("#modal-cert-verify");
    const zoomLabel = $("#zoom-level");

    let currentIndex = 0;
    let zoom = 1;

    const applyZoom = (nextZoom) => {
      zoom = Math.min(2.5, Math.max(1, Number(nextZoom.toFixed(2))));
      img.style.transform = `scale(${zoom})`;
      if (zoomLabel) zoomLabel.textContent = `${Math.round(zoom * 100)}%`;
      stage.classList.toggle("is-zoomed", zoom > 1);
    };

    const openModal = (index) => {
      const certs = DATA.certificates;
      if (!certs.length) return;
      currentIndex = (index + certs.length) % certs.length;
      const cert = certs[currentIndex];

      img.src = cert.image;
      img.alt = `${cert.title} certificate preview`;
      title.textContent = cert.title;
      org.textContent = cert.organization;
      date.textContent = `Completed: ${cert.date}`;
      credId.textContent = cert.credentialId ? `ID: ${cert.credentialId}` : "";
      verify.href = cert.verifyUrl || "#";
      verify.style.display = cert.verifyUrl ? "inline-flex" : "none";

      applyZoom(1);
      modal.classList.add("is-open");
      modal.setAttribute("aria-hidden", "false");
      document.body.classList.add("modal-open");
    };

    const closeModal = () => {
      modal.classList.remove("is-open");
      modal.setAttribute("aria-hidden", "true");
      document.body.classList.remove("modal-open");
    };

    grid.addEventListener("click", (e) => {
      const trigger = e.target.closest("[data-cert-index]");
      if (!trigger) return;
      openModal(Number(trigger.dataset.certIndex));
    });

    grid.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        const preview = e.target.closest(".cert-preview[data-cert-index]");
        if (preview) {
          e.preventDefault();
          openModal(Number(preview.dataset.certIndex));
        }
      }
    });

    stage.addEventListener("click", () => {
      applyZoom(zoom > 1 ? 1 : 1.75);
    });

    $("#zoom-in-btn")?.addEventListener("click", () => applyZoom(zoom + 0.35));
    $("#zoom-out-btn")?.addEventListener("click", () => applyZoom(zoom - 0.35));
    $("#zoom-reset-btn")?.addEventListener("click", () => applyZoom(1));
    $("#cert-prev-btn")?.addEventListener("click", () => openModal(currentIndex - 1));
    $("#cert-next-btn")?.addEventListener("click", () => openModal(currentIndex + 1));
    $("#cert-modal-close")?.addEventListener("click", closeModal);
    $("#cert-modal-backdrop")?.addEventListener("click", closeModal);

    document.addEventListener("keydown", (e) => {
      if (!modal.classList.contains("is-open")) return;
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") openModal(currentIndex + 1);
      if (e.key === "ArrowLeft") openModal(currentIndex - 1);
    });
  }

  /* --------------------------------------------------------------------------
     10. Contact Form Validation & Animated Feedback
  -------------------------------------------------------------------------- */
  function initContactForm() {
    const form = $("#contact-form");
    if (!form) return;

    const feedback = $("#form-feedback");
    const submitBtn = $("#submit-btn");

    const validators = {
      name: (v) => (v.trim().length >= 2 ? "" : "Please enter your full name (at least 2 characters)."),
      email: (v) =>
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? "" : "Please enter a valid email address.",
      subject: (v) => (v.trim().length >= 3 ? "" : "Please enter a subject (at least 3 characters)."),
      message: (v) => (v.trim().length >= 10 ? "" : "Please write a message of at least 10 characters.")
    };

    const validateField = (input) => {
      const rule = validators[input.name];
      if (!rule) return true;
      const errMsg = rule(input.value);
      const group = input.closest(".form-group");
      const errEl = document.getElementById(`error-${input.name}`);
      if (group) group.classList.toggle("has-error", Boolean(errMsg));
      if (errEl) errEl.textContent = errMsg;
      return !errMsg;
    };

    $$("input, textarea", form).forEach((field) => {
      field.addEventListener("blur", () => validateField(field));
      field.addEventListener("input", () => {
        if (field.closest(".form-group")?.classList.contains("has-error")) {
          validateField(field);
        }
      });
    });

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const fields = $$("input, textarea", form);
      const allValid = fields.every((field) => validateField(field));

      if (!allValid) {
        feedback.className = "form-feedback is-error";
        feedback.textContent = "Please fix the highlighted fields above before sending.";
        return;
      }

      const name = $("#contact-name").value.trim();
      const email = $("#contact-email").value.trim();
      const subject = $("#contact-subject").value.trim();
      const message = $("#contact-message").value.trim();

      submitBtn.disabled = true;
      $(".btn-label", submitBtn).textContent = "Preparing Message...";

      setTimeout(() => {
        submitBtn.disabled = false;
        $(".btn-label", submitBtn).textContent = "Send Message";

        feedback.className = "form-feedback is-success";
        feedback.innerHTML = `Thank you, <strong>${escapeHtml(
          name
        )}</strong>! Your message has been validated and prepared for <strong>${escapeHtml(
          DATA.profile.email
        )}</strong>.`;

        showToast("Message validated & ready!");

        // Open default mail client gracefully if user wants direct dispatch
        const mailtoBody = encodeURIComponent(`From: ${name} (${email})\n\n${message}`);
        const mailtoUrl = `mailto:${encodeURIComponent(DATA.profile.email)}?subject=${encodeURIComponent(
          subject
        )}&body=${mailtoBody}`;
        const link = document.createElement("a");
        link.href = mailtoUrl;
        link.style.display = "none";
        document.body.appendChild(link);
        link.click();
        link.remove();

        form.reset();
      }, 650);
    });
  }

  /* --------------------------------------------------------------------------
     Bootstrap Portfolio Application
  -------------------------------------------------------------------------- */
  function init() {
    hydrateProfile();
    renderAbout();
    renderEducation();
    renderSkills();
    renderSoftSkills();
    renderProjects();
    renderCertificates();
    renderExperience();
    renderContactChannels();

    initPreloader();
    initTypingEffect();
    initParticles();
    initDesktopEffects();
    initScrollAndObservers();
    initMobileNav();

    setupFilterGroup("#skills-filter-bar", "#technical-skills-grid", ".skill-card");
    setupFilterGroup("#projects-filter-bar", "#projects-grid", ".project-card");
    setupFilterGroup("#certificates-filter-bar", "#certificates-grid", ".cert-card");

    initCertificateModal();
    initContactForm();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
