# Bouwtotaalconcept — Website

Bouw- en onderhoudsbedrijf in Utrecht en omstreken.

## Tech stack

- **TanStack Start** (React 19 + SSR)
- **Nitro** (Vercel-deploy)
- **Tailwind CSS v4**
- **shadcn/ui** componenten
- **lucide-react** iconen
- **TypeScript**

## Lokaal starten

```bash
npm install
npm run dev
```

Site draait op `http://localhost:5173`.

## Build & deploy

Push naar GitHub `main` → Vercel deployt automatisch.

```bash
npm run build      # productie-build
npm run preview    # gebouwde versie bekijken
```

## SEO

Geconfigureerd voor regio Utrecht. Bevat:
- Meta-tags (title, description, keywords) op root- en homepage-niveau
- Open Graph + Twitter Card tags
- Canonical URL
- JSON-LD `GeneralContractor` schema met serviceregio's (Utrecht, Nieuwegein, Houten, Zeist, De Bilt, Maarssen, Vianen)
- Sitemap.xml (gegenereerd via server-route)
- robots.txt

Na live-gang: aanmelden bij Google Search Console en sitemap (`https://www.bouwtotaalconcept.nl/sitemap.xml`) indienen.

## Domein

Pas `https://www.bouwtotaalconcept.nl` aan als het domein anders wordt:
- `public/robots.txt`
- `src/routes/sitemap[.]xml.ts` (constante `BASE_URL`)
- `src/routes/__root.tsx` (og:url, canonical, JSON-LD)
- `src/routes/index.tsx` (og:url, canonical, JSON-LD)

## Teksten aanpassen

Vertalingen staan in `src/lib/i18n.tsx`. De homepage zelf gebruikt de `useI18n()` hook om strings op te halen.
