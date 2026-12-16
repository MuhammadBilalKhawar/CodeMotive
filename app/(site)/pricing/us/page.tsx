import { buildPackageIds, carePlanIds, customQuoteIds, pickPackages } from "@/data/pricing"
import { getPricing } from "@/lib/content"
import { PageHero } from "@/components/page-hero"
import { Section, SectionHeading } from "@/components/section"
import { PricingCard } from "@/components/pricing-card"
import { ExtraPrices } from "@/components/price"
import { CtaBand } from "@/components/cta-band"
import { JsonLd } from "@/components/json-ld"
import { usOfferCatalogJsonLd } from "@/lib/seo"
import { seoMetadata } from "@/lib/cms"

// US prices in dollars for every visitor. /pricing follows the market the
// visitor picks, so this page gives US searchers and AI crawlers a fixed
// USD page. Figures come from the live pricing data, like /pricing.

export const generateMetadata = () => seoMetadata("/pricing/us")

const crumbs = [
  { name: "Pricing", path: "/pricing" },
  { name: "US prices", path: "/pricing/us" },
]

export default async function UsPricingPage() {
  const { packages, settings } = await getPricing()

  return (
    <>
      <JsonLd data={usOfferCatalogJsonLd("/pricing/us", packages)} />
      <PageHero
        eyebrow="US pricing"
        title="Website prices for US businesses"
        intro="Prices in US dollars for websites, Shopify stores, integrations and care plans. The homepage mockup is free, and you get a fixed quote in dollars before any work starts."
        breadcrumbs={crumbs}
      />

      <Section>
        <SectionHeading eyebrow="Packages" title="Websites and" accent="online stores" />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6 pt-4">
          {pickPackages(packages, buildPackageIds).map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} currency="USD" />
          ))}
        </div>
        <div className="mt-10 gradient-border gradient-border-light rounded-3xl bg-white p-6 sm:p-7 space-y-2 text-sm text-charcoal/85 leading-relaxed">
          <ExtraPrices currency="USD" />
          <p>
            <strong className="text-forest">How payment works:</strong> {settings.paymentTerms.split}. Payments by{" "}
            {settings.paymentTerms.methods.USD}.
          </p>
          <p>The timeline starts once we have your deposit and your content (logo, photos, text).</p>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading
          eyebrow="Add-ons"
          title="Integrations and"
          accent="AI assistants"
          intro="Starting prices for a typical setup. The final price depends on your tools and workflow, and is fixed in a written quote before any work starts."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {pickPackages(packages, customQuoteIds).map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} currency="USD" />
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Care plans" title="Monthly hosting and" accent="maintenance" intro={settings.hostingNote} />
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 lg:gap-6">
          {pickPackages(packages, carePlanIds).map((pkg) => (
            <PricingCard key={pkg.id} pkg={pkg} currency="USD" />
          ))}
        </div>
      </Section>

      <CtaBand title="Not sure which plan fits?" text="Tell us about your business and we'll send a fixed quote in dollars." label="Get a free mockup" />
    </>
  )
}
