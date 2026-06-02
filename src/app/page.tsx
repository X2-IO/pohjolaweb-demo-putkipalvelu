import Hero from "@/components/sections/Hero";
import Services from "@/components/sections/Services";
import WhyUs from "@/components/sections/WhyUs";
import Process from "@/components/sections/Process";
import Trust from "@/components/sections/Trust";
import Testimonials from "@/components/sections/Testimonials";
import ContactCTA from "@/components/sections/ContactCTA";

/*
 * Etusivu. Osiot järjestyksessä:
 * Hero → Palvelut → Miksi me → Prosessi → Luottamus →
 * Arvostelut → Yhteydenotto-CTA.
 * (Navbar ja Footer tulevat layout.tsx:stä.)
 */
export default function HomePage() {
  return (
    <>
      <Hero />
      <Services />
      <WhyUs />
      <Process />
      <Trust />
      <Testimonials />
      <ContactCTA />
    </>
  );
}
