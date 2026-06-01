import { Phone, Mail } from "lucide-react";
import Link from "next/link";
import FadeIn from "@/components/motion/FadeIn";
import Button from "@/components/ui/Button";
import { site } from "@/data/site";

/*
 * Täysleveä yhteydenotto-CTA. Korostusväritausta.
 * Puhelin ja sähköposti tulevat src/data/site.ts:stä.
 */
export default function ContactCTA() {
  return (
    <section className="bg-accent text-white">
      <div className="mx-auto max-w-content px-5 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
        <FadeIn>
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Ota yhteyttä tänään
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-lg text-white/90">
            Pyydä maksuton tarjous tai kysy lisää palveluistamme — vastaamme
            nopeasti.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-8">
            {/* PLACEHOLDER: puhelinnumero — src/data/site.ts */}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="inline-flex items-center gap-2 text-lg font-medium transition-opacity hover:opacity-80"
            >
              <Phone size={20} aria-hidden />
              {site.phone}
            </a>
            {/* PLACEHOLDER: sähköposti — src/data/site.ts */}
            <a
              href={`mailto:${site.email}`}
              className="inline-flex items-center gap-2 text-lg font-medium transition-opacity hover:opacity-80"
            >
              <Mail size={20} aria-hidden />
              {site.email}
            </a>
          </div>

          <div className="mt-10">
            {/* Painike kontaktisivulle — vaalea painike korostustaustalla */}
            <Link
              href="/yhteystiedot"
              className="inline-flex items-center justify-center rounded-lg bg-white px-6 py-3 text-base font-semibold text-accent transition-transform hover:scale-[1.03]"
            >
              Siirry yhteydenottolomakkeeseen
            </Link>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
