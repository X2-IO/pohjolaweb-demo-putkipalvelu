# Palvelu-template

Uudelleenkäytettävä **Next.js**-pohja palveluyrityksen kotisivuille. Mobiilipohjainen, täysin responsiivinen ja nopea ottaa käyttöön asiakaskohtaisesti.

## Tekninen toteutus

- **Next.js 14** (App Router)
- **TypeScript**
- **Tailwind CSS** (värit CSS-muuttujina)
- **Framer Motion** (hillityt fade-in-up- ja hover-animaatiot)
- **lucide-react** (ikonit)

## Käyttöönotto

```bash
npm install
npm run dev      # kehitys: http://localhost:3000
npm run build    # tuotantokäännös
npm start        # tuotantopalvelin
```

## Asiakaskohtainen muokkaus — mistä mitäkin vaihdetaan

| Mitä | Missä |
| --- | --- |
| **Korostusväri** (brändiväri) | `src/app/globals.css` → `--color-accent` |
| Muut värit (tausta, teksti, reunat) | `src/app/globals.css` → `:root`-muuttujat |
| Yrityksen nimi, y-tunnus, puhelin, sähköposti, kaupunki | `src/data/site.ts` |
| Navigaation linkit | `src/data/site.ts` → `navLinks` |
| Palvelut (otsikot, kuvaukset, ikonit) | `src/data/services.ts` |
| "Miksi me" -tekstit | `src/components/sections/WhyUs.tsx` |
| Asiakasarvostelut | `src/components/sections/Testimonials.tsx` |

> Kaikki paikkamerkkitekstit on merkitty koodissa kommentilla
> `{/* PLACEHOLDER: ... */}` tai `// PLACEHOLDER: ...`.

### Värin vaihto yhdellä rivillä

```css
/* src/app/globals.css */
:root {
  --color-accent: #3b82f6;       /* ← vaihda tähän asiakkaan väri */
  --color-accent-hover: #2563eb; /* hieman tummempi sävy */
}
```

## Rakenne

```
src/
├─ app/
│  ├─ layout.tsx              # Navbar + Footer + fontti, kaikilla sivuilla
│  ├─ page.tsx                # Etusivu
│  ├─ globals.css             # VÄRIMUUTTUJAT
│  ├─ palvelut/page.tsx       # Palvelut-sivu
│  └─ yhteystiedot/page.tsx   # Yhteystiedot-sivu (lomake)
├─ components/
│  ├─ motion/FadeIn.tsx       # Uudelleenkäytettävä scroll-animaatio
│  ├─ ui/                     # Button, Section, SectionHeading, ServiceCard
│  └─ sections/               # Navbar, Hero, Services, WhyUs,
│                             # Testimonials, ContactCTA, Footer, ContactForm
└─ data/
   ├─ site.ts                 # Yrityksen tiedot
   └─ services.ts             # Palvelut
```

## Huomioita

- **Ei kuvia**: kuvien paikalla on värilaatikot. Korvaa halutessasi `next/image`-komponentilla.
- **Yhteydenottolomake on vain käyttöliittymä** — kytke haluamaasi taustapalveluun
  (`src/components/sections/ContactForm.tsx`, kohta `// PLACEHOLDER`).
- **Animaatiot** on pidetty hillittyinä ja ammattimaisina: pelkkä häivytys + pieni nousu
  ja kevyt hover-skaalaus. Ei pomppimista.
