import type { Metadata } from "next";
import ServicesPage from "@/components/sections/ServicesPage";

export const metadata: Metadata = {
  // DEMO (SEO): putkialan palvelut. Oletuskieli suomi.
  title: "Palvelut — Oulun Putkimestarit",
  description:
    "Käyttövesi- ja lämmitysasennukset, viemäröinti, putkiremontit, vuotokorjaukset ja vesikalusteet ammattitaidolla Oulun seudulla. Pyydä maksuton tarjous.",
};

/*
 * Palvelut-sivu. Metadata on tässä server-komponentissa (SEO);
 * varsinainen, kaksikielinen sisältö on ServicesPage-komponentissa.
 */
export default function Page() {
  return <ServicesPage />;
}
