# PRD — Site AFD Habitat (MVP Univers Particuliers)

**Version :** 0.1 (à valider) • **Date :** 01/12/2026 • **Statut :** 🟠 En attente de validation
**Sources :** `README.md`, `DOSSIER_STRATEGIQUE_AFD_VERANDAS.md`, `PERSONAS_ET_MESSAGES_CLES_AFD.md`, `REFONTE_FICHES_GOOGLE_BUSINESS_AFD.md`, `BRIEF_TECHNIQUE_BACKEND_ET_AUTOMATISATIONS_AFD.md`

---

## 1. Objectif

Livrer en **production locale** (`next build && next start`) le socle du futur `www.afd-verandas.com`, limité à l'**univers Particuliers (AFD Habitat)**. Il sert de base au Design System réutilisé ensuite par l'univers Pro.

**Indicateurs de réussite (mesurés en local, Lighthouse mobile) :**

| Indicateur | Cible |
| :--- | :--- |
| Performance | ≥ 90 |
| Accessibilité | ≥ 95 (WCAG 2.2 AA) |
| SEO | 100 |
| LCP / CLS | < 2,5 s / < 0,1 |
| JS client sur la Home | < 100 Ko gzip (hors framework) |

## 2. Cibles (rappel des personas)

* **P1 — Couple « Agrandissement 4 Saisons »** → Vérandas / extensions.
* **P2 — « Pergola & Pool House »** → Pergolas bioclimatiques.
* **P3 — Rénovateur** → Menuiseries, portails, carports (présentés dans la Home ; pas de pages dédiées dans ce MVP).

## 3. Périmètre fonctionnel (Epics & Stories)

### EPIC 1 — Socle & Design System
* **S1.1** Tokens de marque (Rouge AFD `#95131b`, Orange `#ee6119`, Pierre `#FAF8F5`, Anthracite `#0F172A`) en variables CSS Tailwind v4 / shadcn.
* **S1.2** Composants UI shadcn/ui personnalisés : Button, Card, Input, Select, Textarea, Checkbox, Accordion, Sheet (menu mobile), Badge.
* **S1.3** Layout global : **sélecteur d'univers** en haut de page (Particuliers actif ; « Pro » renvoie vers une page d'attente `/pro/` en `noindex`), header avec navigation, footer NAP des 4 agences, lien d'évitement (« Aller au contenu »).
* **S1.4** Smooth scroll Lenis **désactivé** si `prefers-reduced-motion: reduce`.

