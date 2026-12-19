import { describe, expect, it } from "vitest"
import { defaultPricing, pickPackages } from "@/data/pricing"
import { posts } from "@/data/blog"
import { marketPriceText, servicePriceText } from "@/lib/market-prices"

describe("market prices", () => {
  it("names every market in one sentence", () => {
    expect(marketPriceText({ gbp: 495, pkr: 40000, usd: 599 })).toBe("£495 in the UK, PKR 40,000 in Pakistan or $599 in the US and elsewhere")
    expect(marketPriceText({})).toBeNull()
  })

  it("quotes the lowest price per market for a service", () => {
    const text = servicePriceText("websites", pickPackages(defaultPricing.packages, ["starter", "business"]))
    expect(text).toContain("£495 in the UK")
    expect(text).toContain("$599 in the US")
  })

  it("marks monthly services", () => {
    const text = servicePriceText("care-plans", pickPackages(defaultPricing.packages, ["hosting", "care-basic", "care-plus"]))
    expect(text).toContain("/month")
  })
})

describe("guides", () => {
  it("publishes the UK physio and bakery guides", () => {
    for (const slug of ["physio-clinic-website-cost-uk", "take-cake-orders-online"]) {
      const post = posts.find((p) => p.slug === slug)
      expect(post?.published).toBe(true)
      expect(post!.title.length).toBeLessThanOrEqual(47)
      expect(post!.description.length).toBeLessThanOrEqual(155)
    }
  })
})
