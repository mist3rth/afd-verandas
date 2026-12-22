# ARCHITECTURE — Site AFD Habitat (MVP)

**Version :** 0.1 (à valider) • **Référence :** [PRD.md](./PRD.md)

---

## 1. Stack

| Couche | Choix | Justification |
| :--- | :--- | :--- |
| Framework | **Next.js (dernière stable) — App Router** | SSG natif, Metadata API, Server Actions, `next/image` (AVIF/WebP) |
| Langage | **TypeScript strict** (`strict`, `noUncheckedIndexedAccess`, zéro `any`) | Règle projet |
| Style | **Tailwind CSS v4** (config CSS-first, `@theme`) | Règle projet |
| Composants | **shadcn/ui** (Radix UI, code copié dans `components/ui`) | Accessibilité Radix, design system maîtrisé |
| Validation | **Zod** (schéma partagé client/serveur) | Une seule source de vérité |
| Formulaire | `useActionState` + Server Action (amélioration progressive : fonctionne sans JS) | Zéro dépendance lourde |
| Scroll | **Lenis** (chargé dynamiquement, inactif si `prefers-reduced-motion`) | Pense-bête README |
| Icônes | `lucide-react` (tree-shaké) | Léger |
| Polices | `next/font` auto-hébergées | Zéro requête tierce, CLS 0 |
| Qualité | ESLint (config Next), Prettier, `tsc --noEmit`, Vitest (logique de routage) | Fiabilité du routage leads |
| Gestionnaire | **npm** (Node 24 présent) | Disponible localement |

## 2. Stratégie de rendu

```mermaid
flowchart LR
    B["next build"] --> S["Pages SSG (HTML statique)"]
    S --> N["next start (prod locale :3000)"]
    U["Visiteur"] --> N
    U -- "POST formulaire" --> A["Server Action submitLead"]
    A --> V["Validation Zod + anti-spam"]
    V --> R["routeLead() 3 zones"]
    R --> K["LeadSink (mock)"]
    K --> L["console + data/leads.ndjson"]
```

* Toutes les routes sont **statiques** (`○` dans le rapport de build). Composants serveur par défaut ; `"use client"` uniquement pour : sélecteur menu mobile (Sheet), formulaire, capture d'attribution, Lenis.

## 3. Arborescence

```
Site web/
├── PRD.md · ARCHITECTURE.md · TODO.md · README.md
├── public/images/            # visuels optimisés (sources JPG → AVIF/WebP par next/image)
├── data/leads.ndjson         # mock des leads (gitignoré)
└── src/
    ├── app/
    │   ├── layout.tsx        # html lang="fr", polices, header/footer, JSON-LD Organization, AttributionCapture
    │   ├── page.tsx          # Home
    │   ├── verandas/page.tsx
    │   ├── pergolas/page.tsx
    │   ├── garde-corps-escaliers/page.tsx · decors-metal/page.tsx
    │   ├── showrooms/page.tsx
    │   ├── demande-de-devis/{page.tsx, actions.ts}
    │   ├── mentions-legales/page.tsx · confidentialite/page.tsx · pro/page.tsx
    │   ├── recrutement/{page.tsx, [slug]/page.tsx}
    │   ├── not-found.tsx
    │   ├── sitemap.ts · robots.ts
    │   └── globals.css       # Tailwind v4 + tokens @theme
    ├── components/
    │   ├── ui/               # shadcn (button, card, input, select, textarea, checkbox, accordion, sheet, badge, label)
    │   ├── layout/           # UniverseSwitcher, SiteHeader, MobileNav, SiteFooter, SkipLink
    │   ├── sections/         # Hero, ProductGrid, TrustBar, Steps, ShowroomsList, FaqSection, CtaBand
    │   ├── forms/QuoteForm.tsx
    │   └── seo/JsonLd.tsx
    ├── content/              # données typées : agences.ts, produits.ts, faq.ts, site.ts, recrutement.ts
    ├── lib/
    │   ├── leads/{schema.ts, zones.ts, route-lead.ts, sink.ts}
    │   ├── attribution.ts    # classification referrer + lecture sessionStorage
    │   ├── seo.ts            # helpers metadata + builders JSON-LD
    │   └── utils.ts          # cn()
    └── hooks/{useAttribution.ts, useReducedMotion.ts}
```

