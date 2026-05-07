// ============================================================
// components/TypeEffect.ts — Typing animation for hero section
// ============================================================
export class TypeEffect {
  private element: HTMLElement;
  private cursor: HTMLElement | null;
  private phrases: string[];
  private currentIndex: number = 0;
  private charIndex: number = 0;
  private isDeleting: boolean = false;
  private typingSpeed: number = 90;
  private deleteSpeed: number = 50;
  private pauseDuration: number = 2200;
  private timer: ReturnType<typeof setTimeout> | null = null;

  constructor(elementSelector: string, phrases: string[]) {
    this.element = document.querySelector(elementSelector) as HTMLElement;
    this.cursor = document.querySelector(".hero__cursor");
    this.phrases = phrases;

    if (this.element && this.phrases.length > 0) {
      this.tick();
    }
  }

  private tick(): void {
    const currentPhrase = this.phrases[this.currentIndex];

    if (this.isDeleting) {
      this.charIndex--;
    } else {
      this.charIndex++;
    }

    this.element.textContent = currentPhrase.slice(0, this.charIndex);

    let delay = this.isDeleting ? this.deleteSpeed : this.typingSpeed;

    // Finish typing — pause then delete
    if (!this.isDeleting && this.charIndex === currentPhrase.length) {
      delay = this.pauseDuration;
      this.isDeleting = true;
    }

    // Finish deleting — move to next phrase
    if (this.isDeleting && this.charIndex === 0) {
      this.isDeleting = false;
      this.currentIndex = (this.currentIndex + 1) % this.phrases.length;
      delay = 400;
    }

    this.timer = setTimeout(() => this.tick(), delay);
  }

  public destroy(): void {
    if (this.timer !== null) clearTimeout(this.timer);
  }
}

// ============================================================
// components/ScrollReveal.ts — Intersection Observer animations
// ============================================================
export class ScrollReveal {
  private observer: IntersectionObserver;

  constructor() {
    this.observer = new IntersectionObserver(this.handleIntersect.bind(this), {
      threshold: 0.12,
      rootMargin: "0px 0px -40px 0px",
    });
    this.observe();
  }

  private observe(): void {
    document
      .querySelectorAll<HTMLElement>(".reveal, .reveal-left, .reveal-right")
      .forEach((el) => this.observer.observe(el));
  }

  private handleIntersect(entries: IntersectionObserverEntry[]): void {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        this.observer.unobserve(entry.target);
      }
    });
  }

  /** Re-scan DOM for new .reveal elements (after dynamic rendering) */
  public refresh(): void {
    document
      .querySelectorAll<HTMLElement>(
        ".reveal:not(.is-visible), .reveal-left:not(.is-visible), .reveal-right:not(.is-visible)",
      )
      .forEach((el) => this.observer.observe(el));
  }
}

// ============================================================
// components/SkillBars.ts — Animated skill progress bars
// ============================================================
import { qs, qsa } from "../utils/helpers";
export class SkillBars {
  private tabs: HTMLElement[];
  private panels: HTMLElement[];
  private animated: Set<string> = new Set();

  constructor() {
    this.tabs = qsa(".skills__tab");
    this.panels = qsa(".skills__panel");
    this.bindTabs();
    this.observeSkillCards();
  }

  private bindTabs(): void {
    this.tabs.forEach((tab) => {
      tab.addEventListener("click", () => {
        const target = tab.dataset.tab ?? "frontend";
        this.switchTab(target);
      });
    });
  }

  private switchTab(name: string): void {
    this.tabs.forEach((t) =>
      t.classList.toggle("active", t.dataset.tab === name),
    );
    this.panels.forEach((p) =>
      p.classList.toggle("active", p.dataset.panel === name),
    );
    // Trigger bar animations for newly visible panel
    this.animateBarsInPanel(name);
  }

  private observeSkillCards(): void {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const card = entry.target.closest(".skills__panel");
            const panelName = (card as HTMLElement)?.dataset.panel ?? "";
            if (panelName && !this.animated.has(panelName)) {
              this.animateBarsInPanel(panelName);
            }
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.2 },
    );

    qsa(".skills__panel.active").forEach((panel) => observer.observe(panel));
  }

  private animateBarsInPanel(panelName: string): void {
    if (this.animated.has(panelName)) return;
    this.animated.add(panelName);

    const panel = qs(`.skills__panel[data-panel="${panelName}"]`);
    if (!panel) return;

    const bars = qsa<HTMLElement>(".skills__card-bar-fill", panel);
    bars.forEach((bar, i) => {
      setTimeout(() => {
        bar.classList.add("animated");
      }, i * 80);
    });
  }
}

// ============================================================
// components/ProjectFilter.ts — Project filtering + modal
// ============================================================
import type { Project } from "../types";
import { PROJECTS } from "../data";

export class ProjectSystem {
  private filters: HTMLElement[];
  private cards: HTMLElement[];
  private modal: HTMLElement | null;
  private overlay: HTMLElement | null;
  private currentFilter: string = "all";

