"use client";

import { useState, type FormEvent } from "react";
import { Send, CheckCircle2 } from "lucide-react";
import Button from "@/components/ui/Button";

/*
 * Yhteydenottolomake — VAIN KÄYTTÖLIITTYMÄ, ei taustajärjestelmää.
 * Lähetys näyttää onnistumisviestin, mutta tietoja ei lähetetä mihinkään.
 * PLACEHOLDER: kytke lomake haluamaasi taustapalveluun (esim. API-reitti,
 * sähköpostipalvelu tai lomakepalvelu) ennen julkaisua.
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    // PLACEHOLDER: lisää oikea lähetyslogiikka tähän.
    setSent(true);
  }

  const fieldClass =
    "w-full rounded-lg border border-border bg-bg px-4 py-3 text-text placeholder:text-muted/70 focus:border-accent focus-visible:outline-none";
  const labelClass = "mb-2 block text-sm font-medium";

  if (sent) {
    return (
      <div className="flex flex-col items-center rounded-2xl border border-border bg-surface p-8 text-center">
        <CheckCircle2 className="text-accent" size={40} aria-hidden />
        <h3 className="mt-4 text-xl font-semibold">Kiitos yhteydenotosta!</h3>
        <p className="mt-2 text-muted">
          Viestisi on vastaanotettu (demo). Olemme sinuun yhteydessä pian.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate>
      <div>
        <label htmlFor="nimi" className={labelClass}>
          Nimi
        </label>
        <input
          id="nimi"
          name="nimi"
          type="text"
          required
          autoComplete="name"
          placeholder="Etunimi Sukunimi"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="puhelin" className={labelClass}>
          Puhelin
        </label>
        <input
          id="puhelin"
          name="puhelin"
          type="tel"
          autoComplete="tel"
          placeholder="040 123 4567"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="sahkoposti" className={labelClass}>
          Sähköposti
        </label>
        <input
          id="sahkoposti"
          name="sahkoposti"
          type="email"
          required
          autoComplete="email"
          placeholder="nimi@esimerkki.fi"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="viesti" className={labelClass}>
          Viesti
        </label>
        <textarea
          id="viesti"
          name="viesti"
          required
          rows={5}
          placeholder="Kerro lyhyesti tarpeestasi…"
          className={`${fieldClass} resize-y`}
        />
      </div>

      <Button type="submit" className="w-full sm:w-auto">
        <Send size={18} aria-hidden />
        Lähetä
      </Button>
    </form>
  );
}
