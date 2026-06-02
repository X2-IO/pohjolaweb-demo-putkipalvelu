"use client";

import { Phone, Mail, MapPin } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import ContactForm from "@/components/sections/ContactForm";
import { site } from "@/data/site";
import { useLang } from "@/i18n/LanguageProvider";

/*
 * Yhteystiedot-sivun sisältö (client): yhteystiedot vasemmalla,
 * lomake oikealla. Tekstit FI/EN sanakirjasta, perustiedot site.ts:stä.
 * Lomake on vain käyttöliittymä (ei taustajärjestelmää).
 */
export default function ContactPage() {
  const { t } = useLang();

  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow={t.contact.eyebrow}
        title={t.contact.title}
        subtitle={t.contact.subtitle}
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {/* Yhteystietolista — DEMO-tiedot (src/data/site.ts) */}
        <FadeIn className="space-y-6">
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Phone size={20} aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted">
                {t.contact.phoneLabel}
              </span>
              <span className="font-medium">{site.phone}</span>
            </span>
          </a>

          <a
            href={`mailto:${site.email}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Mail size={20} aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted">
                {t.contact.emailLabel}
              </span>
              <span className="font-medium">{site.email}</span>
            </span>
          </a>

          <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <MapPin size={20} aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted">
                {t.contact.areaLabel}
              </span>
              <span className="font-medium">{t.contact.areaValue}</span>
            </span>
          </div>
        </FadeIn>

        {/* Lomake */}
        <FadeIn delay={0.1}>
          <ContactForm />
        </FadeIn>
      </div>
    </Section>
  );
}
