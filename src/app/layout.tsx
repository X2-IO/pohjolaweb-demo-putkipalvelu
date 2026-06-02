import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Navbar from "@/components/sections/Navbar";
import Footer from "@/components/sections/Footer";
import { LanguageProvider } from "@/i18n/LanguageProvider";

// Inter ladataan ja sidotaan --font-sans -muuttujaan (ks. tailwind.config.ts)
const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  // DEMO (SEO): putkialan meta-tiedot. Oletuskieli suomi.
  title: "Oulun Putkimestarit — Putkityöt ammattitaidolla Oulun seudulla",
  description:
    "LVI- ja putkialan ammattilainen Oulun seudulla: käyttövesi, lämmitys, viemäröinti, putkiremontit ja päivystys. Sertifioidut asentajat ja KVV-työnjohto. Pyydä maksuton tarjous.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fi" className={inter.variable}>
      <body>
        {/* LanguageProvider tarjoaa FI/EN-kielenvaihdon koko sivustolle */}
        <LanguageProvider>
          <Navbar />
          <main>{children}</main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
