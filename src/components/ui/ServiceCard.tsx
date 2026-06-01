"use client";

import { motion } from "framer-motion";
import type { LucideIcon } from "lucide-react";

/*
 * Palvelukortti: ikoni, otsikko ja kuvaus.
 * Hillitty hover-skaalaus (1.03) — ei tehosteita.
 */
interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
}

export default function ServiceCard({
  icon: Icon,
  title,
  description,
}: ServiceCardProps) {
  return (
    <motion.article
      whileHover={{ scale: 1.03 }}
      transition={{ type: "spring", stiffness: 400, damping: 25 }}
      className="h-full rounded-2xl border border-border bg-surface p-6 sm:p-8"
    >
      <div className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-accent-soft text-accent">
        <Icon size={24} aria-hidden />
      </div>
      <h3 className="text-xl font-semibold">{title}</h3>
      <p className="mt-3 leading-relaxed text-muted">{description}</p>
    </motion.article>
  );
}
