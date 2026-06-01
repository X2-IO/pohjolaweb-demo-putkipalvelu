import {
  Wrench,
  Hammer,
  PaintRoller,
  Plug,
  Trees,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";

/*
 * PLACEHOLDER: korvaa palvelut asiakkaan oikeilla palveluilla.
 * - title:       palvelun nimi
 * - short:       2 lauseen kuvaus etusivun korttiin
 * - long:        pidempi kuvaus palvelut-sivulle
 * - icon:        lucide-react -ikoni
 */
export interface Service {
  slug: string;
  title: string;
  short: string;
  long: string;
  icon: LucideIcon;
}

export const services: Service[] = [
  {
    slug: "palvelu-1",
    title: "Palvelu yksi", // PLACEHOLDER
    icon: Wrench,
    short:
      "Lyhyt kuvaus palvelusta kahdella lauseella. Kerro selkeästi mitä asiakas saa ja miksi se kannattaa.",
    long: "Tähän tulee pidempi kuvaus palvelusta. Avaa palvelun sisältö, työvaiheet ja hyödyt asiakkaalle perusteellisemmin. Voit mainita esimerkiksi käytetyt materiaalit, aikataulun ja takuun. Kerro mikä tekee teidän toteutuksestanne luotettavan ja laadukkaan.",
  },
  {
    slug: "palvelu-2",
    title: "Palvelu kaksi", // PLACEHOLDER
    icon: Hammer,
    short:
      "Lyhyt kuvaus palvelusta kahdella lauseella. Korosta yhtä konkreettista hyötyä, jonka asiakas saa.",
    long: "Tähän tulee pidempi kuvaus palvelusta. Avaa palvelun sisältö, työvaiheet ja hyödyt asiakkaalle perusteellisemmin. Voit mainita esimerkiksi käytetyt materiaalit, aikataulun ja takuun. Kerro mikä tekee teidän toteutuksestanne luotettavan ja laadukkaan.",
  },
  {
    slug: "palvelu-3",
    title: "Palvelu kolme", // PLACEHOLDER
    icon: PaintRoller,
    short:
      "Lyhyt kuvaus palvelusta kahdella lauseella. Pidä kieli selkeänä ja vältä ammattijargonia.",
    long: "Tähän tulee pidempi kuvaus palvelusta. Avaa palvelun sisältö, työvaiheet ja hyödyt asiakkaalle perusteellisemmin. Voit mainita esimerkiksi käytetyt materiaalit, aikataulun ja takuun. Kerro mikä tekee teidän toteutuksestanne luotettavan ja laadukkaan.",
  },
  {
    slug: "palvelu-4",
    title: "Palvelu neljä", // PLACEHOLDER
    icon: Plug,
    short:
      "Lyhyt kuvaus palvelusta kahdella lauseella. Mainitse kenelle palvelu sopii parhaiten.",
    long: "Tähän tulee pidempi kuvaus palvelusta. Avaa palvelun sisältö, työvaiheet ja hyödyt asiakkaalle perusteellisemmin. Voit mainita esimerkiksi käytetyt materiaalit, aikataulun ja takuun. Kerro mikä tekee teidän toteutuksestanne luotettavan ja laadukkaan.",
  },
  {
    slug: "palvelu-5",
    title: "Palvelu viisi", // PLACEHOLDER
    icon: Trees,
    short:
      "Lyhyt kuvaus palvelusta kahdella lauseella. Tuo esiin paikallisuus tai nopea saatavuus.",
    long: "Tähän tulee pidempi kuvaus palvelusta. Avaa palvelun sisältö, työvaiheet ja hyödyt asiakkaalle perusteellisemmin. Voit mainita esimerkiksi käytetyt materiaalit, aikataulun ja takuun. Kerro mikä tekee teidän toteutuksestanne luotettavan ja laadukkaan.",
  },
  {
    slug: "palvelu-6",
    title: "Palvelu kuusi", // PLACEHOLDER
    icon: ShieldCheck,
    short:
      "Lyhyt kuvaus palvelusta kahdella lauseella. Lopeta kehotukseen ottaa yhteyttä tai pyytää tarjous.",
    long: "Tähän tulee pidempi kuvaus palvelusta. Avaa palvelun sisältö, työvaiheet ja hyödyt asiakkaalle perusteellisemmin. Voit mainita esimerkiksi käytetyt materiaalit, aikataulun ja takuun. Kerro mikä tekee teidän toteutuksestanne luotettavan ja laadukkaan.",
  },
];
