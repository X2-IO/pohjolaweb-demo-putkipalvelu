"use client";

import { BadgeCheck, ClipboardCheck, ShieldCheck, type LucideIcon } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * "Miksi me" -osio: 3 saraketta, jokaisella ikoni ja lyhyt kuvaus.
 * Tekstit tulevat sanakirjasta (FI/EN); ikonit kytketään järjestyksessä.
 */
const icons: LucideIcon[] = [BadgeCheck, ClipboardCheck, ShieldCheck];

export default function WhyUs() {
  const { t } = useLang();

  return (
    <Section id="meista" className="bg-surface">
      <SectionHeading
        eyebrow={t.whyUs.eyebrow}
        title={t.whyUs.title}
        subtitle={t.whyUs.subtitle}
      />

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {t.whyUs.items.map((reason, i) => {
          const Icon = icons[i];
          return (
            <FadeIn key={reason.title} delay={i * 0.1} className="text-center">
              <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
                <Icon size={28} aria-hidden />
              </div>
              <h3 className="text-xl font-semibold">{reason.title}</h3>
              <p className="mt-3 leading-relaxed text-muted">
                {reason.description}
              </p>
            </FadeIn>
          );
        })}
      </div>
    </Section>
  );
}