  constructor() {
    this.filters = qsa(".projects__filter");
    this.cards = qsa(".projects__card");
    this.modal = qs(".modal");
    this.overlay = qs(".modal-overlay");

    this.bindFilters();
    this.bindCards();
    this.bindModal();
  }

  private bindFilters(): void {
    this.filters.forEach((btn) => {
      btn.addEventListener("click", () => {
        const filter = btn.dataset.filter ?? "all";
        this.filterProjects(filter);
      });
    });
  }

  private filterProjects(filter: string): void {
    this.currentFilter = filter;

    this.filters.forEach((b) =>
      b.classList.toggle("active", b.dataset.filter === filter),
    );

    this.cards.forEach((card) => {
      const category = card.dataset.category ?? "";
      const show = filter === "all" || category === filter;

      if (show) {
        card.classList.remove("hidden");
        card.style.animation = "scaleIn 0.3s ease both";
      } else {
        card.classList.add("hidden");
        card.style.animation = "";
      }
    });
  }

  private bindCards(): void {
    this.cards.forEach((card) => {
      card.addEventListener("click", (e: MouseEvent) => {
        // Don't open modal when clicking action links
        if ((e.target as HTMLElement).closest("a")) return;
        const id = parseInt(card.dataset.id ?? "0", 10);
        const project = PROJECTS.find((p) => p.id === id);
        if (project) this.openModal(project);
      });

      // Keyboard accessibility
      card.addEventListener("keydown", (e: KeyboardEvent) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          card.click();
        }
      });
    });
  }

  private openModal(project: Project): void {
    if (!this.modal || !this.overlay) return;

    // Populate modal
    const imgEl = this.modal.querySelector<HTMLElement>(".modal__image");
    const catEl = this.modal.querySelector<HTMLElement>(".modal__category");
    const titleEl = this.modal.querySelector<HTMLElement>(".modal__title");
    const descEl = this.modal.querySelector<HTMLElement>(".modal__desc");
    const stackEl = this.modal.querySelector<HTMLElement>(".modal__stack");
    const liveEl =
      this.modal.querySelector<HTMLAnchorElement>(".modal__link--live");
    const ghEl = this.modal.querySelector<HTMLAnchorElement>(
      ".modal__link--github",
    );

    if (imgEl) imgEl.textContent = project.imgurl;
    if (catEl) catEl.textContent = project.category.toUpperCase();
    if (titleEl) titleEl.textContent = project.title;
    if (descEl) descEl.textContent = project.longDescription;
    if (liveEl) liveEl.href = project.liveUrl;
    if (ghEl) ghEl.href = project.githubUrl;

    if (stackEl) {
      stackEl.innerHTML = project.techStack
        .map((t) => `<span class="modal__tag">${t}</span>`)
        .join("");
    }

    this.overlay.classList.add("is-open");
    document.body.style.overflow = "hidden";

    // Focus close button
    const closeBtn = this.modal.querySelector<HTMLElement>(".modal__close");
    closeBtn?.focus();
  }

  private closeModal(): void {
    this.overlay?.classList.remove("is-open");
    document.body.style.overflow = "";
  }

  private bindModal(): void {
    // Close button
    this.modal
      ?.querySelector(".modal__close")
      ?.addEventListener("click", () => this.closeModal());

    // Overlay click
    this.overlay?.addEventListener("click", (e: MouseEvent) => {
      if (e.target === this.overlay) this.closeModal();
    });

    // Escape key
    document.addEventListener("keydown", (e: KeyboardEvent) => {
      if (e.key === "Escape" && this.overlay?.classList.contains("is-open")) {
        this.closeModal();
      }
    });
  }
}

// ============================================================
// components/Testimonials.ts — Carousel slider
// ============================================================
export class TestimonialsSlider {
  private track: HTMLElement | null;
  private slides: HTMLElement[];
  private dots: HTMLElement[];
  private prevBtn: HTMLElement | null;
  private nextBtn: HTMLElement | null;
  private current: number = 0;
  private slidesPerView: number = 1;
  private autoInterval: ReturnType<typeof setInterval> | null = null;

  constructor() {
    this.track = qs(".testimonials__track");
    this.slides = qsa(".testimonials__slide");
    this.dots = qsa(".testimonials__dot");
    this.prevBtn = qs(".testimonials__btn--prev");
    this.nextBtn = qs(".testimonials__btn--next");

    if (!this.track || this.slides.length === 0) return;

    this.updateSlidesPerView();
    this.bindControls();
    this.startAuto();

    window.addEventListener("resize", () => {
      this.updateSlidesPerView();
      this.goTo(0);
    });
  }

  private updateSlidesPerView(): void {
    if (window.innerWidth >= 1024) {
      this.slidesPerView = 3;
    } else if (window.innerWidth >= 768) {
      this.slidesPerView = 2;
    } else {
      this.slidesPerView = 1;
    }
  }

