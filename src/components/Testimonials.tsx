import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';
import { testimonials } from '@/lib/content';
import { useReveal } from '@/lib/motion';
import { prefersReducedMotion } from '@/lib/scroll';
import { SectionLabel } from './SectionLabel';

export function Testimonials() {
  const { ref, visible } = useReveal<HTMLDivElement>();
  const [active, setActive] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);

  // keep the dots in step with swipes and trackpad scrolling
  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    let raf = 0;
    // position along the track maps to a card: start = first, end = last
    const read = () => {
      raf = 0;
      const max = track.scrollWidth - track.clientWidth;
      const n = track.children.length;
      setActive(max > 0 ? Math.round((track.scrollLeft / max) * (n - 1)) : 0);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(read);
    };
    read();
    track.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      track.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  // scroll the track only, never the page (scrollIntoView used to jump the page vertically)
  const scrollTo = (i: number) => {
    const track = trackRef.current;
    const card = track?.children[i] as HTMLElement | undefined;
    if (!track || !card) return;
    track.scrollTo({
      left: card.offsetLeft - (track.clientWidth - card.offsetWidth) / 2,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  const last = testimonials.length - 1;

  return (
    <section className="relative py-20 sm:py-28" aria-label="Ervaringen van opdrachtgevers">
      <div className="mx-auto max-w-7xl px-5 sm:px-8" ref={ref}>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <SectionLabel>Ervaring</SectionLabel>
            <h2 className="mt-8 max-w-2xl font-display text-4xl font-semibold leading-[1.02] tracking-tightest text-white sm:text-5xl md:text-6xl">
              Wat opdrachtgevers
              <br />
              zeggen over CML.
            </h2>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => scrollTo(i)}
                  aria-label={`Referentie ${i + 1}`}
                  aria-current={i === active ? 'true' : undefined}
                  className="grid h-6 place-items-center"
                >
                  <span
                    className={`block h-2 rounded-full transition-all duration-300 ${
                      i === active ? 'w-8 bg-accent-400' : 'w-2 bg-white/15 hover:bg-white/30'
                    }`}
                  />
                </button>
              ))}
            </div>
            <div className="hidden gap-2 sm:flex">
              <button
                onClick={() => scrollTo(Math.max(0, active - 1))}
                disabled={active === 0}
                aria-label="Vorige referentie"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 disabled:opacity-30"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                onClick={() => scrollTo(Math.min(last, active + 1))}
                disabled={active === last}
                aria-label="Volgende referentie"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 disabled:opacity-30"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>

        <div className={`mt-12 transition-all duration-700 ease-premium ${visible ? 'opacity-100' : 'opacity-0'}`}>
          <div
            ref={trackRef}
            className="relative -mx-5 flex snap-x snap-mandatory gap-4 overflow-x-auto overscroll-x-contain scroll-px-5 px-5 pb-4 [-ms-overflow-style:none] [scrollbar-width:none] sm:-mx-8 sm:gap-5 sm:scroll-px-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
          >
            {testimonials.map((t, i) => (
              <article
                key={i}
                className={`flex w-[85%] flex-shrink-0 snap-center flex-col justify-between rounded-2xl border bg-ink-900/60 p-7 transition-colors duration-500 sm:w-[28rem] sm:p-10 ${
                  i === active ? 'border-white/15' : 'border-white/8'
                }`}
              >
                <Quote className="h-8 w-8 text-accent-400/60" />
                <p className="mt-6 font-display text-xl font-medium leading-snug text-white sm:text-2xl">
                  "{t.quote}"
                </p>
                <div className="mt-8 border-t border-white/8 pt-5">
                  <p className="text-sm font-semibold text-white">{t.name}</p>
                  <p className="text-sm text-steel-400">{t.role}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
