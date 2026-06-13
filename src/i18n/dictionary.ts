/*
 * ============================================================
 *  SANAKIRJA (FI/EN) — KAIKKI UI-TEKSTIT YHDESSÄ PAIKASSA
 * ============================================================
 *  Lisää/muokkaa tekstejä molemmille kielille. `fi` on
 *  oletuskieli. Rakenteen on pysyttävä identtisenä fi/en välillä
 *  (TypeScript valvoo tätä `Dict`-tyypin kautta).
 *
 *  Palvelut (otsikot + kuvaukset) ovat omassa tiedostossaan:
 *  src/data/services.ts (myös kaksikielisenä).
 */

export type Lang = "fi" | "en";

const fi = {
  nav: {
    links: [
      { label: "Palvelut", href: "/palvelut" },
      { label: "Meistä", href: "/#meista" },
      { label: "Yhteystiedot", href: "/yhteystiedot" },
    ],
    cta: "Pyydä tarjous",
    langLabel: "Vaihda kieli englanniksi",
  },
  hero: {
    title: "Luotettavat putkityöt Oulun seudulla",
    subtitle:
      "Käyttövesi, lämmitys, viemäröinti ja putkiremontit ammattitaidolla. Sertifioidut asentajat ja KVV-työnjohto — pyydä maksuton tarjous.",
    ctaPrimary: "Pyydä tarjous",
    ctaSecondary: "Tutustu palveluihin",
    imageLabel: "Kuvan paikka",
    imageAlt: "Kuparisia käyttövesiputkia ja kulmaliitoksia lähikuvassa",
  },
  services: {
    eyebrow: "Palvelut",
    title: "Mitä tarjoamme",
    subtitle:
      "Kattava valikoima putki- ja LVI-palveluita, jotka hoidamme ammattitaidolla alusta loppuun.",
  },
  servicesPage: {
    eyebrow: "Palvelut",
    title: "Palvelumme",
    subtitle:
      "Hoidamme putkityöt ammattitaidolla alusta loppuun. Tutustu palveluihimme tarkemmin alta.",
    ctaTitle: "Etkö löytänyt etsimääsi?",
    ctaText:
      "Kerro tarpeesi, niin räätälöimme sopivan ratkaisun. Pyydä maksuton tarjous.",
    ctaButton: "Pyydä tarjous",
  },
  whyUs: {
    eyebrow: "Miksi me",
    title: "Miksi valita meidät",
    subtitle: "Luotettava kumppani, joka pitää lupauksensa.",
    items: [
      {
        title: "Sertifioidut asentajat",
        description:
          "Asentajillamme on alan pätevyydet ja KVV-sertifioinnit. Työ tehdään määräysten mukaan ja viimeistellään huolella.",
      },
      {
        title: "KVV-työnjohto",
        description:
          "Vastaava KVV-työnjohtaja huolehtii luvista, tarkastuksista ja dokumentoinnista. Sinun ei tarvitse murehtia byrokratiasta.",
      },
      {
        title: "Takuu töille",
        description:
          "Annamme tehdyille töille takuun ja seisomme jälkemme takana. Laatu ja tiiviys tarkastetaan ennen luovutusta.",
      },
    ],
  },
  process: {
    eyebrow: "Näin etenemme",
    title: "Selkeä prosessi alusta loppuun",
    subtitle: "Tiedät joka vaiheessa, mitä tapahtuu ja milloin.",
    steps: [
      {
        title: "Yhteydenotto",
        description:
          "Ota yhteyttä lomakkeella tai puhelimitse. Kartoitamme tarpeesi ja sovimme käynnistä.",
      },
      {
        title: "Kartoitus ja tarjous",
        description:
          "Käymme kohteessa, arvioimme työn laajuuden ja annamme selkeän, maksuttoman tarjouksen.",
      },
      {
        title: "Työn toteutus",
        description:
          "Teemme työn sovitussa aikataulussa siististi ja KVV-työnjohdon valvonnassa.",
      },
      {
        title: "Takuu ja luovutus",
        description:
          "Tarkastamme ja dokumentoimme työn, luovutamme kohteen ja annamme takuun.",
      },
    ],
  },
  trust: {
    eyebrow: "Luotettavuus",
    title: "Vastuullinen kumppani",
    subtitle: "Luvat, vakuutukset ja sertifikaatit ovat kunnossa.",
    demoNote: "Demo-tiedot — korvaa asiakkaan oikeilla tiedoilla.",
    items: [
      { label: "Y-tunnus", value: "1234567-8" },
      { label: "Vastuuvakuutus", value: "Voimassa" },
      { label: "Märkätilasertifikaatti", value: "VTT-sertifioitu" },
      { label: "KVV-pätevyys", value: "Hyväksytty työnjohto" },
    ],
  },
  testimonials: {
    eyebrow: "Asiakaskokemukset",
    title: "Mitä asiakkaamme sanovat",
    subtitle: "Palautetta tyytyväisiltä asiakkailta Oulun seudulta.",
    items: [
      {
        name: "Matti Niskanen, Oulu",
        text: "Vesivahinko keittiössä hoitui samana päivänä. Vuoto paikannettiin nopeasti ja korjaus tehtiin siististi. Ammattimaista palvelua alusta loppuun.",
      },
      {
        name: "Päivi Heikkilä, Kempele",
        text: "Taloyhtiömme putkiremontti eteni aikataulussa ja asukkaita tiedotettiin hyvin. Työnjohto hoiti kaiken paperityön puolestamme.",
      },
      {
        name: "Jari Tervo, Oulu",
        text: "Vaihdoimme lämmityksen ilma-vesilämpöpumppuun. Asennus oli siisti ja lämpö jakautuu nyt tasaisesti. Suosittelen lämpimästi.",
      },
    ],
  },
  contactCta: {
    title: "Ota yhteyttä tänään",
    subtitle:
      "Pyydä maksuton tarjous tai kysy lisää palveluistamme — vastaamme nopeasti.",
    button: "Siirry yhteydenottolomakkeeseen",
  },
  contact: {
    eyebrow: "Yhteystiedot",
    title: "Ota yhteyttä",
    subtitle:
      "Jätä yhteydenottopyyntö lomakkeella tai soita suoraan — autamme mielellämme.",
    phoneLabel: "Puhelin",
    emailLabel: "Sähköposti",
    areaLabel: "Toiminta-alue",
    areaValue: "Oulu ja lähialueet",
  },
  form: {
    name: "Nimi",
    namePlaceholder: "Etunimi Sukunimi",
    phone: "Puhelin",
    phonePlaceholder: "040 123 4567",
    email: "Sähköposti",
    emailPlaceholder: "nimi@esimerkki.fi",
    message: "Viesti",
    messagePlaceholder: "Kerro lyhyesti tarpeestasi…",
    submit: "Lähetä",
    sentTitle: "Kiitos yhteydenotosta!",
    sentText: "Viestisi on vastaanotettu (demo). Olemme sinuun yhteydessä pian.",
  },
  footer: {
    pages: "Sivut",
    contact: "Yhteystiedot",
    businessId: "Y-tunnus",
    rights: "Kaikki oikeudet pidätetään.",
  },
};

