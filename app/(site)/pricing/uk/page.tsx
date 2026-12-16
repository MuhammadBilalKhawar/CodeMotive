import { PageHero } from "@/components/page-hero"
import { UkPricingSections } from "@/components/uk-pricing"
import { CtaBand } from "@/components/cta-band"
import { JsonLd } from "@/components/json-ld"
import { ukOfferCatalogJsonLd } from "@/lib/seo"
import { seoMetadata } from "@/lib/cms"

// UK prices in pounds, rendered on the server for every visitor. /pricing
// picks a market in the browser, so its GBP cards never reach the page HTML
// that search engines and AI crawlers read. This page always has them.

export const generateMetadata = () => seoMetadata("/pricing/uk")

const crumbs = [
  { name: "Pricing", path: "/pricing" },
  { name: "UK prices", path: "/pricing/uk" },
]

export default function UkPricingPage() {
  return (
    <>
      <JsonLd data={ukOfferCatalogJsonLd("/pricing/uk")} />
      <PageHero
        eyebrow="UK pricing"
        title="Website prices for UK businesses"
        intro="Prices in pounds for websites, Shopify stores, integrations and care plans. The homepage mockup is free, and you pay nothing until you approve it."
        breadcrumbs={crumbs}
      />
      <UkPricingSections />
      <CtaBand title="Not sure which plan fits?" text="Tell us about your business and we'll send a fixed quote in pounds." label="Get a free mockup" />
    </>
  )
}
