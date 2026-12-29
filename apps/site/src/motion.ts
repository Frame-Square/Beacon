import { createSignal, onSettled } from 'solid-js';

export const prefersReducedMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/**
 * Counts up while `ref` is on screen, then stops at `maxTicks` so nothing runs forever.
 * With reduced motion it never ticks.
 */
export function createTicker(intervalMs: number, maxTicks: number) {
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
        if (document.hidden) return;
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
