// ============================================================
// index.ts — Application entry point
// ============================================================
import "../styles/main.scss";

import { ThemeManager } from "./components/Components";
import { Navbar } from "./components/Navbar";
import {
  TypeEffect,
  ScrollReveal,
  SkillBars,
  ProjectSystem,
  TestimonialsSlider,
  ContactFormHandler,
  StatCounter,
} from "./components/Components";

import { qs, qsa, scrollTo, animateNumber } from "./utils/helpers";
import { PROJECTS, SKILLS, EXPERIENCE, TESTIMONIALS, SERVICES } from "./data";
import type { Project, Skill, Experience, Testimonial, Service } from "./types";

// ============================================================
// Render functions
// ============================================================

/**
 * Render project cards into the projects grid.
 */
function renderProjects(): void {
  const grid = qs(".projects__grid");
  if (!grid) return;

  const html = PROJECTS.map(
    (p: Project) => `
    <article
      class="projects__card reveal"
      data-id="${p.id}"
      data-category="${p.category}"
      role="button"
      tabindex="0"
      aria-label="View ${p.title} project details"
    >
      <div class="projects__card-image">
        <img src="${p.imgurl}" alt="D fashion hub" class="project__img">
        <div class="projects__card-image-overlay">
          <a href="${p.liveUrl}" class="projects__icon-link" target="_blank" rel="noopener noreferrer" aria-label="Live demo" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
          </a>
          <a href="${p.githubUrl}" class="projects__icon-link" target="_blank" rel="noopener noreferrer" aria-label="GitHub repository" onclick="event.stopPropagation()">
            <svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
          </a>
        </div>
      </div>
      <div class="projects__card-body">
        <p class="projects__card-category">${p.category}</p>
        <h3 class="projects__card-title">${p.title}</h3>
        <p class="projects__card-desc">${p.description}</p>
        <div class="projects__card-stack">
          ${p.techStack
            .slice(0, 4)
            .map((t) => `<span class="projects__tag">${t}</span>`)
            .join("")}
          ${p.techStack.length > 4 ? `<span class="projects__tag">+${p.techStack.length - 4}</span>` : ""}
        </div>
        <div class="projects__card-links">
          <a href="${p.liveUrl}" class="projects__link projects__link--demo" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" width="14" height="14"><path d="M18 13v6a2 2 0 01-2 2H5a2 2 0 01-2-2V8a2 2 0 012-2h6M15 3h6v6M10 14L21 3"/></svg>
            Live Demo
          </a>
          <a href="${p.githubUrl}" class="projects__link" target="_blank" rel="noopener noreferrer">
            <svg viewBox="0 0 24 24" fill="currentColor" width="14" height="14"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"/></svg>
            GitHub
          </a>
        </div>
      </div>
    </article>
  `,
  ).join("");

  grid.innerHTML = html;
}

/**
 * Render skill cards.
 */
function renderSkills(): void {
  const panels: Record<string, HTMLElement | null> = {
    frontend: qs('.skills__panel[data-panel="frontend"]'),
    backend: qs('.skills__panel[data-panel="backend"]'),
    tools: qs('.skills__panel[data-panel="tools"]'),
  };

  SKILLS.forEach((skill: Skill) => {
    const panel = panels[skill.category];
    if (!panel) return;

    const card = document.createElement("div");
    card.className = "skills__card reveal";
    card.innerHTML = `
      <div class="skills__card-header">
        <div class="skills__card-info">
          <span class="skills__card-icon">${skill.icon}</span>
          <div>
            <div class="skills__card-name">${skill.name}</div>
            <div class="skills__card-level">${skill.level}</div>
          </div>
        </div>
        <span class="skills__card-pct">${skill.percentage}%</span>
      </div>
      <div class="skills__card-bar">
        <div
          class="skills__card-bar-fill"
          style="--progress: ${skill.percentage}%"
          role="progressbar"
          aria-valuenow="${skill.percentage}"
          aria-valuemin="0"
          aria-valuemax="100"
          aria-label="${skill.name} proficiency"
        ></div>
      </div>
    `;
    panel.appendChild(card);
  });
}

