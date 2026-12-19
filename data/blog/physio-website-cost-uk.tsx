import Link from "next/link"
import { priceOf } from "@/components/blog/price-bits"
import { extraPagePrice, formatGbp, ukCarePlans, ukOfferFor } from "@/data/pricing-uk"
import type { BlogPost } from "@/data/blog/types"

const business = ukOfferFor("business")
const starter = ukOfferFor("starter")
const careFrom = Math.min(...ukCarePlans.map((p) => p.from))

export const physioWebsiteCostUk: BlogPost = {
  slug: "physio-clinic-website-cost-uk",
  title: "Physio Clinic Website Cost in the UK",
  description:
    "What a website for an independent UK physiotherapy clinic costs, what's included, what pushes the price up, and the running costs to plan for.",
  published: true,
  datePublished: "2026-12-19",
  dateUpdated: "2026-12-19",
  readingMinutes: 4,
  serviceSlugs: ["websites", "integrations", "care-plans"],
  Content: ({ pricing }) => (
    <>
      <p className="lead">
        With CodeMotive, a website for an independent UK physio clinic starts from {formatGbp(business?.from ?? 0)} on our
        Business package. That covers up to 10 pages, a page for each treatment, your prices and a Book now button that opens the
        booking system you already use, such as Cliniko, Jane, TM3 or Fresha. You get a fixed quote in pounds before any work
        starts.
      </p>

      <h2>What&apos;s included at {formatGbp(business?.from ?? 0)}</h2>
      <ul>
        {business?.includes.map((item) => <li key={item}>{item}</li>)}
        <li>Online booking linked to your practice software, so your diary stays where it is</li>
      </ul>
      <p>
        A single-practitioner clinic that needs only a few pages can start on the Starter package, from{" "}
        {formatGbp(starter?.from ?? 0)} for up to 5 pages.
      </p>

      <h2>What changes the price</h2>
      <ul>
        <li>
          <strong>More pages.</strong> Each page over the package limit is {formatGbp(extraPagePrice)}. Clinics often add pages for
          individual treatments, such as sports massage or post-surgery rehab.
        </li>
        <li>
          <strong>Extra forms.</strong> For example a separate form for GP or insurer referrals.
        </li>
        <li>
          <strong>Writing the pages.</strong> If you&apos;d like us to write the treatment pages from your notes, that is added to
          your quote. Nothing about treatments or outcomes goes live until you approve it.
        </li>
      </ul>

      <h2>Running costs to plan for</h2>
      <ul>
        <li>Your domain name, bought in your own name. We handle the setup.</li>
        <li>
          Hosting: we host most sites free on Vercel or Cloudflare. If you want dedicated hosting, it runs on a DigitalOcean
          monthly plan that you pay DigitalOcean for directly.
        </li>
        <li>Your booking software&apos;s own subscription, which you already pay if you use Cliniko, Jane, TM3 or Fresha.</li>
        <li>
          An optional care plan from {formatGbp(careFrom)} a month for monitoring, backups and security updates. You can also
          look after the site yourself.
        </li>
      </ul>

      <h2>What a physio website needs</h2>
      <ul>
        <li>Prices for an assessment and follow-ups, and the insurers you&apos;re registered with.</li>
        <li>Profiles of your physios with HCPC registration and CSP membership.</li>
        <li>A Book now button on every page, so patients can book outside clinic hours.</li>
        <li>Forms that ask only for contact details and a preferred time. Clinical notes stay in your practice software.</li>
        <li>Your Google reviews and Google Business Profile linked to the site.</li>
      </ul>

      <h2>Physical therapy clinics in the US</h2>
      <p>
        For US physical therapy clinics, the same Business package starts from {priceOf(pricing, "business", "USD")}, quoted in
        dollars.
      </p>

      <p>
        See <Link href="/industries/physiotherapy">websites for physiotherapy clinics</Link>, the full{" "}
        <Link href="/pricing/uk">UK price list</Link>, or <Link href="/contact">ask for a free homepage mockup</Link>.
      </p>
    </>
  ),
}
