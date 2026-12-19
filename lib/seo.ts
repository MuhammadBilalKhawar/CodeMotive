import type { Metadata } from "next"
import { siteConfig } from "@/config/site"
import { founders } from "@/data/founders"
import type { FaqItem } from "@/data/faq"
import type { PricingPackage } from "@/lib/content-schema"
import { ukCarePlans, ukExtras, ukOfferFor, ukPlans } from "@/data/pricing-uk"

// Shared metadata and JSON-LD builders, so every page's title, Open Graph
// tags and structured data follow the same rules and use the same data.

export const organizationId = `${siteConfig.url}/#organization`

// Where we take clients, for structured data. The UK and the US come first:
// they are the main markets for new clients.
export const areaServed = ["United Kingdom", "United States", "Pakistan", "Worldwide"]
export const absoluteUrl = (path: string) => `${siteConfig.url}${path === "/" ? "" : path}`

type PageMetaInput = {
  // Without " | CodeMotive" (the layout template adds it). Keep it ≤ 47 characters.
  title: string
  // ≤ 155 characters.
  description: string
  path: string
  // For pages that shouldn't be indexed (drafts, the mockup page).
  noIndex?: boolean
  type?: "website" | "article"
}

// Per-page title, description, canonical, Open Graph and Twitter tags. Without
// this every page would inherit the homepage's Open Graph title.
// The brand share image (app/opengraph-image.png). Pages that set their own
// Open Graph tags don't inherit it, so it's added explicitly.
const shareImage = { url: "/opengraph-image.png", width: 1200, height: 630, alt: `${siteConfig.name}: ${siteConfig.tagline}` }

export function pageMetadata({ title, description, path, noIndex, type = "website" }: PageMetaInput): Metadata {
  const fullTitle = `${title} | ${siteConfig.name}`
  return {
    title,
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      url: path,
      type,
      siteName: siteConfig.name,
      locale: "en_GB",
      alternateLocale: ["en_US", "en_PK"],
      images: [shareImage],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [shareImage.url] },
    ...(noIndex && { robots: { index: false, follow: true } }),
  }
}

export function websiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    url: siteConfig.url,
    publisher: { "@id": organizationId },
  }
}

export type Crumb = { name: string; path: string }

export function breadcrumbJsonLd(crumbs: Crumb[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: absoluteUrl(crumb.path),
    })),
  }
}

export function faqJsonLd(items: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  }
}

// One offer per published "starting from" price, per currency: PKR and USD
// from the live pricing data, GBP from the UK price list.
type OfferPrice = { name: string; packageId: string; amount: number; currency: string; monthly: boolean }

function offerJson({ name, packageId, amount, currency, monthly }: OfferPrice) {
  return {
    "@type": "Offer",
    name,
    url: absoluteUrl(`/contact?package=${packageId}`),
    ...(currency === "GBP" && { areaServed: "United Kingdom" }),
    ...(currency === "USD" && { areaServed: ["United States", "Worldwide"] }),
    ...(currency === "PKR" && { areaServed: "Pakistan" }),
    priceSpecification: {
      "@type": "PriceSpecification",
      minPrice: amount,
      priceCurrency: currency,
      ...(monthly && { unitText: "MONTH" }),
    },
  }
}

function offers(packages: PricingPackage[]) {
  return packages.flatMap((pkg) => {
    const monthly = pkg.unit === "monthly"
    const local = (["PKR", "USD"] as const)
      .map((currency) => ({ currency, amount: pkg.priceFrom[currency] }))
      .filter((p): p is { currency: "PKR" | "USD"; amount: number } => p.amount !== null)
      .map(({ currency, amount }) => offerJson({ name: pkg.name, packageId: pkg.id, amount, currency, monthly }))
    const uk = ukOfferFor(pkg.id)
    const gbp = uk
      ? [offerJson({ name: uk.name, packageId: uk.contactPackage, amount: uk.from, currency: "GBP", monthly: uk.unit === "monthly" })]
      : []
    return [...gbp, ...local]
  })
}

// Every UK offer with its GBP "from" price, for the UK pricing page.
export function ukOfferCatalogJsonLd(path: string) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${siteConfig.name} UK prices`,
    url: absoluteUrl(path),
    itemListElement: [...ukPlans, ...ukExtras, ...ukCarePlans].map((o) => ({
      ...offerJson({ name: o.name, packageId: o.contactPackage, amount: o.from, currency: "GBP", monthly: o.unit === "monthly" }),
      seller: { "@id": organizationId },
    })),
  }
}

// Every package with a USD "from" price, for the US pricing page.
export function usOfferCatalogJsonLd(path: string, packages: PricingPackage[]) {
  return {
    "@context": "https://schema.org",
    "@type": "OfferCatalog",
    name: `${siteConfig.name} US prices`,
    url: absoluteUrl(path),
    itemListElement: packages
      .filter((pkg) => pkg.priceFrom.USD !== null)
      .map((pkg) => ({
        ...offerJson({ name: pkg.name, packageId: pkg.id, amount: pkg.priceFrom.USD!, currency: "USD", monthly: pkg.unit === "monthly" }),
        seller: { "@id": organizationId },
      })),
  }
}

// One industry page as a Service: the UK plan it quotes plus the package's
// PKR and USD prices, so AI tools can state the price per market.
export function industryServiceJsonLd({ name, description, path, pkg, ukPlanId }: { name: string; description: string; path: string; pkg?: PricingPackage; ukPlanId: string }) {
  const uk = ukOfferFor(ukPlanId)
  const list = [
    ...(uk ? [offerJson({ name: uk.name, packageId: uk.contactPackage, amount: uk.from, currency: "GBP", monthly: uk.unit === "monthly" })] : []),
    ...(pkg
      ? (["USD", "PKR"] as const)
          .filter((c) => pkg.priceFrom[c] !== null)
          .map((c) => offerJson({ name: pkg.name, packageId: pkg.id, amount: pkg.priceFrom[c]!, currency: c, monthly: pkg.unit === "monthly" }))
      : []),
  ]
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: "Website design and development",
    description,
    url: absoluteUrl(path),
    provider: { "@id": organizationId },
    areaServed,
    ...(list.length && { offers: list }),
  }
}

export function serviceJsonLd({ name, description, path, packages }: { name: string; description: string; path: string; packages: PricingPackage[] }) {
  const list = offers(packages)
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: name,
    description,
    url: absoluteUrl(path),
    provider: { "@id": organizationId },
    areaServed,
    ...(list.length && { offers: list }),
  }
}

const author = founders.find((f) => f.name.startsWith("Muhammad Bilal")) ?? founders[0]

export const blogAuthor = {
  name: author.name,
  initials: author.initials,
  role: author.role,
  bio: author.bio,
}

export function articleJsonLd({ title, description, path, published, updated }: { title: string; description: string; path: string; published: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: title,
    description,
    datePublished: published,
    dateModified: updated,
    mainEntityOfPage: absoluteUrl(path),
    image: absoluteUrl("/opengraph-image.png"),
    author: { "@type": "Person", name: author.name, jobTitle: author.role, url: absoluteUrl("/about") },
    publisher: { "@id": organizationId },
  }
}
