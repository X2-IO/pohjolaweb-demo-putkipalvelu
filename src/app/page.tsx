import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Testimonials from "@/components/sections/Testimonials";
import ContactCTA from "@/components/sections/ContactCTA";

/*
 * Etusivu. Osiot järjestyksessä:
 * Hero → Palvelut → Miksi me → Arvostelut → Yhteydenotto-CTA.
 * (Navbar ja Footer tulevat layout.tsx:stä.)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
