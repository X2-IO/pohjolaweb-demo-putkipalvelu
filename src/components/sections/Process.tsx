"use client";

import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Prosessi-osio: 4 numeroitua vaihetta
 * (yhteydenotto → kartoitus → työ → takuu).
 * Tekstit tulevat sanakirjasta (FI/EN).
 */
export default function Process() {
  const { t } = useLang();

  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow={t.process.eyebrow}
        title={t.process.title}
        subtitle={t.process.subtitle}
      />

      <ol className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {t.process.steps.map((step, i) => (
          <FadeIn key={step.title} delay={i * 0.08}>
            <li className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6">
              <span
                className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-primary text-base font-bold text-white"
                aria-hidden
              >
                {i + 1}
              </span>
              <h3 className="mt-4 text-lg font-semibold">{step.title}</h3>
              <p className="mt-2 leading-relaxed text-muted">
                {step.description}
              </p>
            </li>
          </FadeIn>
        ))}
      </ol>
    </Section>
  );
}
