import { ArrowUpRight, Mail, Phone, MapPin, Clock } from 'lucide-react';
import { EMAIL, PHONE_HREF } from '@/lib/scroll';
import { useReveal } from '@/lib/motion';
import { SectionLabel } from './SectionLabel';

export function Contact() {
  const { ref, visible } = useReveal<HTMLDivElement>();

  return (
    <section id="contact" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div ref={ref} className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-5">
            <SectionLabel>Contact</SectionLabel>
            <h2 className="mt-8 font-display text-4xl font-semibold leading-[1.02] tracking-tightest text-white sm:text-5xl md:text-6xl">
              Neem direct
              <br />
              contact op.
            </h2>
            <p
              className={`mt-8 max-w-md text-base leading-relaxed text-steel-300/70 transition-all duration-700 ease-premium ${
                visible ? 'opacity-100' : 'opacity-0'
              }`}
              style={{ transitionDelay: '200ms' }}
            >
              Liever persoonlijk contact? Wij staan klaar om uw vraag te beantwoorden en de juiste
              inzet te bespreken.
            </p>

            <div className="mt-10 space-y-5">
              <ContactRow
                icon={<MapPin className="h-5 w-5" />}
                label="Adres"
                 value="Jan van Krimpenweg 68"
                 href="https://www.google.com/maps/search/?api=1&query=Jan+van+Krimpenweg+68"
                 external
              />
              <ContactRow
                icon={<Phone className="h-5 w-5" />}
                label="Telefoon"
                value="+31 6 22364115"
                href="tel:+31622364115"
              />
              <ContactRow
                icon={<Mail className="h-5 w-5" />}
                label="E-mail"
                value="Administratie@cmlsecurity.nl"
                href="mailto:Administratie@cmlsecurity.nl"
              />
                <ContactRow icon={<Clock className="h-5 w-5" />} label="Bereikbaar" value="24/7" />
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="relative h-full min-h-[320px] overflow-hidden rounded-2xl border border-white/8 bg-ink-850">
              <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_30%_40%,rgba(45,91,240,0.10),transparent_60%)]" />
              <div className="relative z-10 flex h-full flex-col justify-end p-8 sm:p-10">
                <p className="text-xs font-medium uppercase tracking-label text-accent-200/80">
                  CML Security B.V.
                </p>
                <p className="mt-4 font-display text-2xl font-medium leading-snug text-white sm:text-3xl">
                  Veiligheid begint met een gesprek.
                </p>
                <p className="mt-3 max-w-md text-sm leading-relaxed text-steel-300/70">
                  Vertel ons wat u beveiligd wilt hebben. Wij zetten de juiste mensen en middelen
                  in voor uw situatie.
                </p>
                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <a
                    href={PHONE_HREF}
                    className="group inline-flex items-center justify-center gap-2 rounded-full bg-white px-6 py-3.5 text-sm font-semibold text-ink-950 transition-colors duration-300 hover:bg-steel-100"
                  >
                    <Phone className="h-4 w-4" />
                    Bel direct
                  </a>
                  <a
                    href={`mailto:${EMAIL}`}
                    className="group inline-flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition-colors duration-300 hover:bg-white/10"
                  >
                    Mail ons
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function ContactRow({
  icon,
  label,
  value,
  sub,
  href,
  external,
}: {
  icon: React.ReactNode;
  label: string;
  value: string;
  sub?: string;
  href?: string;
  external?: boolean;
}) {
  return (
    <div className="flex items-start gap-4 border-b border-white/8 pb-5">
      <div className="grid h-10 w-10 flex-shrink-0 place-items-center rounded-full border border-white/10 bg-white/5 text-accent-300">
        {icon}
      </div>
      <div>
        <p className="text-xs font-medium uppercase tracking-label text-steel-400">{label}</p>
        {href ? (
          <a
            href={href}
            {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            className="mt-1 block text-base font-medium text-white transition-colors hover:text-accent-300"
          >
            {value}
          </a>
        ) : (
          <p className="mt-1 text-base font-medium text-white">{value}</p>
        )}
        {sub && <p className="text-sm text-steel-400">{sub}</p>}
      </div>
    </div>
  );
}
