import { Star } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";

/*
 * ============================================================
 *  PLACEHOLDER: ASIAKASARVOSTELUT OVAT KEKSITTYJÄ
 * ============================================================
 *  Alla olevat nimet ja arvostelutekstit ovat paikkamerkkejä.
 *  Korvaa ne asiakkaan oikeilla, luvallisilla arvosteluilla
 *  ennen julkaisua.
 */
interface Testimonial {
  name: string;
  text: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    // PLACEHOLDER: keksitty nimi ja arvostelu
    name: "Matti Virtanen",
    rating: 5,
    text: "Erinomaista palvelua alusta loppuun. Työ tehtiin sovitussa aikataulussa ja lopputulos oli juuri sitä mitä toivoinkin. Suosittelen lämpimästi.",
  },
  {
    // PLACEHOLDER: keksitty nimi ja arvostelu
    name: "Liisa Korhonen",
    rating: 5,
    text: "Ammattitaitoinen ja ystävällinen tekijä. Sain nopeasti tarjouksen ja työ hoitui mutkattomasti. Ehdottomasti uudelleen ensi kerralla.",
  },
  {
    // PLACEHOLDER: keksitty nimi ja arvostelu
    name: "Antti Mäkinen",
    rating: 5,
    text: "Luotettava paikallinen toimija, johon voi luottaa. Hinta oli reilu ja jälki siistiä. Kiitos hyvästä työstä!",
  },
];

export default function Testimonials() {
  return (
    <Section className="bg-bg">
      <SectionHeading
        eyebrow="Asiakaskokemukset"
        title="Mitä asiakkaamme sanovat"
        subtitle="Aitoa palautetta tyytyväisiltä asiakkailta."
      />

      <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {testimonials.map((t, i) => (
          <FadeIn key={t.name} delay={(i % 3) * 0.08}>
            <figure className="flex h-full flex-col rounded-2xl border border-border bg-surface p-6 sm:p-8">
              {/* Tähtiarvio */}
              <div
                className="mb-4 flex gap-1 text-accent"
                aria-label={`${t.rating} / 5 tähteä`}
              >
                {Array.from({ length: t.rating }).map((_, s) => (
                  <Star key={s} size={18} fill="currentColor" aria-hidden />
                ))}
              </div>
              <blockquote className="flex-1 leading-relaxed text-muted">
                “{t.text}”
              </blockquote>
              <figcaption className="mt-5 font-semibold">{t.name}</figcaption>
            </figure>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
