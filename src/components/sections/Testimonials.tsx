"use client";

import { Star } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * ============================================================
 *  ASIAKASARVOSTELUT — DEMO (KEKSITYT PALAUTTEET)
 * ============================================================
 *  Nimet ja arvostelutekstit ovat paikkamerkkejä. Korvaa ne
 *  asiakkaan oikeilla, luvallisilla arvosteluilla ennen julkaisua.
 *  Tekstit tulevat sanakirjasta (FI/EN), arvosana 5/5 kaikille.
 */
export default function Testimonials() {
  const { t } = useLang();

  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow={t.testimonials.eyebrow}
        title={t.testimonials.title}
        subtitle={t.testimonials.subtitle}
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {t.testimonials.items.map((item, i) => (
          <FadeIn key={item.name} delay={(i % 3) * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
              {/* Tähtiarvio 5/5 */}
              <div
                className="mb-4 flex gap-1 text-accent"
                aria-label="5 / 5"
              >
                {Array.from({ length: 5 }).map((_, s) => (
                  <Star key={s} size={18} fill="currentColor" aria-hidden />
                ))}
              </div>
              <blockquote className="flex-1 leading-relaxed text-muted">
                “{item.text}”
              </blockquote>
              <figcaption className="mt-5 font-semibold">{item.name}</figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
