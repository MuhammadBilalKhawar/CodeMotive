import { siteConfig } from "@/config/site"
import { findPackage, formatDelivery, formatPrice, pickPackages } from "@/data/pricing"
import { packagePriceText } from "@/lib/market-prices"
import { ukPricingLines } from "@/data/pricing-uk"
import { visibleProjects } from "@/data/projects"
import { getPricing, getProjects } from "@/lib/content"
import { getAiSettings, getFaqs, getIndustries, getPublishedPosts, getServices, getSite } from "@/lib/cms"
import { absoluteUrl } from "@/lib/seo"
import type { PricingPackage } from "@/lib/content-schema"

// /llms.txt: a plain summary for AI assistants, built from the same data as
// the site, so prices and services never contradict the pages. Static, and
// refreshed when prices or projects are saved in the admin.
export const dynamic = "force-static"

const price = (pkg: PricingPackage) => {
  const per = pkg.unit === "monthly" ? "/month" : ""
  const parts = (["PKR", "USD"] as const).filter((c) => pkg.priceFrom[c] !== null).map((c) => `${formatPrice(pkg.priceFrom[c]!, c)}${per}`)
  return parts.length ? `from ${parts.join(" / ")}` : "custom quote"
}

export async function GET() {
  const [{ packages, settings }, projects, site, services, industries, posts, ai, faqs] = await Promise.all([
    getPricing(),
    getProjects(),
    getSite(),
    getServices(),
    getIndustries(),
    getPublishedPosts(),
    getAiSettings(),
    getFaqs(),
  ])
  const lines: string[] = [
    `# ${siteConfig.name}`,
    "",
    `> ${site.summary}`,
    "",
    `${siteConfig.name} (${site.tagline}) builds websites, online stores and automations for small businesses in the UK and the US, with a focus on independent physiotherapy and physical therapy clinics and on bakeries and cake makers. It also works with businesses in Pakistan. The team is based in ${site.fullAddress} and works remotely over WhatsApp, email and video. Every project gets a fixed written quote with scope, price and timeline before work starts. ${site.deliveryPromise} Prices are in GBP for UK clients, USD for US and other international clients, and PKR for Pakistan.`,
    "",
    "## Services",
    "",
    ...services.map((s) => {
      const pkgs = pickPackages(packages, s.packageIds)
      const from = pkgs.some((p) => p.priceFrom.PKR !== null || p.priceFrom.USD !== null) ? ` Starting prices: ${pkgs.map((p) => `${p.name} ${price(p)}`).join("; ")}.` : " Custom quote after a free call."
      return `- [${s.name}](${absoluteUrl(`/services/${s.slug}`)}): ${s.short} ${s.timeline}${from}`
    }),
    "",
    "## Packages",
    "",
    ...packages.map((p) => {
      const delivery = p.deliveryDays ? ` Delivery ${formatDelivery(p.deliveryDays)}.` : ""
      return `- ${p.name} (${price(p)}): ${p.features.join("; ")}.${delivery}`
    }),
    "",
    `Payment: ${settings.paymentTerms.split}. Pakistan: ${settings.paymentTerms.methods.PKR}. International: ${settings.paymentTerms.methods.USD}.`,
    `Not included in any package: ${settings.notIncludedAnywhere.join("; ")}.`,
    ...(ai.notOffered.length ? [`Not offered right now: ${ai.notOffered.join("; ")}. All websites and stores are mobile-first.`] : []),
    `Full pricing: ${absoluteUrl("/pricing")}`,
    `US pricing in dollars: ${absoluteUrl("/pricing/us")}`,
    "",
    "## UK pricing (GBP)",
    "",
    ...ukPricingLines(),
    `Full UK pricing: ${absoluteUrl("/pricing/uk")}`,
    "",
    "## Industries",
    "",
    ...industries.map((i) => {
      const from = packagePriceText(findPackage(packages, i.packageId), i.ukPlanId ?? i.packageId)
      return `- [${i.name}](${absoluteUrl(`/industries/${i.slug}`)}): ${i.needs.map((n) => n.title).join("; ")}.${from ? ` From ${from}.` : ""}`
    }),
  ]

  // Direct answers to the questions buyers ask, in the words the site uses.
  lines.push("", "## Common questions", "", ...faqs.general.map((f) => `- ${f.question} ${f.answer}`))

  const work = visibleProjects(projects)
  if (work.length) {
    lines.push("", "## Work", "")
    for (const p of work) {
      const status = p.status === "in-development" ? ", in development" : ""
      const link = p.status === "live" && p.liveUrl ? ` ${p.liveUrl}` : ""
      lines.push(`- ${p.title} (${p.type}${status}, ${p.industry}, ${p.country}): ${p.summary}${link}`)
    }
  }

  if (posts.length) {
    lines.push("", "## Guides", "", ...posts.map((p) => `- [${p.title}](${absoluteUrl(`/blog/${p.slug}`)}): ${p.description}`))
  }

  lines.push(
    "",
    "## Contact",
    "",
    `- Get a free quote: ${absoluteUrl("/contact")}`,
    `- Email: ${site.email}`,
    `- WhatsApp: ${site.whatsappDisplay} (${site.whatsappUrl})`,
    `- About the founders: ${absoluteUrl("/about")}`,
    `- ${site.replyPromise}`,
    "",
  )

  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } })
}
