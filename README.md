# Oulun Putkimestarit — PUTKIPALVELU-DEMO

Putki-/LVI-alan palveluyrityksen **demo-verkkosivu** (portfoliokappale). Rakennettu
uudelleenkäytettävän **Next.js**-pohjan päälle. Mobiilipohjainen, responsiivinen ja nopea.

> **Tämä on DEMO.** Yrityksen nimi, yhteystiedot, Y-tunnus, vakuutus-/sertifikaattitiedot
> ja asiakasarvostelut ovat paikkamerkkejä. Ne on merkitty koodiin kommentilla `DEMO`
> tai `PLACEHOLDER`. Korvaa ne oikeilla, todennetuilla tiedoilla ennen julkaisua.

## Tekninen toteutus

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (värit CSS-muuttujina)
- **Framer Motion** (hillityt fade-in-up- ja hover-animaatiot)
- **lucide-react** (ikonit)
- **FI/EN-kielenvaihto** kevyellä client-side React-contextilla + sanakirjalla

## Käyttöönotto

```bash
npm install
npm run dev      # kehitys: http://localhost:3000
npm run build    # tuotantokäännös
npm start        # tuotantopalvelin
```

## Kielenvaihto (FI/EN)

Kaikki UI-tekstit ovat yhdessä sanakirjassa: **`src/i18n/dictionary.ts`** (`fi` ja `en`).
Kieli valitaan navbarin FI/EN-napilla; valinta säilyy selaimessa (localStorage) ja
päivittää `<html lang>`-attribuutin. Oletuskieli on suomi.

- Lisää/muokkaa tekstejä: lisää avain **molemmille** kielille `dictionary.ts`:ään.
- Palveluiden tekstit ovat kaksikielisinä tiedostossa `src/data/services.ts`.
- Sivujen SEO-metatiedot (`metadata`) ovat suomeksi kunkin reitin `page.tsx`:ssä.

## Asiakaskohtainen muokkaus — mistä mitäkin vaihdetaan

| Mitä | Missä |
| --- | --- |
| **Brändivärit** (navy + vesisininen) | `src/app/globals.css` → `:root`-muuttujat |
| Yrityksen nimi, puhelin, sähköposti, Y-tunnus, kaupunki | `src/data/site.ts` |
| Navigaation linkit + kaikki UI-tekstit (FI/EN) | `src/i18n/dictionary.ts` |
| Palvelut (otsikot, kuvaukset, ikonit) FI/EN | `src/data/services.ts` |
| "Miksi me", prosessi, luottamus, arvostelut (FI/EN) | `src/i18n/dictionary.ts` |
| Favicon | `src/app/icon.svg` |

### Värin vaihto

```css
/* src/app/globals.css */
:root {
  --color-primary: #0e2a47;      /* navy: painikkeet & CTA-taustat */
  --color-accent:  #1e9be0;      /* vesisininen aksentti */
  --color-accent-ink: #0c6aa0;   /* tummempi aksentti tekstille (WCAG AA) */
}
```

## Rakenne

```
src/
├─ app/
│  ├─ layout.tsx              # Navbar + Footer + LanguageProvider + fontti
│  ├─ page.tsx                # Etusivu
│  ├─ globals.css             # VÄRIMUUTTUJAT
│  ├─ icon.svg                # Favicon
│  ├─ palvelut/page.tsx       # Palvelut-sivu (metadata) → ServicesPage
│  └─ yhteystiedot/page.tsx   # Yhteystiedot-sivu (metadata) → ContactPage
├─ i18n/
│  ├─ dictionary.ts           # KAIKKI UI-TEKSTIT (fi/en)
│  └─ LanguageProvider.tsx    # Kielikonteksti + useLang()-hook
├─ components/
│  ├─ motion/FadeIn.tsx       # Scroll-animaatio
│  ├─ ui/                     # Button, Section, SectionHeading, ServiceCard, LangToggle
│  └─ sections/               # Navbar, Hero, Services, WhyUs, Process, Trust,
│                             # Testimonials, ContactCTA, Footer, ContactForm,
│                             # ServicesPage, ContactPage
└─ data/
   ├─ site.ts                 # Yrityksen perustiedot (DEMO)
   └─ services.ts             # Palvelut (fi/en)
```

## Huomioita

- **Ei kuvia**: kuvien paikalla on värilaatikot. Korvaa halutessasi `next/image`-komponentilla.
- **Yhteydenottolomake on vain käyttöliittymä** — se EI lähetä tietoja mihinkään.
  Kytke haluamaasi taustapalveluun ja aseta vastaanottaja tiedostossa
  `src/components/sections/ContactForm.tsx` (kohta `handleSubmit`).
- **Saavutettavuus**: navy-täytteissä valkoinen teksti, aksenttivärinen teksti käyttää
  tummempaa `--color-accent-ink`-sävyä (WCAG AA), näkyvät fokustilat, alt/aria-tekstit.
- **Animaatiot** on pidetty hillittyinä: häivytys + pieni nousu ja kevyt hover-skaalaus.
