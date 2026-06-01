import type { Metadata } from "next";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import Button from "@/components/ui/Button";
import ContactCTA from "@/components/sections/ContactCTA";
import { services } from "@/data/services";

export const metadata: Metadata = {
  // PLACEHOLDER: SEO-tiedot
  title: "Palvelut — Yrityksen Nimi",
  description:
    "Tutustu palveluihimme. Ammattitaitoista palvelua kattavasti yhdeltä luotettavalta toimijalta.",
};

/*
 * Palvelut-sivu: laajennettu versio 6 palvelusta pidemmillä
 * kuvauksilla ja CTA:lla sivun lopussa.
 */
export default function ServicesPage() {
  return (
    <>
      <Section className="bg-bg">
        <SectionHeading
          eyebrow="Palvelut"
          title="Palvelumme"
          subtitle="Hoidamme työt ammattitaidolla alusta loppuun. Tutustu palveluihimme tarkemmin alta."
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
                  <h2 className="text-2xl font-semibold">{service.title}</h2>
                  <p className="mt-3 leading-relaxed text-muted">
                    {service.long}
                  </p>
                </div>
              </article>
            </FadeIn>
          ))}
        </div>

        {/* CTA sivun lopussa */}
        <FadeIn className="mt-14 text-center">
          <h2 className="text-2xl font-bold sm:text-3xl">
            Etkö löytänyt etsimääsi?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-muted">
            Kerro tarpeesi, niin räätälöimme sopivan ratkaisun. Pyydä maksuton
            tarjous.
          </p>
          <div className="mt-6 flex justify-center">
            <Button href="/yhteystiedot">Pyydä tarjous</Button>
          </div>
        </FadeIn>
      </Section>

      <ContactCTA />
    </>
  );
}
