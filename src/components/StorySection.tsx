import { useEffect, useRef, useState } from 'react';
import { useReveal } from '@/lib/motion';
import { prefersReducedMotion } from '@/lib/scroll';
import { SectionLabel } from './SectionLabel';

const steps = [
  { k: '24/7', t: 'Altijd beschikbaar', d: 'Wij zijn er wanneer u ons nodig heeft. Dag en nacht, zeven dagen per week.' },
  { k: '01', t: 'Professioneel getrainde beveiligers', d: 'Onze mensen zijn getraind voor hun taak en weten wat er speelt op de locatie.' },
  { k: '02', t: 'Snel reageren op onverwachte situaties', d: 'Bij incidenten handelen wij snel en adequaat, met de juiste afstemming.' },
  { k: '03', t: 'Maatwerk voor iedere locatie', d: 'Geen standaardpakket. Wij stemmen de inzet af op uw object, evenement of organisatie.' },
];

// scroll distance each step stays pinned, in viewport heights
const STEP_VH = 45;

/**
 * Progress (0..1) through the pinned stretch only: 0 the moment the sticky panel locks
 * to the top, 1 the moment it releases. The old version counted from when the section
 * first peeked in, so steps changed before the panel was even pinned.
 */
function usePinnedProgress() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    let raf = 0;
    const update = () => {
      raf = 0;
      const rect = el.getBoundingClientRect();
      const span = rect.height - window.innerHeight;
      const p = span > 0 ? Math.min(1, Math.max(0, -rect.top / span)) : 0;
      setProgress(p);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return { ref, progress };
}

export function StorySection() {
  const { ref, progress } = usePinnedProgress();
  const { ref: outroRef, visible } = useReveal<HTMLDivElement>();
  const activeStep = Math.min(steps.length - 1, Math.floor(progress * steps.length));

  // clicking a step scrolls to the middle of its stretch
  const goToStep = (i: number) => {
    const el = ref.current;
    if (!el) return;
    const top = el.getBoundingClientRect().top + window.scrollY;
    const span = el.offsetHeight - window.innerHeight;
    window.scrollTo({
      top: top + (span * (i + 0.5)) / steps.length,
      behavior: prefersReducedMotion() ? 'auto' : 'smooth',
    });
  };

  return (
    <section className="relative bg-ink-950" aria-label="24/7 paraat">
      <div ref={ref} className="relative" style={{ height: `calc(100svh + ${steps.length * STEP_VH}svh)` }}>
        <div className="sticky top-0 h-[100svh] overflow-hidden">
          <div className="absolute inset-0">
            <img
              src="https://images.pexels.com/photos/17507234/pexels-photo-17507234.jpeg?auto=compress&cs=tinysrgb&w=2000"
              alt=""
              className="h-full w-full object-cover opacity-40"
              loading="lazy"
              decoding="async"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-ink-950 via-ink-950/60 to-ink-950" />
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_50%,rgba(45,91,240,0.12),transparent_55%)]" />
          </div>

          <div className="relative z-10 mx-auto flex h-full max-w-7xl items-center px-5 pb-6 pt-24 sm:px-8 sm:pb-0">
            <div className="grid w-full grid-cols-1 gap-6 sm:gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <SectionLabel>24/7 Paraat</SectionLabel>
                <div className="relative mt-4 h-[clamp(6rem,24svh,15rem)] sm:mt-8" aria-live="polite">
                  {steps.map((s, i) => (
                    <div
                      key={s.k}
                      aria-hidden={i !== activeStep}
                      className={`absolute inset-0 flex items-center transition-all duration-700 ease-premium ${
                        i === activeStep
                          ? 'translate-y-0 opacity-100'
                          : i < activeStep
                            ? '-translate-y-6 opacity-0'
                            : 'translate-y-6 opacity-0'
                      }`}
                    >
                      <span className="font-display text-[clamp(5rem,22vw,12rem)] font-bold leading-none tracking-tightest text-white/95">
                        {s.k}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5">
                <ol className="relative space-y-1">
                  {/* progress rail */}
                  <span aria-hidden="true" className="absolute bottom-0 left-0 top-0 w-0.5 bg-white/10" />
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 w-0.5 origin-top bg-accent-400 transition-[height] duration-150"
                    style={{ height: `${progress * 100}%` }}
                  />
                  {steps.map((s, i) => {
                    const isActive = i === activeStep;
                    return (
                      <li key={s.k}>
                        <button
                          type="button"
                          onClick={() => goToStep(i)}
                          aria-current={isActive ? 'step' : undefined}
                          className={`block w-full py-3 pl-5 text-left transition-colors duration-500 ease-premium sm:py-4 ${
                            isActive ? 'bg-white/[0.03]' : 'hover:bg-white/[0.02]'
                          }`}
                        >
                          <span
                            className={`block text-sm font-medium leading-snug transition-colors duration-300 ${
                              isActive ? 'text-white' : 'text-steel-400'
                            }`}
                          >
                            {s.t}
                          </span>
                          <span
                            className={`grid transition-all duration-500 ease-premium ${
                              isActive ? 'mt-1 grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                            }`}
                          >
                            <span className="overflow-hidden text-sm leading-relaxed text-steel-200/70">{s.d}</span>
                          </span>
                        </button>
                      </li>
                    );
                  })}
                </ol>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        ref={outroRef}
        className={`mx-auto max-w-7xl px-5 py-24 transition-all duration-700 ease-premium sm:px-8 sm:py-32 ${
          visible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'
        }`}
      >
        <p className="max-w-3xl font-display text-3xl font-medium leading-[1.1] tracking-tight text-white sm:text-4xl md:text-5xl">
          24/7.
          <br />
          <span className="text-steel-400">Nooit een moment zonder toezicht.</span>
        </p>
      </div>
    </section>
  );
}
