import { formatPrice, type PricingPackage } from "@/data/pricing"
import { formatGbp, ukOfferFor, ukServices } from "@/data/pricing-uk"

// "From" prices for every market in one sentence, for page HTML that is the
// same for every visitor (search engines and AI tools read it as it is).
// GBP comes from the UK price list, PKR and USD from the live pricing data.

type Amounts = { gbp?: number; pkr?: number | null; usd?: number | null; monthly?: boolean }

export function marketPriceText({ gbp, pkr, usd, monthly }: Amounts) {
  const per = monthly ? "/month" : ""
  const parts = [
    gbp != null && `${formatGbp(gbp)}${per} in the UK`,
    pkr != null && `${formatPrice(pkr, "PKR")}${per} in Pakistan`,
    usd != null && `${formatPrice(usd, "USD")}${per} in the US and elsewhere`,
  ].filter((part): part is string => Boolean(part))
  if (parts.length === 0) return null
  if (parts.length === 1) return parts[0]
  return `${parts.slice(0, -1).join(", ")} or ${parts[parts.length - 1]}`
}

// One package, with the UK plan that matches it (or `ukPlanId` when it differs).
export function packagePriceText(pkg: PricingPackage | undefined, ukPlanId: string) {
  const uk = ukOfferFor(ukPlanId)
  return marketPriceText({ gbp: uk?.from, pkr: pkg?.priceFrom.PKR, usd: pkg?.priceFrom.USD })
}

// The lowest price of a service's packages in each market.
export function servicePriceText(slug: string, pkgs: PricingPackage[]) {
  const lowest = (currency: "PKR" | "USD") => {
    const amounts = pkgs.map((p) => p.priceFrom[currency]).filter((a): a is number => a !== null)
    return amounts.length ? Math.min(...amounts) : null
  }
  const uk = ukServices[slug]
  const monthly = pkgs.length > 0 && pkgs.every((p) => p.unit === "monthly")
  return marketPriceText({ gbp: uk?.from, pkr: lowest("PKR"), usd: lowest("USD"), monthly })
}
