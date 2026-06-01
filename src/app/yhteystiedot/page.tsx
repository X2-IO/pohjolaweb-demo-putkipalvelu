import type { Metadata } from "next";
import { Phone, Mail, MapPin } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";
import ContactForm from "@/components/sections/ContactForm";
import { site } from "@/data/site";

export const metadata: Metadata = {
  // PLACEHOLDER: SEO-tiedot
  title: "Yhteystiedot — Yrityksen Nimi",
  description:
    "Ota yhteyttä ja pyydä maksuton tarjous. Vastaamme yhteydenottoihin nopeasti.",
};

/*
 * Yhteystiedot-sivu: yhteystiedot vasemmalla, lomake oikealla.
 * Lomake on vain käyttöliittymä (ei taustajärjestelmää).
 */
export default function ContactPage() {
  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow="Yhteystiedot"
        title="Ota yhteyttä"
        subtitle="Jätä yhteydenottopyyntö lomakkeella tai soita suoraan — autamme mielellämme."
      />

      <div className="mt-12 grid gap-10 lg:grid-cols-2">
        {/* Yhteystietolista */}
        <FadeIn className="space-y-6">
          {/* PLACEHOLDER: yhteystiedot — src/data/site.ts */}
          <a
            href={`tel:${site.phone.replace(/\s/g, "")}`}
            className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5 transition-colors hover:border-accent"
          >
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <Phone size={20} aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted">Puhelin</span>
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
              <span className="block text-sm text-muted">Sähköposti</span>
              <span className="font-medium">{site.email}</span>
            </span>
          </a>

          <div className="flex items-start gap-4 rounded-xl border border-border bg-surface p-5">
            <span className="flex h-11 w-11 flex-shrink-0 items-center justify-center rounded-lg bg-accent-soft text-accent">
              <MapPin size={20} aria-hidden />
            </span>
            <span>
              <span className="block text-sm text-muted">Toiminta-alue</span>
              {/* PLACEHOLDER: kaupunki / alue */}
              <span className="font-medium">{site.city} ja lähialueet</span>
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
