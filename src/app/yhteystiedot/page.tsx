import type { Metadata } from "next";
import ContactPage from "@/components/sections/ContactPage";

export const metadata: Metadata = {
  // DEMO (SEO): yhteystiedot. Oletuskieli suomi.
  title: "Yhteystiedot — Oulun Putkimestarit",
  description:
    "Ota yhteyttä ja pyydä maksuton tarjous putkitöistä Oulun seudulla. Vastaamme yhteydenottoihin nopeasti.",
};

/*
 * Yhteystiedot-sivu. Metadata tässä server-komponentissa (SEO);
 * kaksikielinen sisältö ja lomake ContactPage-komponentissa.
 */
export default function Page() {
  return <ContactPage />;
}
