import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { CapabilitiesStrip } from '@/components/CapabilitiesStrip';
import { Introduction } from '@/components/Introduction';
import { ServiceShowcase } from '@/components/ServiceShowcase';
import { StorySection } from '@/components/StorySection';
import { StatsSection } from '@/components/StatsSection';
import { About } from '@/components/About';
import { Testimonials } from '@/components/Testimonials';
import { QuoteForm } from '@/components/QuoteForm';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { ScrollAids } from '@/components/ScrollAids';
import { TermsAndConditions } from '@/components/TermsAndConditions';
import { services, type QuoteType, type ServiceSlug } from '@/lib/content';
import { requestQuote } from '@/lib/scroll';

// which quote type a service most likely belongs to; the visitor can still change it
const serviceQuoteType: Partial<Record<ServiceSlug, QuoteType>> = {
  objectbeveiliging: 'Object',
  evenementenbeveiliging: 'Evenement',
  'mobiele-surveillance': 'Object',
};

function App() {
  if (window.location.pathname.replace(/\/$/, '') === '/algemene-voorwaarden') {
    return <TermsAndConditions />;
  }

  const scrollToQuote = () => requestQuote();

  const handleServiceSelect = (slug: ServiceSlug) => {
    const service = services.find((s) => s.slug === slug);
    requestQuote({ type: serviceQuoteType[slug], service: service?.title });
  };

  return (
    <div className="grain relative min-h-screen bg-ink-950">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-white focus:px-5 focus:py-3 focus:text-sm focus:font-semibold focus:text-ink-950"
      >
        Naar de inhoud
      </a>

      <Navbar onQuote={scrollToQuote} />

      <main id="main">
        <Hero onQuote={scrollToQuote} />
        <CapabilitiesStrip />
        <Introduction />
        <ServiceShowcase onSelect={handleServiceSelect} onQuote={scrollToQuote} />
        <StorySection />
        <StatsSection />
        <About onQuote={scrollToQuote} />
        <Testimonials />
        <QuoteForm />
        <Contact />
      </main>

      <Footer onQuote={scrollToQuote} />
      <ScrollAids onQuote={scrollToQuote} />
    </div>
  );
}

export default App;
