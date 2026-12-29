import { createEffect, createSignal, onSettled } from 'solid-js';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Counts up while `ref` is on screen, then stops at `maxTicks` so nothing runs forever.
 * With reduced motion it never ticks. `enabled` can pause it, e.g. for a hidden tab.
 */
export function createTicker(intervalMs: number, maxTicks: number, enabled: () => boolean = () => true) {
  const [tick, setTick] = createSignal(0);
  let element: HTMLElement | undefined;

  onSettled(() => {
    if (!element || prefersReducedMotion()) return;
    let timer: ReturnType<typeof setInterval> | undefined;
    let count = 0;

    const stop = () => {
      clearInterval(timer);
      timer = undefined;
    };
    const observer = new IntersectionObserver(([entry]) => {
      stop();
      if (!entry.isIntersecting || count >= maxTicks) return;
      timer = setInterval(() => {
        if (document.hidden || !enabled()) return;
        count += 1;
        setTick(count);
        if (count >= maxTicks) stop();
      }, intervalMs);
    }, { threshold: 0.25 });

    observer.observe(element);
    return () => {
      stop();
      observer.disconnect();
    };
  });

  return { tick, ref: (el: HTMLElement) => { element = el; } };
}

/**
 * Position of a highlight that slides between tabs. Put `ref` on the positioned tab container and
 * `data-tab` on each tab.
 */
export function createTabIndicator(active: () => string) {
  const [style, setStyle] = createSignal<{ width: string; transform: string }>();
  let container: HTMLElement | undefined;
  let current = '';

  const place = () => {
    const tab = container?.querySelector<HTMLElement>(`[data-tab="${current}"]`);
    if (tab) setStyle({ width: `${tab.offsetWidth}px`, transform: `translateX(${tab.offsetLeft}px)` });
  };

  createEffect(active, (value) => {
    current = value;
    place();
  });

  // Tab widths change when the web font loads and at breakpoints.
  onSettled(() => {
    if (!container) return;
    const observer = new ResizeObserver(place);
    observer.observe(container);
    return () => observer.disconnect();
  });

  return { style, ref: (el: HTMLElement) => { container = el; } };
}

/** Reveals every `[data-reveal]` element the first time it scrolls into view. Styled in index.css. */
export function observeReveals() {
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      // Also reveal anything already scrolled past, e.g. after following an anchor link.
      if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
      (entry.target as HTMLElement).dataset.reveal = 'in';
      observer.unobserve(entry.target);
    }
  }, { rootMargin: '0px 0px -10% 0px' });

  document.querySelectorAll('[data-reveal]').forEach((el) => observer.observe(el));
  return () => observer.disconnect();
}
