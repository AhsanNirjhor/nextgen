import {
  BackgroundDecor,
  CtaSection,
  FaqSection,
  HeroSection,
  PricingSection,
  ProcessSection,
  ServicesSection,
  SiteFooter,
  SiteNavbar,
  TickerStrip,
  WorkSection,
} from "../components/sections";

export default function Page() {
  return (
    <>
      <BackgroundDecor />
      <SiteNavbar />
      <main>
        <HeroSection />
        <TickerStrip />
        <ServicesSection />
        <ProcessSection />
        <WorkSection />
        <PricingSection />
        <FaqSection />
        <CtaSection />
      </main>
      <SiteFooter />
    </>
  );
}