## 4. Design System (tokens)

| Token | Valeur | Usage |
| :--- | :--- | :--- |
| `--color-brand` | `#95131b` | CTA principal, accents (texte blanc : contraste 9,4:1 ✅) |
| `--color-accent` | `#ee6119` | Accents décoratifs uniquement (contraste insuffisant pour texte blanc en petit corps) |
| `--color-surface` | `#FAF8F5` | Fond Particuliers |
| `--color-ink` | `#0F172A` | Texte principal / futur thème Pro |
| `--color-muted` | `#475569` | Texte secondaire (7,2:1 sur surface ✅) |
| `--color-border` | `#E2E8F0` | Bordures |
| Rayon / ombres | `0.75rem` / ombres douces | Cards |

Les tokens sont mappés sur les variables shadcn (`--primary`, `--background`, …) pour que la déclinaison **Pro** se fasse par un simple attribut `data-universe="pro"` sur `<html>`.

## 5. Domaine « Leads »

* `schema.ts` : `QuoteSchema` (Zod) → type `QuoteInput` ; `Attribution` (utm_*, referrer, landing_page).
* `zones.ts` : tables `GREEN_ZONES: Record<Dept, AgenceId>`, `GREY_ZONES: Set<Dept>` ; extraction département depuis CP (gestion Corse `20` → `2A/2B`, DOM `97x`).
* `route-lead.ts` : fonction **pure** `routeLead(input) → { zone, agence?, tags[], pushErp, reply }` — testée unitairement (Vitest).
* `sink.ts` : interface `LeadSink { send(lead): Promise<void> }` + implémentation `FileLeadSink` (NDJSON + log). Brevo/ERP = futures implémentations, sans toucher au formulaire.
* Server Action : validation → honeypot/délai → `routeLead` → `sink.send` → état retour typé (`success | error` + erreurs par champ).

## 6. SEO technique
* `metadataBase` = `https://www.afd-verandas.com` ; canonical par page ; `/pro/` et `/demande-de-devis/` (confirmation) gérés selon PRD.
* JSON-LD injecté par composant serveur `<JsonLd>` (pas de script client).
* `sitemap.ts` / `robots.ts` générés au build.

## 7. Sécurité
* En-têtes via `next.config.ts` : `Content-Security-Policy` (sans `unsafe-eval`), `X-Content-Type-Options`, `Referrer-Policy: strict-origin-when-cross-origin`, `Permissions-Policy`, `X-Frame-Options: DENY`.
* Aucune donnée personnelle dans les logs hors fichier mock local (gitignoré).

## 8. Exécution locale
```powershell
cd "c:\projetPerso\afd-verandas\Site web"
npm install
npm run build   # build de production (SSG)
npm run start   # http://localhost:3000
```
> Le serveur doit être lancé **hors sandbox** pour être accessible depuis votre navigateur.

## 9. Outils agent mobilisés
* **MCP shadcn-ui** (composants/démos), **context7** / **next-devtools** (docs Next.js à jour), **Stitch** (optionnel : maquette de référence de la Home à partir de la charte), **lighthouse** (audit final), **playwright** (tests clavier & captures).
* Skills : `nextjs-best-practices`, `shadcn`, `tailwind-patterns`, `wcag-audit-patterns`.

## 10. Décisions à valider
1. Next.js + Tailwind v4 + shadcn/ui + Server Actions (pas d'API REST séparée pour le MVP).
2. Mock leads en fichier NDJSON local.
3. Thème Pro préparé par `data-universe` mais non développé.
