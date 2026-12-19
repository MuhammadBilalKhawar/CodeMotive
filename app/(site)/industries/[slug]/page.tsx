import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Check } from "lucide-react"
import { industries } from "@/data/industries"
import { getIndustry, getServices } from "@/lib/cms"
import { findPackage } from "@/data/pricing"
import { packagePriceText } from "@/lib/market-prices"
import { visibleProjects } from "@/data/projects"
import { getPricing, getProjects } from "@/lib/content"
import { faqJsonLd, industryServiceJsonLd, pageMetadata } from "@/lib/seo"
import { PageHero } from "@/components/page-hero"
import { Section, SectionHeading } from "@/components/section"
import { ServiceCard } from "@/components/service-card"
import { ProjectCard } from "@/components/project-card"
import { FaqList } from "@/components/faq-list"
import { CtaBand } from "@/components/cta-band"
import { JsonLd } from "@/components/json-ld"
import { industryIcons } from "@/components/industry-icons"

type Props = { params: Promise<{ slug: string }> }

export function generateStaticParams() {
  return industries.map((industry) => ({ slug: industry.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const industry = await getIndustry((await params).slug)
  if (!industry) return {}
  return pageMetadata({ title: industry.metaTitle, description: industry.metaDescription, path: `/industries/${industry.slug}` })
}

export default async function IndustryPage({ params }: Props) {
  const industry = await getIndustry((await params).slug)
  if (!industry) notFound()

  const [{ packages }, projects] = await Promise.all([getPricing(), getProjects()])
  const pkg = findPackage(packages, industry.packageId)
  const price = packagePriceText(pkg, industry.ukPlanId ?? industry.packageId)
  const intro = industry.intro.replace("{price}", price ?? "a fixed quote")
  const services = await getServices()
  const related = industry.serviceSlugs.map((slug) => services.find((s) => s.slug === slug)).filter((s) => s !== undefined)
  const examples = visibleProjects(projects).filter((p) =>
    industry.projectIndustries.some((word) => p.industry.toLowerCase().includes(word)),
  )
  const Icon = industryIcons[industry.icon]
  const path = `/industries/${industry.slug}`

  return (
    <>
      <JsonLd data={faqJsonLd(industry.faqs)} />
      <JsonLd data={industryServiceJsonLd({ name: industry.name, description: intro, path: `/industries/${industry.slug}`, pkg, ukPlanId: industry.ukPlanId ?? industry.packageId })} />
      <PageHero
        eyebrow={industry.short}
        title={industry.name}
        intro={intro}
        breadcrumbs={[
          { name: "Industries", path: "/industries" },
          { name: industry.short, path },
        ]}
      />

      {/* Short facts in a list, the shape search snippets and AI answers quote. */}
      <Section tone="white">
        <h2 className="font-heading font-bold text-2xl text-forest mb-6">At a glance</h2>
        <dl className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            { term: "Starting price", detail: price ? `From ${price}` : "A fixed quote after a free consultation" },
            { term: "What's included", detail: industry.needs.map((n) => n.title).join(", ") },
            { term: "How it starts", detail: "A free homepage mockup, then a fixed written quote before any work starts" },
          ].map(({ term, detail }) => (
            <div key={term} className="gradient-border gradient-border-light rounded-2xl bg-neutral p-5">
              <dt className="text-sm font-semibold text-sage-600 mb-1.5">{term}</dt>
              <dd className="text-charcoal leading-relaxed">{detail}</dd>
            </div>
          ))}
        </dl>
      </Section>

      <Section>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-14 items-start">
          <div className="lg:sticky lg:top-28">
            <SectionHeading eyebrow="The problem" title="What gets in the" accent="way today" intro={industry.problem} className="mb-8" />
            <span data-reveal className="w-16 h-16 rounded-2xl bg-forest flex items-center justify-center glow-forest">
              <Icon className="w-7 h-7 text-mint" aria-hidden />
            </span>
          </div>
          <div>
            <h2 data-reveal className="font-heading font-bold text-2xl text-forest mb-6">
              What your website will do
            </h2>
            <ul data-reveal-group className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {industry.needs.map((need) => (
                <li key={need.title} className="gradient-border gradient-border-light rounded-2xl bg-white p-5">
                  <span className="mb-3 w-8 h-8 rounded-full bg-mint/60 flex items-center justify-center">
                    <Check className="w-4 h-4 text-forest" aria-hidden />
                  </span>
                  <h3 className="font-heading font-semibold text-forest mb-1.5">{need.title}</h3>
                  <p className="text-sm text-charcoal/85 leading-relaxed">{need.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </Section>

      <Section tone="white">
        <SectionHeading eyebrow="What we'd build" title="The right services for" accent={industry.short.toLowerCase()} />
        <div data-reveal-group className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {related.map((service) => (
            <ServiceCard key={service.slug} service={service} packages={packages} />
          ))}
        </div>
      </Section>

      {examples.length > 0 && (
        <Section>
          <SectionHeading eyebrow="Our work" title="Something" accent="we've built" />
          <div data-reveal-group className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {examples.slice(0, 3).map((project) => (
              <ProjectCard key={project.slug} project={project} />
            ))}
          </div>
        </Section>
      )}

      <Section tone={examples.length > 0 ? "white" : "light"}>
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1.6fr] gap-10 lg:gap-16">
          <SectionHeading eyebrow="FAQ" title="Common" accent="questions" />
          <FaqList items={industry.faqs} />
        </div>
      </Section>

      <CtaBand
        title="Want a site like this for your business?"
        text="Tell us about your business and we'll send a fixed quote."
        href={`/contact?package=${industry.packageId}`}
      />
    </>
  )
}
