"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { dictionary, type Lang, type Dict } from "./dictionary";

/*
 * ============================================================
 *  KIELENVAIHTO (FI/EN) — KEVYT CLIENT-SIDE -MEKANISMI
 * ============================================================
 *  Koko sivuston UI-tekstit tulevat sanakirjasta (dictionary.ts).
 *  Tämä provider tarjoaa nykyisen kielen, vaihtofunktion ja
 *  käännösobjektin `t` (= dictionary[lang]). Valittu kieli
 *  säilyy localStoragessa ja päivittää <html lang>-attribuutin.
 *  Oletuskieli on suomi.
 */
interface LanguageContextValue {
  lang: Lang;
  setLang: (lang: Lang) => void;
  toggle: () => void;
  t: Dict;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

const STORAGE_KEY = "demo-lang";

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLangState] = useState<Lang>("fi");

  // Lue tallennettu kieli selaimesta ensimmäisellä renderöinnillä.
  useEffect(() => {
    const saved = window.localStorage.getItem(STORAGE_KEY);
    if (saved === "fi" || saved === "en") {
      setLangState(saved);
    }
  }, []);

  // Pidä <html lang> ja localStorage ajan tasalla.
  useEffect(() => {
    document.documentElement.lang = lang;
    window.localStorage.setItem(STORAGE_KEY, lang);
  }, [lang]);

  const setLang = useCallback((next: Lang) => setLangState(next), []);
  const toggle = useCallback(
    () => setLangState((prev) => (prev === "fi" ? "en" : "fi")),
    [],
  );

  return (
    <LanguageContext.Provider
      value={{ lang, setLang, toggle, t: dictionary[lang] }}
    >
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang(): LanguageContextValue {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error("useLang on käytettävä LanguageProviderin sisällä");
  }
  return ctx;
}
