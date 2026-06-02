"use client";

import { Phone, Mail } from "lucide-react";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Täysleveä yhteydenotto-CTA. Navy-tausta (premium, korkea kontrasti).
 * Tekstit sanakirjasta; puhelin ja sähköposti src/data/site.ts:stä (DEMO).
 */
export default function ContactCTA() {
  const { t } = useLang();

  return (
    <section className="bg-primary text-white">
      <div className="mx-auto max-w-content px-5 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.contactCta.title}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
            {t.contactCta.subtitle}
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            {/* DEMO: puhelinnumero — src/data/site.ts (ei oikea numero) */}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 text-lg font-medium transition-opacity hover:opacity-80"
            >
              <Phone size={20} aria-hidden />
              {site.phone}
            </a>
            {/* DEMO: sähköposti — src/data/site.ts (placeholder) */}
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-lg font-medium transition-opacity hover:opacity-80"
            >
              <Mail size={20} aria-hidden />
              {site.email}
            </a>
          </div>

          <div className="mt-10">
            {/* Vaalea painike navy-taustalla: aksenttivärinen teksti (AA) */}
            <Link
              href="/yhteystiedot"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-accent-ink transition-transform hover:scale-[1.03]"
            >
              {t.contactCta.button}
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
