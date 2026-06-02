"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import type { ReactNode } from "react";

/*
 * Yhtenäinen painike, jossa hillitty hover-skaalaus (1.03).
 * - variant "primary"  -> korostusväri
 * - variant "secondary"-> ääriviiva
 * Toimii sekä linkkinä (href) että tavallisena painikkeena (onClick/type).
 */
type Variant = "primary" | "secondary";

const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-6 py-3 text-base font-semibold transition-colors focus-visible:outline-2 select-none";

const styles: Record<Variant, string> = {
  primary: "bg-primary text-white hover:bg-primary-hover",
  secondary:
    "border border-border bg-bg text-text hover:border-accent hover:text-accent-ink",
};

const hover = { scale: 1.03 };
const tap = { scale: 0.98 };
const transition = { type: "spring" as const, stiffness: 400, damping: 25 };

interface CommonProps {
  children: ReactNode;
  variant?: Variant;
  className?: string;
}

type ButtonAsLink = CommonProps & {
  href: string;
  onClick?: never;
  type?: never;
};

type ButtonAsButton = CommonProps & {
  href?: never;
  onClick?: () => void;
  type?: "button" | "submit";
};

export default function Button({
  children,
  variant = "primary",
  className = "",
  ...rest
}: ButtonAsLink | ButtonAsButton) {
  const classes = `${base} ${styles[variant]} ${className}`;

  if ("href" in rest && rest.href) {
    return (
      <motion.div
        className="inline-block"
        whileHover={hover}
        whileTap={tap}
        transition={transition}
      >
        <Link href={rest.href} className={classes}>
          {children}
        </Link>
      </motion.div>
    );
  }

  return (
    <motion.button
      type={rest.type ?? "button"}
      onClick={rest.onClick}
      className={classes}
      whileHover={hover}
      whileTap={tap}
      transition={transition}
    >
      {children}
    </motion.button>
  );
}