/**
 * Render experience timeline.
 */
function renderExperience(): void {
  const container = qs(".experience__container");
  if (!container) return;

  const html = EXPERIENCE.map(
    (exp: Experience) => `
    <div class="experience__item reveal">
      <div class="experience__card">
        <div class="experience__card-header">
          <div>
            <h3 class="experience__card-role">${exp.role}</h3>
            <p class="experience__card-company">${exp.company}</p>
          </div>
          <span class="experience__card-date">${exp.period}</span>
        </div>
        <p class="experience__card-desc">${exp.description}</p>
        <div class="experience__card-tags">
          ${exp.tags.map((t) => `<span class="tag">${t}</span>`).join("")}
        </div>
      </div>
    </div>
  `,
  ).join("");

  container.innerHTML = html;
}

/**
 * Render testimonials.
 */
function renderTestimonials(): void {
  const track = qs(".testimonials__track");
  const dotsContainer = qs(".testimonials__dots");
  if (!track || !dotsContainer) return;

  track.innerHTML = TESTIMONIALS.map(
    (t: Testimonial) => `
    <div class="testimonials__slide">
      <div class="testimonials__card">
        <div class="testimonials__card-stars">${"★".repeat(t.rating)}</div>
        <p class="testimonials__card-quote">"</p>
        <p class="testimonials__card-text">${t.text}</p>
        <div class="testimonials__card-author">
          <div class="testimonials__card-avatar">${t.avatar}</div>
          <div>
            <div class="testimonials__card-name">${t.name}</div>
            <div class="testimonials__card-role">${t.role}, ${t.company}</div>
          </div>
        </div>
      </div>
    </div>
  `,
  ).join("");

  dotsContainer.innerHTML = TESTIMONIALS.map(
    (_, i) =>
      `<button class="testimonials__dot${i === 0 ? " active" : ""}" aria-label="Go to testimonial ${i + 1}"></button>`,
  ).join("");
}

/**
 * Render services.
 */
function renderServices(): void {
  const grid = qs(".services__grid");
  if (!grid) return;

  grid.innerHTML = SERVICES.map(
    (s: Service) => `
    <div class="services__card reveal">
      <span class="services__card-icon">${s.icon}</span>
      <h3 class="services__card-title">${s.title}</h3>
      <p class="services__card-desc">${s.description}</p>
      <ul class="services__card-features">
        ${s.features.map((f) => `<li>${f}</li>`).join("")}
      </ul>
    </div>
  `,
  ).join("");
}

/**
 * Back-to-top button behaviour.
 */
function initBackToTop(): void {
  const btn = qs(".back-to-top");
  if (!btn) return;

  window.addEventListener(
    "scroll",
    () => {
      btn.classList.toggle("is-visible", window.scrollY > 400);
    },
    { passive: true },
  );

  btn.addEventListener("click", () => scrollTo("body", 0));
}

// ============================================================
// Bootstrap
// ============================================================
document.addEventListener("DOMContentLoaded", () => {
  // 1. Apply theme before paint (avoid FOUC)
  new ThemeManager();

  // 2. Render dynamic content
  renderProjects();
  renderSkills();
  renderExperience();
  renderTestimonials();
  renderServices();

  // 3. Initialize components
  new Navbar();
  new ScrollReveal();
  new SkillBars();
  new ProjectSystem();
  new TestimonialsSlider();
  new ContactFormHandler();
  new StatCounter();

  // 4. Typing effect
  new TypeEffect(".hero__typing", [
    "Frontend Engineer",
    "UI/UX Designer",
    "Full Stack Developer",
    "Open Source Contributor",
    "Performance Advocate",
  ]);

  // 5. Back to top
  initBackToTop();

  console.log(
    "%c🚀 Portfolio loaded",
    "color: #F59E0B; font-size: 16px; font-weight: bold;",
  );
});
