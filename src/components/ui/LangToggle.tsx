"use client";

import { useLang } from "@/i18n/LanguageProvider";

/*
 * FI/EN-kielinappi (segmented toggle).
 * Saavutettava: jokainen vaihtoehto on painike, aktiivinen
 * merkitään aria-pressed-attribuutilla.
 */
export default function LangToggle() {
  const { lang, setLang } = useLang();

  const optionClass = (active: boolean) =>
    `rounded-md px-2 py-1 text-xs font-semibold uppercase transition-colors ${
      active
        ? "bg-primary text-white"
        : "text-muted hover:text-text"
    }`;

  return (
    <div
      className="flex items-center gap-0.5 rounded-lg border border-border p-0.5"
      role="group"
      aria-label="Kieli / Language"
    >
      <button
        type="button"
        onClick={() => setLang("fi")}
        aria-pressed={lang === "fi"}
        className={optionClass(lang === "fi")}
      >
        FI
      </button>
      <button
        type="button"
        onClick={() => setLang("en")}
        aria-pressed={lang === "en"}
        className={optionClass(lang === "en")}
      >
        EN
      </button>
    </div>
  );
}