  private goTo(index: number): void {
    const max = Math.max(0, this.slides.length - this.slidesPerView);
    this.current = Math.min(Math.max(index, 0), max);
    const offset = -(this.current * (100 / this.slidesPerView));
    if (this.track) {
      this.track.style.transform = `translateX(${offset}%)`;
    }
    this.dots.forEach((d, i) =>
      d.classList.toggle("active", i === this.current),
    );
  }

  private bindControls(): void {
    this.prevBtn?.addEventListener("click", () => {
      this.goTo(this.current - 1);
      this.resetAuto();
    });

    this.nextBtn?.addEventListener("click", () => {
      this.goTo(this.current + 1);
      this.resetAuto();
    });

    this.dots.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        this.goTo(i);
        this.resetAuto();
      });
    });
  }

  private startAuto(): void {
    this.autoInterval = setInterval(() => {
      const max = Math.max(0, this.slides.length - this.slidesPerView);
      this.goTo(this.current >= max ? 0 : this.current + 1);
    }, 5000);
  }

  private resetAuto(): void {
    if (this.autoInterval) clearInterval(this.autoInterval);
    this.startAuto();
  }
}

// ============================================================
// components/ContactForm.ts — Form validation & submission
// ============================================================
import { validateForm, validateField } from "../validator";
import type { ContactForm } from "../types";

export class ContactFormHandler {
  private form: HTMLFormElement | null;

  constructor() {
    this.form = qs<HTMLFormElement>("#contact-form");
    if (!this.form) return;
    this.bindRealTimeValidation();
    this.bindSubmit();
  }

  private getFieldValue(name: keyof ContactForm): string {
    return (
      this.form?.querySelector<HTMLInputElement | HTMLTextAreaElement>(
        `[name="${name}"]`,
      )?.value ?? ""
    );
  }

  private showError(field: keyof ContactForm, msg: string): void {
    const el = this.form?.querySelector<HTMLElement>(
      `.contact__error[data-field="${field}"]`,
    );
    const input = this.form?.querySelector<HTMLElement>(`[name="${field}"]`);
    if (el) el.textContent = msg;
    input?.classList.add("has-error");
  }

  private clearError(field: keyof ContactForm): void {
    const el = this.form?.querySelector<HTMLElement>(
      `.contact__error[data-field="${field}"]`,
    );
    const input = this.form?.querySelector<HTMLElement>(`[name="${field}"]`);
    if (el) el.textContent = "";
    input?.classList.remove("has-error");
  }

  private bindRealTimeValidation(): void {
    const fields: (keyof ContactForm)[] = [
      "name",
      "email",
      "subject",
      "message",
    ];
    fields.forEach((field) => {
      const input = this.form?.querySelector<
        HTMLInputElement | HTMLTextAreaElement
      >(`[name="${field}"]`);
      input?.addEventListener("blur", () => {
        const error = validateField(field, this.getFieldValue(field));
        if (error) this.showError(field, error);
        else this.clearError(field);
      });
      input?.addEventListener("input", () => this.clearError(field));
    });
  }

  private async bindSubmit(): Promise<void> {
    this.form?.addEventListener("submit", async (e: Event) => {
      e.preventDefault();

      const data: ContactForm = {
        name: this.getFieldValue("name"),
        email: this.getFieldValue("email"),
        subject: this.getFieldValue("subject"),
        message: this.getFieldValue("message"),
      };

      const { isValid, errors } = validateForm(data);

      if (!isValid) {
        (Object.keys(errors) as (keyof ContactForm)[]).forEach((field) => {
          if (errors[field]) this.showError(field, errors[field]!);
        });
        return;
      }

      const submitBtn =
        this.form?.querySelector<HTMLElement>(".contact__submit");
      const successMsg =
        this.form?.querySelector<HTMLElement>(".contact__success");

      // Loading state
      submitBtn?.classList.add("loading");

      // Simulate API call (replace with actual endpoint)
      await new Promise((resolve) => setTimeout(resolve, 1500));

      submitBtn?.classList.remove("loading");
      if (successMsg) successMsg.classList.add("show");
      this.form?.reset();

      setTimeout(() => successMsg?.classList.remove("show"), 6000);
    });
  }
}

// ============================================================
// components/StatCounter.ts — Animated stat numbers in hero
// ============================================================
import { animateNumber } from "../utils/helpers";

export class StatCounter {
  constructor() {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            const target = parseInt(el.dataset.target ?? "0", 10);
            const suffix = el.dataset.suffix ?? "";
            animateNumber(el, target, 1500, suffix);
            observer.unobserve(el);
          }
        });
      },
      { threshold: 0.5 },
    );

    qsa<HTMLElement>("[data-counter]").forEach((el) => observer.observe(el));
  }
}

// ============================================================
// components/ThemeManager.ts — Dark/light mode persistence
// ============================================================
export class ThemeManager {
  constructor() {
    this.applyStoredTheme();
  }

  private applyStoredTheme(): void {
    const stored = localStorage.getItem("theme");
    const prefersDark = window.matchMedia(
      "(prefers-color-scheme: dark)",
    ).matches;
    const theme = stored ?? (prefersDark ? "dark" : "light");
    document.documentElement.setAttribute("data-theme", theme);
  }
}
