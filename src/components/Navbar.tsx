import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { Logo } from './Logo';
import {
  EMAIL,
  PHONE_DISPLAY,
  PHONE_HREF,
  scrollToId,
  useActiveSection,
  useWindowScroll,
} from '@/lib/scroll';

interface NavbarProps {
  onQuote: () => void;
}

const links = [
  { label: 'Home', id: 'home' },
  { label: 'Diensten', id: 'diensten' },
  { label: 'Over CML', id: 'over' },
  { label: 'Contact', id: 'contact' },
];

// the quote form sits between "over" and "contact"; "Over CML" stays lit until contact starts
const spyIds = links.map((l) => l.id);

export function Navbar({ onQuote }: NavbarProps) {
  const { y, direction, progress } = useWindowScroll();
  const active = useActiveSection(spyIds);
  const [open, setOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const pendingScroll = useRef<(() => void) | null>(null);

  const atTop = y < 24;
  const hidden = !open && direction === 'down' && y > 640;

  // lock page scroll while the menu is open (scrollbar-gutter keeps the layout from shifting)
  useEffect(() => {
    const root = document.documentElement;
    root.style.overflow = open ? 'hidden' : '';
    if (!open && pendingScroll.current) {
      pendingScroll.current();
      pendingScroll.current = null;
    }
    return () => {
      root.style.overflow = '';
    };
  }, [open]);

  const go = (id: string) => (e: React.MouseEvent) => {
    e.preventDefault();
    if (open) {
      // scroll once the menu has released the scroll lock, or the smooth scroll stalls
      pendingScroll.current = () => scrollToId(id);
      setOpen(false);
    } else {
      scrollToId(id);
    }
  };

  const closeMenu = useRef(() => {
    setOpen(false);
    menuButtonRef.current?.focus({ preventScroll: true });
  }).current;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-transform duration-500 ease-premium ${
          hidden ? '-translate-y-[130%]' : 'translate-y-0'
        }`}
      >
        <div className="mx-auto max-w-7xl px-3 pt-3 sm:px-6 sm:pt-4">
          <nav
            aria-label="Hoofdnavigatie"
            className={`relative flex h-16 items-center justify-between gap-3 rounded-2xl border pl-2 pr-2 transition-[background-color,border-color,box-shadow] duration-500 ease-premium sm:pl-3 ${
              atTop && !open
                ? 'border-transparent bg-transparent'
                : 'border-white/10 bg-ink-900/75 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.9)] backdrop-blur-xl'
            }`}
          >
            <a
              href="#home"
              onClick={go('home')}
              aria-label="CML Security B.V. — naar boven"
              className="flex shrink-0 items-center gap-2.5 rounded-xl pr-2"
            >
              <span className="grid h-12 w-12 place-items-center overflow-hidden">
                <Logo className="h-12 w-12 scale-[1.3]" />
              </span>
              <span className="hidden leading-none min-[340px]:block">
                <span className="block text-[15px] font-semibold tracking-tight text-white">CML Security</span>
                <span className="mt-1 block text-[10px] font-medium uppercase tracking-label text-steel-400">
                  24/7 paraat
                </span>
              </span>
            </a>

            <DesktopLinks active={active} onNavigate={go} />

            <div className="flex items-center gap-2">
              <a
                href={PHONE_HREF}
                className="hidden items-center gap-2 rounded-full px-3 py-2 text-sm font-medium text-steel-200 transition-colors hover:text-white xl:inline-flex"
              >
                <Phone className="h-4 w-4 text-accent-300" />
                {PHONE_DISPLAY}
              </a>
              <a
                href={PHONE_HREF}
                aria-label={`Bel CML Security: ${PHONE_DISPLAY}`}
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
              >
                <Phone className="h-[18px] w-[18px]" />
              </a>
              <button
                onClick={onQuote}
                className="group hidden items-center gap-2 rounded-full bg-white py-2.5 pl-5 pr-2.5 text-sm font-semibold text-ink-950 transition-colors duration-300 hover:bg-steel-100 sm:inline-flex"
              >
                Offerte aanvragen
                <span className="grid h-6 w-6 place-items-center rounded-full bg-ink-950 text-white transition-transform duration-300 group-hover:translate-x-0.5">
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={2.5} />
                </span>
              </button>
              <button
                ref={menuButtonRef}
                onClick={() => setOpen((o) => !o)}
                aria-label={open ? 'Menu sluiten' : 'Menu openen'}
                aria-expanded={open}
                aria-controls="mobiel-menu"
                className="grid h-11 w-11 place-items-center rounded-full border border-white/10 bg-white/5 text-white transition-colors hover:bg-white/10 md:hidden"
              >
                <span className="relative block h-3 w-[18px]" aria-hidden="true">
                  <span
                    className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ease-premium ${
                      open ? 'top-1/2 -translate-y-1/2 rotate-45' : 'top-0'
                    }`}
                  />
                  <span
                    className={`absolute left-0 h-[1.5px] w-full rounded bg-current transition-all duration-300 ease-premium ${
                      open ? 'top-1/2 -translate-y-1/2 -rotate-45' : 'top-full -translate-y-full'
                    }`}
                  />
                </span>
              </button>
            </div>

            {/* reading progress */}
            <span
              aria-hidden="true"
              className={`pointer-events-none absolute inset-x-5 -bottom-px h-px origin-left bg-gradient-to-r from-accent-500 to-accent-300 transition-opacity duration-500 ${
                atTop || open ? 'opacity-0' : 'opacity-100'
              }`}
              style={{ transform: `scaleX(${progress})` }}
            />
          </nav>
        </div>
      </header>

      <MobileMenu
        open={open}
        active={active}
        onClose={closeMenu}
        onNavigate={go}
        onQuote={() => {
          pendingScroll.current = onQuote;
          setOpen(false);
        }}
      />
    </>
  );
}

