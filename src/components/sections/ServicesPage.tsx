"use client";

import Image from "next/image";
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
        {/* Otsikko + kuva rinnakkain */}
        <div className="grid items-center gap-10 lg:grid-cols-2">
          <SectionHeading
            eyebrow={t.servicesPage.eyebrow}
            title={t.servicesPage.title}
            subtitle={t.servicesPage.subtitle}
            align="left"
          />
          <FadeIn delay={0.1}>
            {/* real photo — swap if needed */}
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface">
              <Image
                src="https://images.unsplash.com/photo-1694827893591-af9b80361599?q=80&w=1200&auto=format"
                alt="Kaksi kuparista käyttövesiputkea seinärakenteen sisällä"
                fill
                sizes="(max-width: 1024px) 90vw, 520px"
                className="object-cover"
              />
            </div>
          </FadeIn>
        </div>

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
