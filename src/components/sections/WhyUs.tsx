import { Zap, MapPin, ThumbsUp, type LucideIcon } from "lucide-react";
import Section from "@/components/ui/Section";
import SectionHeading from "@/components/ui/SectionHeading";
import FadeIn from "@/components/motion/FadeIn";

/*
 * "Miksi me" -osio: 3 saraketta, jokaisella ikoni ja lyhyt kuvaus.
 * PLACEHOLDER: muokkaa tekstit asiakkaan vahvuuksien mukaan.
 */
interface Reason {
  icon: LucideIcon;
  title: string;
  description: string;
}

const reasons: Reason[] = [
  {
    icon: Zap,
    title: "Nopea toimitus",
    description:
      "Reagoimme yhteydenottoihin nopeasti ja hoidamme työt sovitussa aikataulussa ilman turhaa odottelua.",
  },
  {
    icon: MapPin,
    title: "Paikallinen tekijä",
    description:
      "Tunnemme alueen ja olemme lähellä. Paikallisena toimijana meihin on helppo ottaa yhteyttä.",
  },
  {
    icon: ThumbsUp,
    title: "Tyytyväisyystakuu",
    description:
      "Teemme työt kerralla kunnolla. Et maksa ennen kuin olet tyytyväinen lopputulokseen.",
  },
];

export default function WhyUs() {
  return (
    <Section id="meista" className="bg-surface">
      <SectionHeading
        eyebrow="Miksi me"
        title="Miksi valita meidät"
        subtitle="Luotettava kumppani, joka pitää lupauksensa."
      />

      <div className="mt-12 grid gap-8 sm:grid-cols-3">
        {reasons.map((reason, i) => (
          <FadeIn key={reason.title} delay={i * 0.1} className="text-center">
            <div className="mx-auto mb-5 inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-accent-soft text-accent">
              <reason.icon size={28} aria-hidden />
            </div>
            <h3 className="text-xl font-semibold">{reason.title}</h3>
            <p className="mt-3 leading-relaxed text-muted">
              {reason.description}
            </p>
          </FadeIn>
        ))}
      </div>
    </Section>
  );
}
