// ============================================================
// components/Navbar.ts — Navigation bar with mobile menu
// ============================================================
import { qs, qsa, throttle } from "../utils/helpers";
import type { Theme } from "../types";

export class Navbar {
  private nav: HTMLElement;
  private hamburger: HTMLElement | null;
  private mobileMenu: HTMLElement | null;
  private themeBtn: HTMLElement | null;
  private mobileLinks: HTMLAnchorElement[];
  private desktopLinks: HTMLAnchorElement[];
  private isOpen: boolean = false;

  constructor() {
    this.nav = qs(".navbar")!;
    this.hamburger = qs(".navbar__hamburger");
    this.mobileMenu = qs(".navbar__mobile");
    this.themeBtn = qs(".navbar__theme-btn");
    this.mobileLinks = qsa<HTMLAnchorElement>(".navbar__mobile a");
    this.desktopLinks = qsa<HTMLAnchorElement>(".navbar__link");

    this.init();
  }

  private init(): void {
    this.bindScrollBehaviour();
    this.bindHamburger();
    this.bindThemeToggle();
    this.bindSmoothScroll();
    this.bindActiveLinks();

    // Close mobile menu when resizing to desktop
    window.addEventListener("resize", () => {
      if (window.innerWidth >= 768 && this.isOpen) {
        this.closeMobile();
      }
    });

    // Close when clicking outside
    document.addEventListener("click", (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (
        this.isOpen &&
        !this.mobileMenu?.contains(target) &&
        !this.hamburger?.contains(target)
      ) {
        this.closeMobile();
      }
    });
  }

  /** Add .scrolled class to nav when page scrolls */
  private bindScrollBehaviour(): void {
    const handleScroll = throttle(() => {
      if (window.scrollY > 20) {
        this.nav.classList.add("scrolled");
      } else {
        this.nav.classList.remove("scrolled");
      }
    }, 100);

    window.addEventListener("scroll", handleScroll, { passive: true });
  }

  /** Toggle mobile menu */
  private bindHamburger(): void {
    this.hamburger?.addEventListener("click", () => {
      if (this.isOpen) {
        this.closeMobile();
      } else {
        this.openMobile();
      }
    });
  }

  private openMobile(): void {
    this.isOpen = true;
    this.hamburger?.classList.add("is-open");
    this.mobileMenu?.classList.add("is-open");
    this.hamburger?.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
  }

  private closeMobile(): void {
    this.isOpen = false;
    this.hamburger?.classList.remove("is-open");
    this.mobileMenu?.classList.remove("is-open");
    this.hamburger?.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
  }

  /** Theme toggle */
  private bindThemeToggle(): void {
    this.themeBtn?.addEventListener("click", () => {
      const current = document.documentElement.getAttribute(
        "data-theme",
      ) as Theme | null;
      const next: Theme = current === "dark" ? "light" : "dark";
      document.documentElement.setAttribute("data-theme", next);
      localStorage.setItem("theme", next);
      this.themeBtn?.setAttribute(
        "aria-label",
        `Switch to ${current === "dark" ? "dark" : "light"} mode`,
      );
    });
  }

  /** Smooth scroll for all nav links */
  private bindSmoothScroll(): void {
    const handleClick = (e: MouseEvent) => {
      const anchor = e.currentTarget as HTMLAnchorElement;
      const href = anchor.getAttribute("href");
      if (!href?.startsWith("#")) return;
      e.preventDefault();

      const target = document.querySelector<HTMLElement>(href);
      if (!target) return;

      const navHeight = this.nav.offsetHeight;
      const top =
        target.getBoundingClientRect().top + window.scrollY - navHeight;

      window.scrollTo({ top, behavior: "smooth" });
      this.closeMobile();
    };

    [...this.desktopLinks, ...this.mobileLinks].forEach((link) => {
      link.addEventListener("click", handleClick);
    });
  }

  /** Highlight active nav link based on scroll position */
  private bindActiveLinks(): void {
    const sections = qsa<HTMLElement>("section[id]");

    const updateActive = throttle(() => {
      const scrollY = window.scrollY;
      const navHeight = this.nav.offsetHeight;
      let current = "";

      sections.forEach((section) => {
        const top = section.offsetTop - navHeight - 20;
        if (scrollY >= top) current = section.id;
      });

      [...this.desktopLinks, ...this.mobileLinks].forEach((link) => {
        const href = link.getAttribute("href")?.slice(1);
        link.classList.toggle("active", href === current);
      });
    }, 100);

    window.addEventListener("scroll", updateActive, { passive: true });
    updateActive();
  }
}
