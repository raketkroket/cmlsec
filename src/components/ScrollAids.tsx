import { useEffect, useState } from 'react';
import { ArrowRight, ArrowUp, Phone } from 'lucide-react';
import { PHONE_HREF, prefersReducedMotion, useWindowScroll } from '@/lib/scroll';

interface ScrollAidsProps {
  onQuote: () => void;
}

/**
 * Mobile: a thumb-reach action bar (call / quote) once the hero is passed.
 * Desktop: a back-to-top button with a progress ring.
 * Both step aside while the quote form or the footer is on screen.
 */
export function ScrollAids({ onQuote }: ScrollAidsProps) {
  const { y, progress } = useWindowScroll();
  const [blocked, setBlocked] = useState(false);

  useEffect(() => {
    const targets = ['offerte', 'site-footer']
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => !!el);
    if (!targets.length || typeof IntersectionObserver === 'undefined') return;
    const seen = new Set<Element>();
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => (e.isIntersecting ? seen.add(e.target) : seen.delete(e.target)));
        setBlocked(seen.size > 0);
      },
      { rootMargin: '0px 0px -15% 0px' }
    );
    targets.forEach((t) => obs.observe(t));
    return () => obs.disconnect();
  }, []);

  const pastHero = typeof window !== 'undefined' && y > window.innerHeight * 0.7;
  const showBar = pastHero && !blocked;
  const showTop = y > 900;

  const r = 21;
  const circ = 2 * Math.PI * r;

  return (
    <>
      {/* mobile action bar */}
      <div
        className={`fixed inset-x-3 bottom-[max(0.75rem,env(safe-area-inset-bottom))] z-40 transition-all duration-500 ease-premium md:hidden ${
          showBar ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-[140%] opacity-0'
        }`}
        aria-hidden={!showBar}
      >
        <div className="flex gap-2 rounded-2xl border border-white/10 bg-ink-900/85 p-2 shadow-[0_20px_50px_-15px_rgba(0,0,0,0.9)] backdrop-blur-xl">
          <a
            href={PHONE_HREF}
            tabIndex={showBar ? 0 : -1}
            className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 py-3 text-sm font-semibold text-white"
          >
            <Phone className="h-4 w-4 text-accent-300" />
            Bel 24/7
          </a>
          <button
            onClick={onQuote}
            tabIndex={showBar ? 0 : -1}
            className="flex flex-[1.4] items-center justify-center gap-2 rounded-xl bg-white py-3 text-sm font-semibold text-ink-950"
          >
            Offerte aanvragen
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>

      {/* desktop back to top */}
      <button
        onClick={() => window.scrollTo({ top: 0, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })}
        aria-label="Terug naar boven"
        tabIndex={showTop ? 0 : -1}
        className={`group fixed bottom-6 right-6 z-40 hidden h-12 w-12 place-items-center rounded-full border border-white/10 bg-ink-900/80 text-white shadow-[0_12px_40px_-12px_rgba(0,0,0,0.9)] backdrop-blur-xl transition-all duration-500 ease-premium hover:bg-ink-800 md:grid ${
          showTop ? 'translate-y-0 opacity-100' : 'pointer-events-none translate-y-4 opacity-0'
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r={r} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="1.5" />
          <circle
            cx="24"
            cy="24"
            r={r}
            fill="none"
            stroke="#7BA0FF"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeDasharray={circ}
            strokeDashoffset={circ * (1 - progress)}
          />
        </svg>
        <ArrowUp className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
      </button>
    </>
  );
}
