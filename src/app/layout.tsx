import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";

// Inter ladataan ja sidotaan --font-sans -muuttujaan (ks. tailwind.config.ts)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // PLACEHOLDER: korvaa asiakkaan tiedoilla (SEO)
  title: "Yrityksen Nimi — Luotettava palvelu",
  description:
    "Ammattitaitoista ja luotettavaa palvelua paikallisesti. Pyydä maksuton tarjous tänään.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fi" className={inter.variable}>
      <body>
        <Navbar />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
