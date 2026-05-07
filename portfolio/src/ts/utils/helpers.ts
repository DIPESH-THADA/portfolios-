// ============================================================
// utils/helpers.ts — Utility functions
// ============================================================

/**
 * Throttle a function to limit how often it fires.
 */
export function throttle<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let lastCall = 0;
  return (...args: Parameters<T>) => {
    const now = Date.now();
    if (now - lastCall >= delay) {
      lastCall = now;
      fn(...args);
    }
  };
}

/**
 * Debounce a function so it only fires after a quiet period.
 */
export function debounce<T extends (...args: unknown[]) => void>(
  fn: T,
  delay: number,
): (...args: Parameters<T>) => void {
  let timer: ReturnType<typeof setTimeout>;
  return (...args: Parameters<T>) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), delay);
  };
}

/**
 * Query a single DOM element with type safety.
 */
export function qs<T extends HTMLElement = HTMLElement>(
  selector: string,
  scope: Document | Element = document,
): T | null {
  return scope.querySelector<T>(selector);
}

/**
 * Query all DOM elements as an array.
 */
export function qsa<T extends HTMLElement = HTMLElement>(
  selector: string,
  scope: Document | Element = document,
): T[] {
  return Array.from(scope.querySelectorAll<T>(selector));
}

/**
 * Add event listener with automatic cleanup return.
 */
export function on<K extends keyof HTMLElementEventMap>(
  el: HTMLElement | Window | Document,
  event: K,
  handler: (e: HTMLElementEventMap[K]) => void,
  options?: boolean | AddEventListenerOptions,
): () => void {
  el.addEventListener(event as string, handler as EventListener, options);
  return () =>
    el.removeEventListener(event as string, handler as EventListener, options);
}

/**
 * Animate a number from 0 to target over duration.
 */
export function animateNumber(
  el: HTMLElement,
  target: number,
  duration: number = 1500,
  suffix: string = "",
): void {
  const start = performance.now();
  const initial = 0;

  const step = (timestamp: number) => {
    const elapsed = timestamp - start;
    const progress = Math.min(elapsed / duration, 1);
    const eased = 1 - Math.pow(1 - progress, 3); // cubic ease-out
    const current = Math.round(initial + (target - initial) * eased);
    el.textContent = current + suffix;

    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
}

/**
 * Format a date string nicely.
 */
export function formatDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

/**
 * Check if element is in viewport.
 */
export function isInViewport(
  el: HTMLElement,
  threshold: number = 0.1,
): boolean {
  const rect = el.getBoundingClientRect();
  const windowHeight = window.innerHeight;
  return rect.top <= windowHeight * (1 - threshold) && rect.bottom >= 0;
}

/**
 * Smooth scroll to element.
 */
export function scrollTo(
  target: string | HTMLElement,
  offset: number = 0,
): void {
  const el =
    typeof target === "string"
      ? document.querySelector<HTMLElement>(target)
      : target;

  if (!el) return;

  const top = el.getBoundingClientRect().top + window.scrollY - offset;
  window.scrollTo({ top, behavior: "smooth" });
}

/**
 * Clamp a number between min and max.
 */
export function clamp(value: number, min: number, max: number): number {
  return Math.min(Math.max(value, min), max);
}

/**
 * Create an element with attributes and children.
 */
export function createElement<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string> = {},
  ...children: (string | Node)[]
): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
  children.forEach((child) => {
    el.append(
      typeof child === "string" ? document.createTextNode(child) : child,
    );
  });
  return el;
}

/**
 * Generate a unique ID.
 */
export function uid(prefix: string = "id"): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 9)}`;
}