### EPIC 2 — Pages
| Route | Contenu clé | H1 (proposition) |
| :--- | :--- | :--- |
| `/` | Hero locomotive (Vérandas + Pergolas), 6 gammes, preuves (1993, zéro sous-traitance, RGE/Qualibat/Qualicoat), 4 étapes, showrooms, FAQ générique, CTA devis | Vérandas & pergolas fabriquées en France depuis 1993 |
| `/verandas/` | Bénéfices (+20 à +40 m², RE2020), types (toiture plate, verrière, d'angle), démarches mairie, FAQ technique, CTA | Vérandas aluminium sur-mesure 4 saisons |
| `/pergolas/` | Bioclimatique lames orientables, stores ZIP, capteurs, LED, Pool House, tenue neige/vent, FAQ, CTA | Pergolas bioclimatiques aluminium sur-mesure |
| `/fenetres-baies-vitrees/` | Multi-matériaux (Alu, Bois, PVC, Acier), isolation RGE, clair de vitrage, FAQ, CTA | Fenêtres & baies vitrées sur-mesure |
| `/portes-entree/` | Sécurité 5 points, panneau isolant, design alu sur-mesure, FAQ, CTA | Portes d'entrée aluminium sur-mesure |
| `/volets-bso/` | Volets roulants, BSO lames orientables, confort d'été, motorisation, FAQ, CTA | Volets roulants & brise-soleil orientables (BSO) |
| `/portails-clotures/` | Coulissants/battants, motorisation, thermolaquage Qualicoat, clôtures assorties, FAQ, CTA | Portails & clôtures aluminium sur-mesure |
| `/portes-de-garage/` | Sectionnelles isolées, motorisées, sécurité anti-effraction, FAQ, CTA | Portes de garage sectionnelles motorisées |
| `/carports-sas-entree/` | Carports 1 ou 2 véhicules, sas d'entrée abrité lumineux, toiture plate, décors métal, FAQ, CTA | Carports aluminium & sas d'entrée sur-mesure |
| `/garde-corps-escaliers/` | Escaliers & garde-corps (verre tout vitré sans armature apparente, inox, alu, fer, câble, bois), 4 espaces, CCH art. R.134-59 & NF P01-012/013, FAQ, CTA | Escaliers & garde-corps sur-mesure |
| `/decors-metal/` | Décors découpés au laser sur tôle aluminium ou acier (jusqu'à 4 mm, 1500 × 3000 mm, +45 motifs) pour portails, garde-corps et brise-vue, FAQ, CTA | Décors découpés sur métal sur-mesure |
| `/realisations/` | Galerie de chantiers filtrable par catégorie (Vérandas, Pergolas, Menuiseries, Portails & Extérieurs) | Nos réalisations sur-mesure |
| `/showrooms/` | 4 agences : adresse, téléphone, liens vers les 14 pages départements, horaires (`[À compléter]`) | Nos 4 showrooms AFD |
| `/showrooms/[departement]/` | 14 pages SEO locales (36, 18, 23, 87, 03, 63, 77, 60, 02, 10, 38, 26, 69, 73) rattachées aux 4 agences | Fabricant de véranda, pergola & menuiserie {département} |
| `/a-propos/` | Histoire depuis 1993, usine La Châtre, 4 agences, équipes salariées, pôles Habitat & Pro | À propos d'AFD — Fabricant français depuis 1993 |
| `/magazine/` | Blog & Actualités AFD : onglet Actualités AFD + 4 thèmes clients (Démarches & Budget, Confort & Isolation, Vérandas & Pergolas, Rénovation & Sécurité) | Actualités & Blog AFD |
| `/magazine/[slug]/` | 11 articles dédiés en SSG + JSON-LD `Article` + lien vers la gamme associée | Titre de l'article |
| `/recrutement/` | Marque employeur (CDI, zéro sous-traitance), 3 postes ouverts et candidature directe | Recrutement — Rejoignez nos équipes salariées |
| `/demande-de-devis/` | Formulaire devis B2C (EPIC 3) | Demande de devis gratuit |
| `/mentions-legales/` & `/confidentialite/` | Mentions légales + politique RGPD | — |
| `/pro/` | Page d'attente « Espace Pro bientôt disponible » + contact BE (`noindex`) | — |
| `not-found` | 404 CRO : aiguillage Particuliers / Pro, gammes, showrooms, devis | Page introuvable |

### EPIC 3 — Formulaire de devis & leads (mock)
* **S3.1** Champs B2C du brief : `prenom`, `nom`, `email`, `telephone`, `code_postal`, `ville`, `type_projet`, `ampleur_estimee`, `message`, `consent_rgpd`.
* **S3.2** Validation Zod partagée client/serveur ; messages d'erreur accessibles (`aria-describedby`, focus sur le 1er champ en erreur). **Jamais de blocage par code postal côté front.**
* **S3.3** Anti-spam : honeypot + délai minimal de saisie.
* **S3.4** **Routage 3 zones** côté serveur (Server Action) :
  * 🟢 VERTE : `36,18,23,87`→La Châtre • `03,63`→Montluçon • `77,60,02,10`→Courtry • `38,26,69,73`→Grenoble.
  * 🟠 GRISE : `45,37,86,58,42,01,74,91,93,94,95,51` → tag selon ampleur (gros projet = `[ZONE GRISE - RENTABILITÉ À VALIDER]`, petit = `[HORS ZONE - PETIT CHANTIER]`).
  * 🔴 HORS_ZONE : refus poli, sauf > 35 m² → `[EXCEPTIONNEL HORS ZONE]`.
* **S3.5** **Mock Brevo/ERP** : le lead (payload typé + zone + agence + tags) est journalisé côté serveur et ajouté à `data/leads.ndjson` (gitignoré). Interface `LeadSink` prête pour brancher Brevo plus tard.
* **S3.6** Message de confirmation adapté à la zone (annoncé via `aria-live`).

### EPIC 4 — Tracking d'attribution
* **S4.1** Script léger dans le layout : capture au 1er hit des `utm_*`, `document.referrer` (classé `google_seo`, `bing_seo`, `direct`, `referral`…) et `landing_page` en `sessionStorage`.
* **S4.2** Injection en champs cachés dans le formulaire.

### EPIC 5 — SEO & A11Y
* **S5.1** Metadata API Next.js (title, description, canonical, Open Graph) par page ; `og:site_name` = « AFD Habitat — Vérandas & Menuiseries ».
* **S5.2** JSON-LD : `Organization` + 4 `HomeAndConstructionBusiness` (LocalBusiness), `WebSite`, `BreadcrumbList`, `FAQPage` sur les pages avec FAQ.
* **S5.3** `sitemap.xml`, `robots.txt` générés.
* **S5.4** Hiérarchie Hn stricte (1 seul H1), HTML5 sémantique, navigation clavier complète, focus visible, contrastes AA.
* **S5.5** Images en AVIF/WebP via `next/image`, hero `priority`, dimensions explicites (CLS).

## 4. Hors périmètre MVP
Univers Pro complet, `/magazine/`, `/recrutement/`, 14 pages départements, pages Menuiseries/Portails/Carports, intégration Brevo/ERP réelle, upload CCTP, analytics tiers, bandeau cookies (aucun cookie/traceur tiers dans ce MVP), déploiement Vercel.

## 5. Contraintes & règles éditoriales
* Rendu **SSG** (toutes les pages statiques) ; seule la soumission du formulaire s'exécute côté serveur. **Aucun rendu CSR pur.**
* Vocabulaire : « équipes salariées » (jamais « compagnons ») ; **aucun prix ni configurateur promis**.
* Données `[À compléter]` (adresses La Châtre / Montluçon / Grenoble, horaires, téléphone Montluçon) affichées comme telles et centralisées dans un seul fichier de données.
* Visuels : `bg_hero_afd_habitat.jpg`, `bg_particuliers.jpg` du dossier racine + visuels générés si besoin (marqués comme illustrations).

## 6. Décisions validées (01/12/2026)
1. **Logo :** pas de SVG, uniquement une image bitmap → logotype texte provisoire dans le composant `Logo` ; l'image sera intégrée via `next/image` dès dépôt dans `public/images/logo-afd.png`.
2. **Polices :** Inter (corps) + Manrope (titres), auto-hébergées via `next/font` (révisables).
3. **Eldo :** note 4,6/5 affichable.
4. **Coordonnées (NAP, source : site actuel) :**

| Agence | Adresse | Téléphone | E-mail |
| :--- | :--- | :--- | :--- |
| AFD La Châtre (siège & usine) | Z.A. Belle Place – Route de Guéret, 36400 La Châtre | 02 54 48 41 80 | lachatre@afd-verandas.com |
| AFD Montluçon | Z.I. Pasquis – 48 Rue Jules Bournet, 03100 Montluçon | 04 70 05 58 09 | montlucon@afd-verandas.com |
| AFD Île-de-France | 1 Rue du Poteau, 77181 Courtry | 01 64 21 58 19 | courtry@afd-verandas.com |
| AFD Grenoble | 8 rue Paul Valérien Perrin – Z.I. La Tuilerie, 38170 Seyssinet-Pariset | 04 76 15 31 17 | grenoble@afd-verandas.com |

> ⚠️ **Incohérence NAP :** le dossier Google Business indique « 1 **Chemin** du Poteau » pour Courtry, le site actuel « 1 **Rue** du Poteau ». Le site retient « Rue » ; à vérifier sur la fiche Google. Horaires des showrooms : toujours `[À compléter]`.
