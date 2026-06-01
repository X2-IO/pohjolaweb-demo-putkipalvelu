"use client";

import { motion, type Variants } from "framer-motion";
import type { ReactNode } from "react";

/*
 * Uudelleenkäytettävä fade-in-up -animaatio, joka laukeaa kun
 * elementti tulee näkyviin vieritettäessä. Hillitty ja ammattimainen:
 * pieni nousu + häivytys, ei pomppimista eikä tehosteita.
 *
 * Käyttö:
 *   <FadeIn>...</FadeIn>
 *   <FadeIn delay={0.1}>...</FadeIn>
 */
const variants: Variants = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

interface FadeInProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** HTML-elementti, jota käytetään (oletus: div) */
  as?: "div" | "section" | "li" | "article" | "header";
}

export default function FadeIn({
  children,
  className,
  delay = 0,
  as = "div",
}: FadeInProps) {
  const MotionTag = motion[as];

  return (
    <MotionTag
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, ease: "easeOut", delay }}
    >
      {children}
    </MotionTag>
  );
}
