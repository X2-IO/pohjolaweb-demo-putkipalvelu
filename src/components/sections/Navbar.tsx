"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { site } from "@/data/site";
import Button from "@/components/ui/Button";

/*
 * Sticky-navigaatio. Selkeä ja yksinkertainen.
 * Logo on tekstipaikkamerkki — korvaa kuvalla tai asiakkaan nimellä.
 */
export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-border bg-bg/90 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-content items-center justify-between px-5 sm:px-6 lg:px-8">
        {/* PLACEHOLDER: korvaa logo asiakkaan logolla tai nimellä */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          {site.companyName}
        </Link>

        {/* Työpöytävalikko */}
        <div className="hidden items-center gap-8 md:flex">
          {site.navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-muted transition-colors hover:text-text"
            >
              {link.label}
            </Link>
          ))}
          <Button href="/yhteystiedot" className="px-4 py-2 text-sm">
            Pyydä tarjous
          </Button>
        </div>

        {/* Mobiilivalikon avaus */}
        <button
          type="button"
          className="md:hidden"
          aria-label={open ? "Sulje valikko" : "Avaa valikko"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {/* Mobiilivalikko */}
      {open && (
        <div className="border-t border-border bg-bg md:hidden">
          <div className="flex flex-col gap-1 px-5 py-4 sm:px-6">
            {site.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="rounded-md px-2 py-3 text-base font-medium text-muted transition-colors hover:bg-surface hover:text-text"
              >
                {link.label}
              </Link>
            ))}
            <Button
              href="/yhteystiedot"
              className="mt-2 w-full"
            >
              Pyydä tarjous
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
