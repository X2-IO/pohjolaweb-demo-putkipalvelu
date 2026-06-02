import {
  Droplet,
  Flame,
  Waves,
  Wrench,
  Siren,
  ShowerHead,
  type LucideIcon,
} from "lucide-react";
import type { Lang } from "@/i18n/dictionary";

/*
 * PUTKIPALVELUN PALVELUT (DEMO) — suomi + englanti.
 * - title:  palvelun nimi
 * - short:  lyhyt kuvaus etusivun korttiin
 * - long:   pidempi kuvaus palvelut-sivulle
 * - icon:   lucide-react -ikoni
 *
 * Tekstit ovat kaksikielisiä ({ fi, en }) ja valitaan käyttäjän
 * valitseman kielen mukaan (ks. src/i18n/LanguageProvider.tsx).
 */
type Localized = Record<Lang, string>;

export interface Service {
  slug: string;
  title: Localized;
  short: Localized;
  long: Localized;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: "kayttovesiasennukset",
    icon: Droplet,
    title: {
      fi: "Käyttövesiasennukset",
      en: "Domestic water installations",
    },
    short: {
      fi: "Uudet käyttövesiputket ja vesijohtojen saneeraukset luotettavasti. Asennamme kestävät ratkaisut keittiöön, kylpyhuoneeseen ja koko kiinteistöön.",
      en: "New domestic water pipes and water-line renovations you can rely on. Durable solutions for kitchens, bathrooms and entire properties.",
    },
    long: {
      fi: "Toteutamme käyttövesiasennukset uudiskohteisiin ja saneerauksiin nykymääräysten mukaisesti. Vaihdamme vanhat, vuotoriskissä olevat putket kestäviin materiaaleihin ja varmistamme tasaisen vedenpaineen joka pisteeseen. Työ tehdään KVV-työnjohdon valvonnassa ja dokumentoidaan asianmukaisesti.",
      en: "We carry out domestic water installations for new builds and renovations in line with current regulations. We replace old, leak-prone pipes with durable materials and ensure steady water pressure at every outlet. All work is supervised by KVV site management and properly documented.",
    },
  },
  {
    slug: "lammitysjarjestelmat",
    icon: Flame,
    title: {
      fi: "Lämmitysjärjestelmät ja -asennukset",
      en: "Heating systems & installations",
    },
    short: {
      fi: "Patteri- ja lattialämmitykset, vesikiertoiset järjestelmät ja lämmönlähteen vaihdot. Energiatehokas lämpö koko kiinteistöön.",
      en: "Radiator and underfloor heating, hydronic systems and heat-source upgrades. Energy-efficient warmth throughout the property.",
    },
    long: {
      fi: "Suunnittelemme ja asennamme vesikiertoiset lämmitysjärjestelmät: patteriverkostot, lattialämmityksen ja lämmönjakokeskukset. Teemme myös lämmönlähteen vaihdot esimerkiksi maalämpöön tai ilma-vesilämpöpumppuun. Tasapainotamme verkoston, jotta lämpö jakautuu tasaisesti ja energiankulutus pysyy kurissa.",
      en: "We design and install hydronic heating systems: radiator networks, underfloor heating and heat distribution centres. We also handle heat-source conversions, for example to ground-source or air-to-water heat pumps. We balance the network so heat is distributed evenly and energy use stays under control.",
    },
  },
  {
    slug: "viemarointi",
    icon: Waves,
    title: {
      fi: "Viemäröinti ja viemäriasennukset",
      en: "Drainage & sewer installations",
    },
    short: {
      fi: "Viemäreiden uudisasennukset, korjaukset ja tukosten avaukset. Toimiva viemäröinti ilman hajuja ja yllätyksiä.",
      en: "New drains, repairs and blockage clearing. Drainage that works — without odours or surprises.",
    },
    long: {
      fi: "Asennamme kiinteistöjen viemärit pohjaviemäreistä kytkentäviemäreihin ja huolehdimme oikeista kaadoista ja tuuletuksesta. Korjaamme vaurioituneet viemärit ja teemme tarvittaessa kuvauksen ongelman paikantamiseksi. Lopputuloksena luotettava ja pitkäikäinen viemäröinti.",
      en: "We install property drainage from base drains to branch lines, ensuring correct falls and ventilation. We repair damaged sewers and, when needed, run a camera inspection to pinpoint the problem. The result is reliable, long-lasting drainage.",
    },
  },
  {
    slug: "putkiremontit",
    icon: Wrench,
    title: {
      fi: "Putkiremontit",
      en: "Pipe renovations",
    },
    short: {
      fi: "Hallitut putkiremontit taloyhtiöihin ja omakotitaloihin. Selkeä aikataulu, siisti jälki ja täysi dokumentointi.",
      en: "Well-managed pipe renovations for housing companies and detached homes. Clear schedule, tidy finish and full documentation.",
    },
    long: {
      fi: "Hoidamme putkiremontit suunnittelusta loppukatselmukseen. Uusimme käyttövesi- ja viemäriputket, pidämme asukkaat ajan tasalla ja minimoimme asumishaitan. Työnjohto vastaa luvista, tarkastuksista ja dokumentaatiosta, joten remontti etenee hallitusti alusta loppuun.",
      en: "We deliver pipe renovations from planning to final inspection. We renew domestic water and drainage pipes, keep residents informed and minimise disruption. Our site management handles permits, inspections and documentation, so the project runs smoothly from start to finish.",
    },
  },
  {
    slug: "vuotokorjaukset-paivystys",
    icon: Siren,
    title: {
      fi: "Vuotokorjaukset ja päivystys",
      en: "Leak repairs & emergency service",
    },
    short: {
      fi: "Nopea apu vesivahinkoihin ja vuotoihin. Paikannamme ja korjaamme vuodon ennen kuin vahinko kasvaa.",
      en: "Fast help for water damage and leaks. We locate and fix the leak before the damage spreads.",
    },
    long: {
      fi: "Vesivahinko ei odota — siksi tarjoamme nopean vuotokorjauksen ja päivystyksen Oulun seudulla. Paikannamme vuodon, katkaisemme veden ja teemme korjauksen kestävästi. Autamme myös vahingon kartoituksessa ja jatkotoimien suunnittelussa yhdessä vakuutusyhtiön kanssa.",
      en: "Water damage won't wait — that's why we offer fast leak repairs and emergency service across the Oulu region. We locate the leak, shut off the water and make a lasting repair. We also help assess the damage and plan next steps together with your insurer.",
    },
  },
  {
    slug: "vesikalusteiden-asennus",
    icon: ShowerHead,
    title: {
      fi: "Vesikalusteiden asennus",
      en: "Fixture installations",
    },
    short: {
      fi: "Altaat, hanat, wc-istuimet ja suihkut asennettuna ammattitaidolla. Vesikalusteet käyttöön ilman vuotomurheita.",
      en: "Sinks, taps, toilets and showers installed professionally. Fixtures ready to use, with no leak worries.",
    },
    long: {
      fi: "Asennamme ja vaihdamme vesikalusteet: pesualtaat, keittiö- ja kylpyhuonehanat, wc-istuimet sekä suihku- ja ammekalusteet. Varmistamme tiiviit liitokset ja oikeat virtaamat. Pienetkin asennukset tehdään huolella, jotta lopputulos kestää käyttöä vuosia.",
      en: "We install and replace water fixtures: washbasins, kitchen and bathroom taps, toilets, and shower and bath fittings. We ensure tight connections and correct flow rates. Even small installations are done with care, so the result withstands years of use.",
    },
  },
];
