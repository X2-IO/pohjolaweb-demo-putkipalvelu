"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import ServiceCard from "@/components/ui/ServiceCard";
import FadeIn from "@/components/motion/FadeIn";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Palvelut-osio etusivulla: 6 palvelukortin ruudukko.
 * Sisältö tulee tiedostosta src/data/services.ts (kaksikielinen).
 */
export default function Services() {
  const { lang, t } = useLang();

  return (
    <Section id="palvelut" className="bg-bg">
      <SectionHeading
        eyebrow={t.services.eyebrow}
        title={t.services.title}
        subtitle={t.services.subtitle}
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {services.map((service, i) => (
          <FadeIn key={service.slug} delay={(i % 3) * 0.08}>
            <ServiceCard
              icon={service.icon}
              title={service.title[lang]}
              description={service.short[lang]}
            />
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