function DesktopLinks({
  active,
  onNavigate,
}: {
  active: string;
  onNavigate: (id: string) => (e: React.MouseEvent) => void;
}) {
  const listRef = useRef<HTMLDivElement | null>(null);
  const [pill, setPill] = useState({ left: 0, width: 0, ready: false });

  // slide the highlight behind the active link
  useLayoutEffect(() => {
    const list = listRef.current;
    if (!list) return;
    const measure = () => {
      const el = list.querySelector<HTMLAnchorElement>(`[data-id="${active}"]`);
      if (el && el.offsetWidth) setPill({ left: el.offsetLeft, width: el.offsetWidth, ready: true });
    };
    measure();
    window.addEventListener('resize', measure);
    document.fonts?.ready.then(measure).catch(() => {});
    return () => window.removeEventListener('resize', measure);
  }, [active]);

  return (
    <div
      ref={listRef}
      className="relative hidden items-center rounded-full border border-white/[0.06] bg-white/[0.03] p-1 md:flex"
    >
      <span
        aria-hidden="true"
        className={`absolute inset-y-1 rounded-full bg-white/[0.09] transition-all duration-500 ease-premium ${
          pill.ready ? 'opacity-100' : 'opacity-0'
        }`}
        style={{ left: pill.left, width: pill.width }}
      />
      {links.map((l) => (
        <a
          key={l.id}
          data-id={l.id}
          href={`#${l.id}`}
          onClick={onNavigate(l.id)}
          aria-current={active === l.id ? 'true' : undefined}
          className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300 lg:px-5 ${
            active === l.id ? 'text-white' : 'text-steel-300 hover:text-white'
          }`}
        >
          {l.label}
        </a>
      ))}
    </div>
  );
}

function MobileMenu({
  open,
  active,
  onClose,
  onNavigate,
  onQuote,
}: {
  open: boolean;
  active: string;
  onClose: () => void;
  onNavigate: (id: string) => (e: React.MouseEvent) => void;
  onQuote: () => void;
}) {
  const panelRef = useRef<HTMLDivElement | null>(null);

  // keep the closed menu out of the tab order and the accessibility tree
  useEffect(() => {
    const el = panelRef.current;
    if (!el) return;
    if (open) el.removeAttribute('inert');
    else el.setAttribute('inert', '');
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  // close if the viewport grows into the desktop layout
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 768px)');
    const onChange = () => {
      if (mq.matches && open) onClose();
    };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, [open, onClose]);

  return (
    <div
      id="mobiel-menu"
      ref={panelRef}
      aria-label="Menu"
      className={`fixed inset-0 z-[45] md:hidden ${open ? 'pointer-events-auto' : 'pointer-events-none'}`}
    >
      <div
        className={`absolute inset-0 bg-ink-950/95 backdrop-blur-xl transition-opacity duration-500 ease-premium ${
          open ? 'opacity-100' : 'opacity-0'
        }`}
        onClick={onClose}
      />

      <div className="relative flex h-full flex-col overflow-y-auto overscroll-contain px-5 pb-[max(1.5rem,env(safe-area-inset-bottom))] pt-28">
        <nav aria-label="Mobiele navigatie" className="flex flex-col">
          {links.map((l, i) => {
            const isActive = active === l.id;
            return (
              <a
                key={l.id}
                href={`#${l.id}`}
                onClick={onNavigate(l.id)}
                aria-current={isActive ? 'true' : undefined}
                className="group flex items-center gap-4 border-b border-white/[0.07] py-5"
                style={{
                  transition: 'opacity 500ms cubic-bezier(0.16,1,0.3,1), transform 500ms cubic-bezier(0.16,1,0.3,1)',
                  transitionDelay: open ? `${80 + i * 50}ms` : '0ms',
                  opacity: open ? 1 : 0,
                  transform: open ? 'translateY(0)' : 'translateY(14px)',
                }}
              >
                <span
                  className={`w-6 text-xs font-medium tabular-nums ${isActive ? 'text-accent-300' : 'text-steel-500'}`}
                >
                  0{i + 1}
                </span>
                <span
                  className={`text-[2rem] font-semibold leading-none tracking-tight transition-colors ${
                    isActive ? 'text-white' : 'text-steel-300 group-hover:text-white'
                  }`}
                >
                  {l.label}
                </span>
                <ArrowUpRight
                  className={`ml-auto h-5 w-5 transition-colors ${isActive ? 'text-accent-300' : 'text-steel-500'}`}
                />
              </a>
            );
          })}
        </nav>

        <div
          className="mt-auto space-y-3 pt-10"
          style={{
            transition: 'opacity 500ms cubic-bezier(0.16,1,0.3,1)',
            transitionDelay: open ? '320ms' : '0ms',
            opacity: open ? 1 : 0,
          }}
        >
          <div className="grid grid-cols-1 gap-2.5">
            <a
              href={PHONE_HREF}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <Phone className="h-5 w-5 shrink-0 text-accent-300" />
              <span className="min-w-0">
                <span className="block text-[10px] font-medium uppercase tracking-label text-steel-400">Telefoon</span>
                <span className="mt-1 block truncate text-sm font-medium text-white">{PHONE_DISPLAY}</span>
              </span>
            </a>
            <a
              href={`mailto:${EMAIL}`}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3.5"
            >
              <Mail className="h-5 w-5 shrink-0 text-accent-300" />
              <span className="min-w-0">
                <span className="block text-[10px] font-medium uppercase tracking-label text-steel-400">Mail</span>
                <span className="mt-1 block truncate text-sm font-medium text-white">{EMAIL}</span>
              </span>
            </a>
          </div>
          <button
            onClick={onQuote}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-white px-6 py-4 text-base font-semibold text-ink-950"
          >
            Offerte aanvragen
            <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
          </button>
        </div>
      </div>
    </div>
  );
}
