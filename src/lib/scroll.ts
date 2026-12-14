import { useEffect, useState } from 'react';
import type { QuoteType } from './content';

export const PHONE_DISPLAY = '+31 6 22364115';
export const PHONE_HREF = 'tel:+31622364115';
export const EMAIL = 'Administratie@cmlsecurity.nl';

export const prefersReducedMotion = () =>
  typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Smoothly scrolls to a section by id; the header offset comes from scroll-padding-top in CSS. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: prefersReducedMotion() ? 'auto' : 'smooth', block: 'start' });
  if (history.replaceState) history.replaceState(null, '', id === 'home' ? '/' : `#${id}`);
}

export interface QuotePrefill {
  type?: QuoteType;
  service?: string;
}

export const QUOTE_PREFILL_EVENT = 'cml:quote-prefill';

/** Scrolls to the quote form and optionally pre-fills it with the chosen service. */
export function requestQuote(prefill?: QuotePrefill) {
  if (prefill) {
    window.dispatchEvent(new CustomEvent<QuotePrefill>(QUOTE_PREFILL_EVENT, { detail: prefill }));
  }
  scrollToId('offerte');
}

export interface WindowScroll {
  y: number;
  direction: 'up' | 'down';
  progress: number;
}

/** One rAF-throttled read of window scroll: position, direction and page progress (0..1). */
export function useWindowScroll(): WindowScroll {
  const [state, setState] = useState<WindowScroll>({ y: 0, direction: 'up', progress: 0 });

  useEffect(() => {
    let raf = 0;
    let lastY = window.scrollY;
    let direction: 'up' | 'down' = 'up';

    const read = () => {
      raf = 0;
      const y = Math.max(0, window.scrollY);
      const delta = y - lastY;
      // small threshold so tiny trackpad jitters don't flip the header
      if (Math.abs(delta) > 6) {
        direction = delta > 0 ? 'down' : 'up';
        lastY = y;
      }
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const progress = max > 0 ? Math.min(1, y / max) : 0;
      setState((s) =>
        s.y === y && s.direction === direction && s.progress === progress ? s : { y, direction, progress }
      );
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };

    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return state;
}

/** Returns the id of the section currently under the upper third of the viewport. */
export function useActiveSection(ids: string[]): string {
  const [active, setActive] = useState(ids[0]);
  const key = ids.join('|');

  useEffect(() => {
    let raf = 0;
    const read = () => {
      raf = 0;
      const line = window.innerHeight * 0.35;
      let current = ids[0];
      for (const id of ids) {
        const el = document.getElementById(id);
        if (el && el.getBoundingClientRect().top <= line) current = id;
      }
      // at the very bottom, the last section wins even if it is short
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
        current = ids[ids.length - 1];
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  return active;
}
