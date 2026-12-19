import Link from "next/link"
import { priceOf } from "@/components/blog/price-bits"
import { formatGbp, ukOfferFor } from "@/data/pricing-uk"
import type { BlogPost } from "@/data/blog/types"

const ordering = ukOfferFor("ordering")

export const cakeOrdersOnline: BlogPost = {
  slug: "take-cake-orders-online",
  title: "How to Take Cake Orders Online, Not in DMs",
  description:
    "A simple way for bakeries and cake makers to take custom cake orders online: one order form, collection slots, deposits and allergen details.",
  published: true,
  datePublished: "2026-12-19",
  dateUpdated: "2026-12-19",
  readingMinutes: 4,
  serviceSlugs: ["websites", "integrations"],
  Content: ({ pricing }) => (
    <>
      <p className="lead">
        Put one cake order form on a simple website and link it from your Instagram bio. The form asks for the size, flavour,
        date, message and a photo of the design up front, so you can price the order straight away instead of asking one
        question at a time in DMs.
      </p>

      <h2>Why DMs make cake orders slow</h2>
      <p>
        A custom order needs five or six details before you can quote. In DMs they arrive one message at a time, often while
        you&apos;re baking, and an order can get lost between posts and comments. A form collects everything in one go and
        keeps every order in one place.
      </p>

      <h2>What the order form should ask</h2>
      <ul>
        <li>Cake size or number of servings</li>
        <li>Flavour and filling</li>
        <li>The date needed, and collection or delivery</li>
        <li>The message on the cake</li>
        <li>A photo of the design they have in mind</li>
        <li>Any allergies you need to know about</li>
      </ul>

      <h2>Set it up so you stay in control</h2>
      <ul>
        <li>
          <strong>Collection slots.</strong> Customers pick a collection day and time from the slots you set.
        </li>
        <li>
          <strong>Fully booked days.</strong> Mark busy days, so customers only see dates you can still take.
        </li>
        <li>
          <strong>Deposits.</strong> Take a deposit or full payment through a payment link once you confirm the price.
        </li>
        <li>
          <strong>Allergen information.</strong> List the allergens for each product, from the details you supply.
        </li>
        <li>
          <strong>A gallery.</strong> Show past cakes, so customers can point to a style they like.
        </li>
      </ul>

      <h2>Keep Instagram, and link it</h2>
      <p>
        Instagram is still where people discover your cakes. Put the order form link in your bio and in story highlights, and
        show your latest posts on the website. See also{" "}
        <Link href="/blog/website-vs-instagram">do I need a website if I have Instagram?</Link>
      </p>

      <h2>What it costs</h2>
      <p>
        In the UK, our Online Ordering Site with an order enquiry form and gallery starts from {formatGbp(ordering?.from ?? 0)}.
        In the US, bakery websites start from {priceOf(pricing, "starter", "USD")}. You get a fixed quote before any work
        starts, and the homepage mockup is free. See <Link href="/industries/bakeries">websites for bakeries</Link> or{" "}
        <Link href="/contact">ask for a free mockup</Link>.
      </p>
    </>
  ),
}
