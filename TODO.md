# TODO — MVP AFD Habitat

Légende : `[ ]` à faire • `[~]` en cours • `[x]` terminé

## Phase 0 — Validation
- [x] Rédiger PRD.md, ARCHITECTURE.md, TODO.md
- [x] **Validation de l'architecture par l'utilisateur** (01/12/2026)

## Phase 1 — Socle (EPIC 1)
- [x] Initialiser Next.js (TS strict, App Router, `src/`, Tailwind v4, ESLint) dans `Site web/`
- [x] Composants UI accessibles style shadcn/ui (`button`, `card`, `badge`, `input`, `textarea`, `label`, `checkbox`, `accordion`, `sheet`)
- [x] Tokens de marque dans `globals.css` (`@theme`, mapping shadcn, `data-universe`)
- [x] Polices `next/font`, `cn()`, en-têtes de sécurité `next.config.ts`
- [x] Layout : SkipLink, UniverseSwitcher, SiteHeader + MobileNav (Sheet), SiteFooter (NAP 4 agences)
- [x] Lenis conditionnel (`prefers-reduced-motion`)

## Phase 2 — Contenus & pages (EPIC 2)
- [x] `content/` : agences, produits, FAQ, site
- [x] Visuels optimisés via `next/image` (AVIF/WebP) depuis `src/assets/images/`
- [x] Sections : Hero, TrustBar, ProductGrid, Steps, ShowroomsList, FaqSection, CtaBand, PageBanner
- [x] Pages : `/`, `/verandas/`, `/pergolas/`, `/realisations/`, `/showrooms/`, `/showrooms/[departement]/` (14 pages SEO), `/a-propos/`, `/magazine/` & `/magazine/[slug]/` (11 articles), `/recrutement/` & `/recrutement/[slug]/` (4 offres), `/pro/`, mentions légales, confidentialité, 404
- [x] Pages Menuiseries & Extérieurs (`/fenetres-baies-vitrees/`, `/portes-entree/`, `/volets-bso/`, `/portails-clotures/`, `/portes-de-garage/`, `/carports-sas-entree/`, `/garde-corps-escaliers/`, `/decors-metal/`)

## Phase 3 — Leads (EPIC 3 & 4)
- [x] `lib/leads` : schéma Zod, zones, `routeLead`, `FileLeadSink`
- [x] Tests Vitest du routage 3 zones (`6/6` passés)
- [x] Capture d'attribution (UTM / referrer / landing_page)
- [x] `QuoteForm` + Server Action + états accessibles

## Phase 4 — SEO & A11Y (EPIC 5)
- [x] Metadata par page, JSON-LD (Organization, LocalBusiness ×4, WebSite, Breadcrumb, FAQPage)
- [x] `sitemap.ts`, `robots.ts`

## Phase 5 — Vérification prod locale
- [x] `tsc --noEmit`, `npm run lint`, `npm test`
- [x] `npm run build` (toutes routes statiques `○`) + `npm run start`
- [ ] Test clavier complet + soumission formulaire (Playwright)
- [ ] Audit Lighthouse mobile (Perf ≥ 90, A11Y ≥ 95, SEO 100)
- [x] README de lancement

## Données à compléter (bloquant pour la vraie prod, pas pour le MVP local)
- [x] Adresses et téléphones des 4 agences
- [ ] Vérifier « Rue » vs « Chemin » du Poteau (Courtry) sur Google Business
- [ ] Horaires des 4 showrooms
- [ ] Déposer le logo (image) dans `public/images/logo-afd.png` ; vectorisation SVG à prévoir
- [ ] Remplacer les 4 fiches PDF provisoires restantes dans `public/pdf/` par les brochures finales (`pergolas`, `portes-de-garage`, `carports-sas-entree`, `garde-corps-escaliers` ; `brochure-verandas-afd.pdf`, `brochure-portes-entree-afd.pdf`, `brochure-portails-clotures-afd.pdf`, `brochure-fenetres-baies-vitrees-afd.pdf`, `brochure-volets-bso-afd.pdf` et `brochure-decors-metal-afd.pdf` sont déjà en version finale)
- [ ] Mentions légales (SIRET, hébergeur, directeur de publication)
- [ ] Passer NEXT_PUBLIC_ALLOW_INDEXING=true dans l'environnement d'hébergement lors de la mise en production officielle (verrou anti-indexation pré-prod actif par défaut)
