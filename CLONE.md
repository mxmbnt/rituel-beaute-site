# Clone #8 — Rituel Beauté (design Éclat)

- **Design source** : https://eclat-template.framer.website/ (template achetée)
- **Contenu source** : https://ruth.digital-vision.fr/ (captures dans `site-cloner/captures/ruth*`)
- **Créé le** : 09/08/2026

> Le site tourne avec le **design et les images de la template Éclat**, et le **texte de Rituel Beauté**
> (institut de beauté à Roche la Molière, près de Saint-Étienne).
> Aucune photo du site Rituel Beauté n'a été reprise : seuls les textes ont été transposés.

## Structure
- `_capture/` — capture de la home : captures d'écran, design tokens, assets bruts (`report.html` = récap visuel)
- `_capture/pages/<slug>/` — même capture complète pour les 17 autres pages (`index.json` = résumé)
- `public/img/` — assets prêts pour le build (voir `contact.png` pour les identifier)
- `src/` — code du clone à construire (sections dans `src/sections/`)

## Pages capturées (18/18, sitemap complet)

| Slug | URL |
|---|---|
| `_capture/` (racine) | `/` |
| `about` | `/about` |
| `services` | `/services` |
| `prices` | `/prices` |
| `blog` | `/blog` |
| `contact` | `/contact` |
| `services-laser-hair-removal` | `/services/laser-hair-removal` |
| `services-injectables` | `/services/injectables` |
| `services-skin-treatments` | `/services/skin-treatments` |
| `services-nails` | `/services/nails` |
| `services-lashes-brows` | `/services/lashes-brows` |
| `blog-platinum-glow-facial` | `/blog/platinum-glow-facial` |
| `blog-why-skin-quality-is-the-new-anti-aging` | `/blog/why-skin-quality-is-the-new-anti-aging` |
| `blog-laser-hair-removal-what-to-expect-from-your-first-session` | `/blog/laser-hair-removal-what-to-expect-from-your-first-session` |
| `blog-the-art-of-natural-looking-injectables` | `/blog/the-art-of-natural-looking-injectables` |
| `legal-cookie-policy` | `/legal/cookie-policy` |
| `legal-terms-and-conditions` | `/legal/terms-and-conditions` |
| `legal-privacy-policy` | `/legal/privacy-policy` |

## Design system (voir `_capture/design-tokens.md`)
- Fond `#FFFFFF` · texte `#1F2021` · accent beige `#E2DBBE` · gris clair `#F9F9F9`
- Polices : **Figtree** (sans) + **Source Serif 4** (serif, titres) · `.woff2` récupérés dans les `assets/`
- Titres en graisse légère : 56/300, 40/300, 26/300 · corps 14-18/400
- Rayons : 12px (cartes), 50px et 100px (pills), 50% (ronds)

## Sections de la home
Nav → Hero (split, colonne droite = liste de catégories) → bandeau "Empower your skincare"
→ Bento (Seasonal Highlight + carte) → Services (5 cartes image/contenu, badge "Most Popular")
→ Skin Analysis (3 étapes, fond `#F9F9F9`) → Testimonials → Event → FAQ → Footer

## Démarrer
```bash
cd 8
npm install     # déjà fait
npm run dev     # http://localhost:5173
npm run build   # build de production dans dist/
```

## État : site reconstruit et fonctionnel

Stack : React 18 + Vite 6 + Tailwind v4 + react-router-dom.

### Arborescence du code
```
src/
├── main.jsx                 routeur (10 routes)
├── index.css                @font-face + design tokens @theme
├── data/
│   ├── site.js              contenu structuré (services, tarifs, blog, FAQ, équipe…)
│   └── content.json         corps des articles + pages légales, extraits des captures
├── components/
│   ├── ui.jsx               Container, Badge, Button, TextLink, Display, Stars, icônes
│   ├── Accordion.jsx        accordéon (+ → ×) utilisé par la FAQ et l'événement
│   ├── RichText.jsx         rendu des blocs de content.json
│   ├── Nav.jsx              nav flottante + menu mobile
│   ├── Footer.jsx           footer 4 colonnes
│   └── Layout.jsx           layout + ScrollToTop + PageHeader
├── sections/                Hero, Stats, Balance, Bento, ServicesList,
│                            SkinAnalysis, Testimonials, Event, Faq
└── pages/                   Home, About, Services, ServiceDetail, Prices,
                             Blog, BlogPost, Contact, Legal, NotFound
```

### Routes
`/` · `/prestations` · `/prestations/:slug` (massages, visage, epilations, ongles) ·
`/tarifs` · `/qui-suis-je` · `/contact` ·
`/legal/mentions-legales` · `/legal/politique-confidentialite` · `*` → 404

### Sections
Uniquement celles de la template Éclat, dans le même ordre sur l'accueil :
`Hero` → `Stats` → `Balance` → `Bento` → `ServicesList` → `SkinAnalysis` → `Testimonials`
→ `Event` → `Faq`. Aucune section n'a été ajoutée.

### Assets
- `public/img/` — 19 images nommées (hero, service-*, team-*, blog-*, clinic, founder, event-soirée)
- `public/fonts/` — Figtree + Source Serif 4 (romain + italique), servies en local

### Points à personnaliser
1. Le formulaire de `/contact` est une démo sans backend (`Contact.jsx`), à brancher sur un service d'e-mail.
2. `brand.booking` dans `src/data/site.js` pointe vers `planity.com` en générique : à remplacer par
   l'URL Planity réelle de l'institut.
3. Le SIRET est absent des mentions légales (déjà `[Numéro SIRET]` sur le site source).
4. Quelques durées d'épilation et d'onglerie n'apparaissaient pas dans la capture (masquées par les
   onglets actifs) et ont été alignées sur les prestations voisines : à revérifier.
5. **Images** : ce sont celles de la template Éclat. Elles illustrent des soins esthétiques qui ne
   correspondent pas tous aux prestations de Rituel Beauté (pas de photo de massage, par exemple).
   À remplacer par les photos réelles de l'institut avant mise en ligne.
