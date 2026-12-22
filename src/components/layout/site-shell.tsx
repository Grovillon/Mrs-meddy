import { Chrome } from "@/components/layout/chrome";
import { Providers } from "@/components/providers";
import { getContent, getSite } from "@/lib/content/read";
import { textsForBrowser } from "@/lib/content/texts";
import { siteConfig } from "@/lib/site-config";
import type { Place } from "@/lib/types";

/** A page of the site as visitors get it. */
export async function SiteShell({ children }: { children: React.ReactNode }) {
  const [{ place }, site, texts] = await Promise.all([getContent(), getSite(), textsForBrowser()]);
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(forGoogle(place)).replace(/</g, "\\u003c") }} />
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-5 focus:py-3 focus:text-cream"
      >
        Skip to content
      </a>
      <Providers site={site} texts={texts}>
        <Chrome>{children}</Chrome>
      </Providers>
    </>
  );
}

/** The same facts for search engines. What has been left empty is left out. */
const forGoogle = (place: Place) => ({
  "@context": "https://schema.org",
  "@type": "Restaurant",
  name: siteConfig.name,
  description: siteConfig.description,
  url: siteConfig.url,
  image: `${siteConfig.url}/mascot/mrs-meddy.png`,
  telephone: place.phone || undefined,
  email: place.email || undefined,
  servesCuisine: "Greek",
  priceRange: "££",
  address: {
    "@type": "PostalAddress",
    streetAddress: place.street || undefined,
    addressLocality: place.city || undefined,
    postalCode: place.postcode || undefined,
    addressCountry: "GB",
  },
  openingHoursSpecification: place.hours
    .filter(({ open, close }) => open && close)
    .map(({ day, open, close }) => ({ "@type": "OpeningHoursSpecification", dayOfWeek: day, opens: open, closes: close })),
  sameAs: [place.instagram, place.facebook, place.tiktok].filter(Boolean),
});
