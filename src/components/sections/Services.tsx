"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import FadeIn from "@/components/motion/FadeIn";
import { services } from "@/data/services";

/*
 * Palvelut-osio etusivulla: 6 palvelukortin ruudukko.
 * Sisältö tulee tiedostosta src/data/services.ts.
 */
export default function Services() {
  return (
    <Section id="palvelut" className="bg-bg">
      <SectionHeading
        eyebrow="Palvelut"
        title="Mitä tarjoamme"
        subtitle="Kattava valikoima palveluita, jotka hoidamme ammattitaidolla alusta loppuun."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <FadeIn key={service.slug} delay={(i % 3) * 0.08}>
            <ServiceCard
              icon={service.icon}
              title={service.title}
              description={service.short}
            />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
