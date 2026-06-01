import Link from "next/link";
import { site } from "@/data/site";

/*
 * Footer: yrityksen nimi, y-tunnus, linkit ja copyright.
 * Tiedot tulevat src/data/site.ts:stä.
 */
export default function Footer() {
  // PLACEHOLDER: kiinteä vuosi voidaan korvata dynaamisella tarvittaessa
  const year = 2026;

  return (
    <footer className="border-t border-border bg-surface">
      <div className="mx-auto max-w-content px-5 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {/* Yritystiedot */}
          <div>
            <p className="text-lg font-bold">{site.companyName}</p>
            {/* PLACEHOLDER: y-tunnus */}
            <p className="mt-2 text-sm text-muted">Y-tunnus: {site.businessId}</p>
          </div>

          {/* Linkit */}
          <nav className="flex flex-col gap-2">
            <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
              Sivut
            </p>
            {site.navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-muted transition-colors hover:text-text"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Yhteystiedot */}
          <div className="flex flex-col gap-2">
            <p className="mb-1 text-sm font-semibold uppercase tracking-wide text-muted">
              Yhteystiedot
            </p>
            {/* PLACEHOLDER: puhelin ja sähköposti */}
            <a
              href={`tel:${site.phone.replace(/\s/g, "")}`}
              className="text-sm text-muted transition-colors hover:text-text"
            >
              {site.phone}
            </a>
            <a
              href={`mailto:${site.email}`}
              className="text-sm text-muted transition-colors hover:text-text"
            >
              {site.email}
            </a>
          </div>
        </div>

        <div className="mt-10 border-t border-border pt-6 text-sm text-muted">
          © {year} {site.companyName}. Kaikki oikeudet pidätetään.
        </div>
      </div>
    </footer>
  );
}
