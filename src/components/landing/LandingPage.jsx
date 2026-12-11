import { cn } from "@/lib/utils";
import ComparisonSection from "./ComparisonSection";
import CtaSection from "./CtaSection";
import HeroSection from "./HeroSection";
import HowItWorksSection from "./HowItWorksSection";
import LandingFooter from "./LandingFooter";
import LandingHeader from "./LandingHeader";
import { LandingProvider } from "./LandingProvider";
import ServiceAreaSection from "./ServiceAreaSection";
import TestimonialsSection from "./TestimonialsSection";
import TrustStrip from "./TrustStrip";
import WhyChooseUsSection from "./WhyChooseUsSection";
import { landingFontVariables } from "./fonts";

/**
 * New PolishedPro landing page, served at "/".
 * Renders its own header and footer; the site-wide Header/NewFooter are
 * skipped for this route by <SiteChrome>.
 */
export default function LandingPage() {
  return (
    <div
      data-landing-page
      className={cn(
        landingFontVariables,
        "overflow-x-clip bg-white font-lp-sans text-[16px] leading-normal text-lp-ink antialiased"
      )}
    >
      <a
        href="#main"
        className="fixed -top-22.5 left-4 z-[100] rounded-lg bg-white px-5 py-3 focus:top-4"
      >
        Skip to content
      </a>
      <LandingProvider>
        <LandingHeader />
        <main id="main">
          <HeroSection />
          <TrustStrip />
          <ComparisonSection />
          <TestimonialsSection />
          <HowItWorksSection />
          <WhyChooseUsSection />
          <ServiceAreaSection />
          <CtaSection />
        </main>
        <LandingFooter />
      </LandingProvider>
    </div>
  );
}
