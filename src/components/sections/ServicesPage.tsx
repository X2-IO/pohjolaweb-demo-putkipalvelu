"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import Button from "@/components/ui/Button";
import ContactCTA from "@/components/sections/ContactCTA";
import { services } from "@/data/services";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Palvelut-sivun sisältö (client): 6 palvelua pidemmillä
 * kuvauksilla + CTA. Tekstit FI/EN sanakirjasta ja services.ts:stä.
 */
export default function ServicesPage() {
  const { lang, t } = useLang();

  return (
    <>
      <Section className="bg-bg">
        <SectionHeading
          eyebrow={t.servicesPage.eyebrow}
          title={t.servicesPage.title}
          subtitle={t.servicesPage.subtitle}
        />

        <div className="mt-12 space-y-6">
          {services.map((service, i) => (
            <FadeIn key={service.slug} delay={(i % 2) * 0.08}>
              <article className="flex flex-col gap-6 rounded-2xl border border-border bg-surface p-6 sm:flex-row sm:p-8">
                {/* Ikoni / kuvan paikkamerkki */}
                <div className="flex h-16 w-16 flex-shrink-0 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                  <service.icon size={32} aria-hidden />
                </div>
                <div>
                  <h2 className="text-2xl font-semibold">
                    {service.title[lang]}
                  </h2>
                  <p className="mt-3 leading-relaxed text-muted">
                    {service.long[lang]}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* CTA sivun lopussa */}
        <FadeIn className="mt-14 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            {t.servicesPage.ctaTitle}
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            {t.servicesPage.ctaText}
          </p>
          <div className="mt-6 flex justify-center">
            <Button href="/yhteystiedot">{t.servicesPage.ctaButton}</Button>
          </div>
        </FadeIn>
      </Section>

      <ContactCTA />
    </>
  );
}
