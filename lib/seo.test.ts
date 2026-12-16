import { describe, expect, it } from "vitest"
import { defaultPricing } from "@/data/pricing"
import { industries } from "@/data/industries"
import { ukCarePlans, ukExtras, ukOfferFor, ukPlans } from "@/data/pricing-uk"
import { extraAudiences } from "@/lib/cms/defaults"
import { areaServed, serviceJsonLd, ukOfferCatalogJsonLd, usOfferCatalogJsonLd } from "@/lib/seo"

type Offer = { priceSpecification: { minPrice: number; priceCurrency: string } }

describe("UK signals in structured data", () => {
  it("names the UK and the US in areaServed", () => {
    expect(areaServed).toContain("United Kingdom")
    expect(areaServed).toContain("United States")
  })

  it("lists every USD price in the US pricing catalog", () => {
    const withUsd = defaultPricing.packages.filter((p) => p.priceFrom.USD !== null)
    const items = usOfferCatalogJsonLd("/pricing/us", defaultPricing.packages).itemListElement as Offer[]
    expect(items.map((o) => o.priceSpecification.minPrice)).toEqual(withUsd.map((p) => p.priceFrom.USD))
    expect(items.every((o) => o.priceSpecification.priceCurrency === "USD")).toBe(true)
  })

  it("adds a GBP offer next to PKR and USD when a UK plan matches", () => {
    const business = defaultPricing.packages.filter((p) => p.id === "business")
    const json = serviceJsonLd({ name: "Websites", description: "", path: "/services/websites", packages: business })
    const prices = (json.offers as Offer[]).map((o) => `${o.priceSpecification.priceCurrency} ${o.priceSpecification.minPrice}`)
    expect(prices).toContain(`GBP ${ukOfferFor("business")!.from}`)
    expect(prices.some((p) => p.startsWith("PKR"))).toBe(true)
    expect(prices.some((p) => p.startsWith("USD"))).toBe(true)
  })

  it("lists every UK offer in the UK pricing catalog", () => {
    const items = ukOfferCatalogJsonLd("/pricing/uk").itemListElement as Offer[]
    expect(items.map((o) => o.priceSpecification.minPrice)).toEqual([...ukPlans, ...ukExtras, ...ukCarePlans].map((o) => o.from))
    expect(items.every((o) => o.priceSpecification.priceCurrency === "GBP")).toBe(true)
  })
})

describe("industry pages", () => {
  it("has a physiotherapy page with a UK price in its FAQ", () => {
    const physio = industries.find((i) => i.slug === "physiotherapy")
    expect(physio).toBeDefined()
    expect(physio!.faqs.map((f) => f.answer).join(" ")).toContain(`£${ukOfferFor("business")!.from}`)
    expect(physio!.metaTitle.length).toBeLessThanOrEqual(47)
    expect(physio!.metaDescription.length).toBeLessThanOrEqual(155)
  })

  it("quotes US prices on the physio and bakery pages", () => {
    const usd = (id: string) => `$${defaultPricing.packages.find((p) => p.id === id)!.priceFrom.USD!.toLocaleString("en-US")}`
    const answers = (slug: string) => industries.find((i) => i.slug === slug)!.faqs.map((f) => f.answer).join(" ")
    expect(answers("physiotherapy")).toContain(usd("business"))
    expect(answers("bakeries")).toContain(usd("starter"))
  })

  it("has a bakeries page priced on the UK online ordering plan", () => {
    const bakery = industries.find((i) => i.slug === "bakeries")
    expect(bakery).toBeDefined()
    expect(bakery!.ukPlanId).toBe("ordering")
    expect(bakery!.faqs.map((f) => f.answer).join(" ")).toContain(`£${ukOfferFor("ordering")!.from}`)
    expect(bakery!.metaTitle.length).toBeLessThanOrEqual(47)
    expect(bakery!.metaDescription.length).toBeLessThanOrEqual(155)
  })

  it("links the extra homepage cards to real industry pages", () => {
    for (const card of extraAudiences) {
      expect(industries.map((i) => `/industries/${i.slug}`)).toContain(card.href)
    }
  })
})
