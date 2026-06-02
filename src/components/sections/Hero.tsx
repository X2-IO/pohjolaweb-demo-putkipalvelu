"use client";

import { motion } from "framer-motion";
import { useLang } from "@/i18n/LanguageProvider";
import Button from "@/components/ui/Button";

/*
 * Hero-osio: iso otsikko, alaotsikko ja kaksi CTA-painiketta.
 * Oikealla värilaatikko kuvan paikkamerkkinä (ei kuvia pohjassa).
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

        {/* Kuvan paikkamerkki — värilaatikko (DEMO: korvaa kuvalla, esim. next/image) */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut", delay: 0.2 }}
          className="flex aspect-[4/3] items-center justify-center rounded-2xl bg-accent-soft"
        >
          <span className="text-sm font-medium text-accent-ink">
            {t.hero.imageLabel}
          </span>
        </motion.div>
      </div>
    </section>
  );
}
