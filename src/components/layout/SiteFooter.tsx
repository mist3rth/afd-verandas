import Link from "next/link";
import { siege } from "@/content/agences";
import { menuiseriesSubItems, site, socialLinks, type SocialLink } from "@/content/site";
import { Logo } from "./Logo";
import { UniverseToggle } from "./UniverseToggle";

function SocialIcon({ id }: { id: SocialLink["id"] }) {
  switch (id) {
    case "facebook":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M13.5 21v-7.5h2.5l.4-3h-2.9V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.4-4 4.1v2.1H8v3h2.7V21h2.8z" />
        </svg>
      );
    case "instagram":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 stroke-current fill-none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="5" />
          <circle cx="12" cy="12" r="4" />
          <circle cx="17.5" cy="6.5" r="0.75" className="fill-current" stroke="none" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className="h-4 w-4 fill-current" aria-hidden="true">
          <path d="M6.5 8.5a1.8 1.8 0 1 1 0-3.6 1.8 1.8 0 0 1 0 3.6zM5 10h3v9.5H5V10zm5 0h2.8v1.3h.1c.4-.8 1.4-1.6 2.9-1.6 3.1 0 3.7 2 3.7 4.7v5.1h-3v-4.5c0-1.1 0-2.5-1.5-2.5s-1.8 1.2-1.8 2.4v4.6H10V10z" />
        </svg>
      );
  }
}

const socialBtnClass =
  "inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-300 transition-colors hover:border-brand hover:bg-brand hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

const showroomsLinks = [
  { label: "À propos", href: "/a-propos/" },
  { label: "Centre-Val de Loire", href: "/showrooms/agence/la-chatre/" },
  { label: "Auvergne", href: "/showrooms/agence/montlucon/" },
  { label: "Île-de-France", href: "/showrooms/agence/courtry/" },
  { label: "Rhône-Alpes", href: "/showrooms/agence/grenoble/" },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer
      id="footer-sav"
      className="border-t border-white/10 bg-[#0b0f17] text-slate-300"
    >
      <div className="w-full px-4 py-14 sm:px-[30px]">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
          {/* Colonne 1 : Marque & siège */}
          <div className="space-y-4">
            <Logo />
            <div className="space-y-1.5 text-sm leading-relaxed text-slate-400">
              <p className="font-bold text-white">{site.legalName}</p>
              <p>
                Concepteur, fabricant et installateur français depuis{" "}
                {site.foundingYear}.
              </p>
              <p>
                Siège &amp; Usine : {siege.rue}, {siege.codePostal} {siege.ville}.
              </p>
            </div>
            <div className="pt-1">
              <p className="sr-only">Suivez-nous sur les réseaux sociaux</p>
              <ul className="flex items-center gap-2.5">
                {socialLinks.map((item) => (
                  <li key={item.id}>
                    {item.href ? (
                      <a
                        href={item.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={item.label}
                        className={socialBtnClass}
                      >
                        <SocialIcon id={item.id} />
                      </a>
                    ) : (
                      <span
                        role="link"
                        aria-disabled="true"
                        aria-label={`${item.label} (bientôt disponible)`}
                        title={`${item.label} (bientôt disponible)`}
                        className={socialBtnClass}
                      >
                        <SocialIcon id={item.id} />
                      </span>
                    )}
                  </li>
                ))}
              </ul>
            </div>
            <div className="pt-1">
              <UniverseToggle />
            </div>
          </div>

          {/* Colonne 2 : Nos 10 gammes particuliers */}
          <div>
            <h2 className="mb-4 font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Nos 10 gammes particuliers
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/pergolas/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Pergolas Bioclimatiques
                </Link>
              </li>
              <li>
                <Link
                  href="/verandas/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Vérandas &amp; Extensions
                </Link>
              </li>
              {menuiseriesSubItems.map((item) => (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 3 : Nos 4 showrooms */}
          <div>
            <h2 className="mb-4 font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Nos 4 showrooms
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              {showroomsLinks.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Colonne 4 : Services */}
          <div>
            <h2 className="mb-4 font-display text-xs font-extrabold uppercase tracking-wider text-white">
              Services
            </h2>
            <ul className="space-y-2.5 text-sm text-slate-300">
              <li>
                <Link
                  href="/magazine/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Actualités &amp; Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/showrooms/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Service Après-Vente (SAV)
                </Link>
              </li>
              <li>
                <Link
                  href="/mentions-legales/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Mentions légales
                </Link>
                {" & "}
                <Link
                  href="/confidentialite/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  RGPD
                </Link>
              </li>
              <li>
                <Link
                  href="/recrutement/"
                  className="transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Recrutement
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} AFD (Aluminium Fabrication Diffusion) — Tous droits réservés.
          </p>
          <p>Fabrication Française • Garantie Décennale</p>
        </div>
      </div>
    </footer>
  );
}
