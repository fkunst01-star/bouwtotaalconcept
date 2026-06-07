import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Outlet,
  Link,
  createRootRouteWithContext,
  useRouter,
  HeadContent,
  Scripts,
} from "@tanstack/react-router";
import { useEffect, type ReactNode } from "react";

import appCss from "../styles.css?url";

function NotFoundComponent() {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-7xl font-bold text-foreground">404</h1>
        <h2 className="mt-4 text-xl font-semibold text-foreground">Pagina niet gevonden</h2>
        <p className="mt-2 text-sm text-muted-foreground">
          De pagina die u zoekt bestaat niet of is verplaatst.
        </p>
        <div className="mt-6">
          <Link
            to="/"
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Terug naar home
          </Link>
        </div>
      </div>
    </div>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    // Error logging hook (kept simple after Lovable detachment)
    if (typeof window !== "undefined") {
      console.error("Root error boundary:", error);
    }
  }, [error]);

  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-4">
      <div className="max-w-md text-center">
        <h1 className="text-xl font-semibold tracking-tight text-foreground">
          Deze pagina kon niet worden geladen
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Er ging iets mis aan onze kant. Probeer te vernieuwen of ga terug naar home.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <button
            onClick={() => {
              router.invalidate();
              reset();
            }}
            className="inline-flex items-center justify-center rounded-md bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Probeer opnieuw
          </button>
          <a
            href="/"
            className="inline-flex items-center justify-center rounded-md border border-input bg-background px-4 py-2 text-sm font-medium text-foreground transition-colors hover:bg-accent"
          >
            Terug naar home
          </a>
        </div>
      </div>
    </div>
  );
}

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  head: () => ({
    meta: [
      { charSet: "utf-8" },
      { name: "viewport", content: "width=device-width, initial-scale=1" },
      { title: "Bouwtotaalconcept — Uw bouw- en onderhoudsbedrijf in Utrecht en omstreken" },
      {
        name: "description",
        content:
          "Bouwtotaalconcept is uw partner voor totaalrenovaties, badkamers, keukens, aanbouwen en onderhoud in Utrecht en omstreken. Eén aanspreekpunt, vakmanschap en heldere afspraken.",
      },
      {
        name: "keywords",
        content:
          "bouwbedrijf Utrecht, totaalrenovatie, badkamer renovatie Utrecht, keuken plaatsen, aanbouw, verbouwing, klusbedrijf, onderhoud, timmerwerk, sanitair, water, elektra",
      },
      { name: "author", content: "Bouwtotaalconcept" },
      { name: "robots", content: "index, follow" },
      { name: "language", content: "Dutch" },
      { name: "geo.region", content: "NL-UT" },
      { name: "geo.placename", content: "Utrecht" },

      // Open Graph
      { property: "og:site_name", content: "Bouwtotaalconcept" },
      { property: "og:type", content: "website" },
      { property: "og:locale", content: "nl_NL" },
      { property: "og:title", content: "Bouwtotaalconcept — Bouw- en onderhoudsbedrijf in Utrecht" },
      {
        property: "og:description",
        content:
          "Totaalrenovaties, badkamers, keukens en aanbouwen in Utrecht en omstreken. Eén aanspreekpunt voor uw complete bouwproject.",
      },
      { property: "og:url", content: "https://www.bouwtotaalconcept.nl" },

      // Twitter / X
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Bouwtotaalconcept — Utrecht" },
      {
        name: "twitter:description",
        content:
          "Uw partner voor totaalrenovaties en onderhoud in Utrecht en omstreken.",
      },

      // Theme color
      { name: "theme-color", content: "#0a0a0a" },
    ],
    links: [
      { rel: "stylesheet", href: appCss },
      { rel: "canonical", href: "https://www.bouwtotaalconcept.nl/" },
      { rel: "icon", type: "image/svg+xml", href: "/favicon.svg" },
    ],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "GeneralContractor",
          name: "Bouwtotaalconcept",
          description:
            "Bouw- en onderhoudsbedrijf voor totaalrenovatie, badkamers, keukens, aanbouwen, timmerwerk en installatiewerk in Utrecht en omstreken.",
          url: "https://www.bouwtotaalconcept.nl",
          areaServed: [
            { "@type": "Place", name: "Utrecht" },
            { "@type": "Place", name: "Nieuwegein" },
            { "@type": "Place", name: "Houten" },
            { "@type": "Place", name: "Zeist" },
            { "@type": "Place", name: "De Bilt" },
            { "@type": "Place", name: "Maarssen" },
            { "@type": "Place", name: "Vianen" },
            { "@type": "Place", name: "Provincie Utrecht" },
          ],
          address: {
            "@type": "PostalAddress",
            addressCountry: "NL",
            addressRegion: "Utrecht",
          },
          priceRange: "€€",
          knowsAbout: [
            "Badkamerrenovatie",
            "Keuken plaatsen",
            "Aanbouw",
            "Tuinhuis",
            "Timmerwerk",
            "Schilderwerk",
            "Elektra",
            "Loodgieterswerk",
            "Vloeren leggen",
            "Sanitair",
            "Riolering",
            "Waterleiding",
            "Renovatie",
            "Onderhoud",
          ],
          inLanguage: ["nl-NL", "en"],
        }),
      },
    ],
  }),
  shellComponent: RootShell,
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootShell({ children }: { children: ReactNode }) {
  return (
    <html lang="nl">
      <head>
        <HeadContent />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Anton&family=Fraunces:opsz,wght@9..144,400;9..144,500;9..144,600&family=Inter:wght@400;500;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
        <Scripts />
      </body>
    </html>
  );
}

import { I18nProvider } from "@/lib/i18n";

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <I18nProvider>
        <Outlet />
      </I18nProvider>
    </QueryClientProvider>
  );
}
