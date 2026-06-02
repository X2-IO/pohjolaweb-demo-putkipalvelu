"use client";

import { FileBadge, ShieldCheck, Award, HardHat, type LucideIcon } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * ============================================================
 *  LUOTTAMUSELEMENTIT — DEMO-TIEDOT (PAIKKAMERKIT)
 * ============================================================
 *  Y-tunnus, vakuutukset ja sertifikaatit ovat KEKSITTYJÄ
 *  paikkamerkkejä. Korvaa ne asiakkaan oikeilla, todennetuilla
 *  tiedoilla ennen julkaisua.
 */
const icons: LucideIcon[] = [FileBadge, ShieldCheck, Award, HardHat];

export default function Trust() {
  const { t } = useLang();

  return (
    <Section className="bg-surface">
      <SectionHeading
        eyebrow={t.trust.eyebrow}
        title={t.trust.title}
        subtitle={t.trust.subtitle}
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {/* DEMO: alla olevat arvot ovat paikkamerkkejä */}
        {t.trust.items.map((item, i) => {
          const Icon = icons[i];
          return (
            <FadeIn key={item.label} delay={i * 0.08}>
              <div className="flex h-full flex-col items-center rounded-2xl border border-border bg-bg p-6 text-center">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Icon size={24} aria-hidden />
                </span>
                <p className="mt-4 text-sm text-muted">{item.label}</p>
                <p className="mt-1 font-semibold">{item.value}</p>
              </div>
            </FadeIn>
          );
        })}
      </div>

      {/* DEMO-merkintä näkyvästi käyttäjälle */}
      <p className="mt-8 text-center text-sm italic text-muted">
        {t.trust.demoNote}
      </p>
    </Section>
  );
}