// Englanninkielinen versio — sama rakenne kuin fi.
const en = {
  nav: {
    links: [
      { label: "Services", href: "/palvelut" },
      { label: "About", href: "/#meista" },
      { label: "Contact", href: "/yhteystiedot" },
    ],
    cta: "Request a quote",
    langLabel: "Switch language to Finnish",
  },
  hero: {
    title: "Reliable plumbing in the Oulu region",
    subtitle:
      "Domestic water, heating, drainage and pipe renovations done right. Certified installers and KVV site supervision — request a free quote.",
    ctaPrimary: "Request a quote",
    ctaSecondary: "View services",
    imageLabel: "Image placeholder",
    imageAlt: "Close-up of copper domestic water pipes and elbow fittings",
  },
  services: {
    eyebrow: "Services",
    title: "What we offer",
    subtitle:
      "A full range of plumbing and HVAC services, delivered professionally from start to finish.",
  },
  servicesPage: {
    eyebrow: "Services",
    title: "Our services",
    subtitle:
      "We handle plumbing work professionally from start to finish. Explore our services in detail below.",
    ctaTitle: "Didn't find what you were looking for?",
    ctaText:
      "Tell us what you need and we'll tailor the right solution. Request a free quote.",
    ctaButton: "Request a quote",
  },
  whyUs: {
    eyebrow: "Why us",
    title: "Why choose us",
    subtitle: "A reliable partner that keeps its promises.",
    items: [
      {
        title: "Certified installers",
        description:
          "Our installers hold industry qualifications and KVV certifications. Work is done to regulation and finished with care.",
      },
      {
        title: "KVV site supervision",
        description:
          "A responsible KVV site supervisor handles permits, inspections and documentation. You won't have to worry about the paperwork.",
      },
      {
        title: "Guaranteed workmanship",
        description:
          "We guarantee our work and stand behind every job. Quality and tightness are checked before handover.",
      },
    ],
  },
  process: {
    eyebrow: "How we work",
    title: "A clear process from start to finish",
    subtitle: "You'll know what happens and when, at every stage.",
    steps: [
      {
        title: "Get in touch",
        description:
          "Contact us by form or phone. We map your needs and arrange a visit.",
      },
      {
        title: "Survey & quote",
        description:
          "We visit the site, assess the scope and give you a clear, free quote.",
      },
      {
        title: "The work",
        description:
          "We carry out the work on schedule, tidily and under KVV supervision.",
      },
      {
        title: "Handover & guarantee",
        description:
          "We inspect and document the work, hand over the site and provide a guarantee.",
      },
    ],
  },
  trust: {
    eyebrow: "Trust & compliance",
    title: "A responsible partner",
    subtitle: "Permits, insurance and certifications — all in order.",
    demoNote: "Demo data — replace with the client's real details.",
    items: [
      { label: "Business ID", value: "1234567-8" },
      { label: "Liability insurance", value: "In force" },
      { label: "Wet-room certification", value: "VTT-certified" },
      { label: "KVV qualification", value: "Approved site management" },
    ],
  },
  testimonials: {
    eyebrow: "Customer stories",
    title: "What our customers say",
    subtitle: "Feedback from satisfied customers across the Oulu region.",
    items: [
      {
        name: "Matti Niskanen, Oulu",
        text: "A kitchen water leak was sorted the same day. The leak was found fast and the repair was tidy. Professional service from start to finish.",
      },
      {
        name: "Päivi Heikkilä, Kempele",
        text: "Our housing company's pipe renovation stayed on schedule and residents were kept well informed. The site supervisor handled all the paperwork for us.",
      },
      {
        name: "Jari Tervo, Oulu",
        text: "We switched our heating to an air-to-water heat pump. The installation was clean and the heat is now evenly distributed. Warmly recommended.",
      },
    ],
  },
  contactCta: {
    title: "Get in touch today",
    subtitle:
      "Request a free quote or ask more about our services — we'll get back to you quickly.",
    button: "Go to the contact form",
  },
  contact: {
    eyebrow: "Contact",
    title: "Get in touch",
    subtitle:
      "Leave a request using the form or call us directly — we're happy to help.",
    phoneLabel: "Phone",
    emailLabel: "Email",
    areaLabel: "Service area",
    areaValue: "Oulu and surrounding areas",
  },
  form: {
    name: "Name",
    namePlaceholder: "First and last name",
    phone: "Phone",
    phonePlaceholder: "040 123 4567",
    email: "Email",
    emailPlaceholder: "name@example.com",
    message: "Message",
    messagePlaceholder: "Briefly describe what you need…",
    submit: "Send",
    sentTitle: "Thanks for getting in touch!",
    sentText:
      "Your message has been received (demo). We'll be in touch with you soon.",
  },
  footer: {
    pages: "Pages",
    contact: "Contact",
    businessId: "Business ID",
    rights: "All rights reserved.",
  },
};

// fi:n muoto määrää sopimuksen; en tarkistetaan sitä vasten.
// (Ei `as const` — tyypit levitetään stringeiksi, jotta fi/en ovat
//  rakenteeltaan yhteensopivat ja TypeScript valvoo täydellisyyttä.)
export type Dict = typeof fi;

export const dictionary: Record<Lang, Dict> = {
  fi,
  en,
};
