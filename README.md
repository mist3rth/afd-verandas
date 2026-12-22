# Site web — AFD Habitat (MVP Particuliers)

Plateforme Next.js (App Router, SSG, TypeScript strict, Tailwind CSS v4, shadcn/ui) pour l'univers Particuliers (**AFD Habitat**).

## Prérequis
- Node.js >= 20 (testé avec v24.13.1)
- npm

## Lancer la production en local

```powershell
cd "c:\projetPerso\afd-verandas\Site web"
npm install
npm run build
npm run start
```

Le site est ensuite accessible sur `http://localhost:3000`.

## Scripts utiles
- `npm run dev` : serveur de développement
- `npm run build` : build de production (génération statique SSG)
- `npm run start` : serveur de production local
- `npm run typecheck` : vérification TypeScript (`tsc --noEmit`)
- `npm run lint` : audit ESLint (`eslint .`)
- `npm test` : tests unitaires Vitest (routage des leads en 3 zones)

## Demandes de devis en local (mock)
Aucune donnée n'est envoyée vers Brevo ou un ERP externe : les soumissions valides sont enregistrées localement dans `data/leads.ndjson` (gitignoré).
