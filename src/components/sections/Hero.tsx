"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { useLang } from "@/i18n/LanguageProvider";
import Button from "@/components/ui/Button";

/*
 * Hero-osio: iso otsikko, alaotsikko ja kaksi CTA-painiketta.
 * Oikealla aito kuva (next/image).
 */
const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.12 } },
};

const item = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" } },
};

export default function Hero() {
  const { t } = useLang();

  return (
    <section className="bg-bg">
      <div className="mx-auto grid max-w-content items-center gap-12 px-5 py-16 sm:px-6 sm:py-20 lg:grid-cols-2 lg:px-8 lg:py-28">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={container}
        >
          <motion.h1
            variants={item}
            className="text-4xl font-bold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            {t.hero.title}
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-lg leading-relaxed text-muted"
          >
            {t.hero.subtitle}
          </motion.p>

          <motion.div
            variants={item}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <Button href="/yhteystiedot">{t.hero.ctaPrimary}</Button>
            <Button href="/palvelut" variant="secondary">
              {t.hero.ctaSecondary}
            </Button>
          </motion.div>
        </motion.div>

        {/* Hero-kuva (real photo — swap if needed) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-border bg-surface shadow-sm"
        >
          <Image
            src="https://images.unsplash.com/photo-1769376695235-d3253548a5d7?q=80&w=1400&auto=format"
            alt={t.hero.imageAlt}
            fill
            priority
            sizes="(max-width: 1024px) 90vw, 560px"
            className="object-cover"
          />
        </motion.div>
      </div>
    </section>
  );
}
