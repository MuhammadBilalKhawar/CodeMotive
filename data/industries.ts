import type { FaqItem } from "@/data/faq"
import { extraPagePrice, formatGbp, ukOfferFor } from "@/data/pricing-uk"
import { defaultPackages, extraPrices, findPackage, formatPrice } from "@/data/pricing"

// UK and US "from" prices for a plan, for the FAQ and meta texts that name a
// market. GBP comes from the UK price list, USD from the default packages.
const ukFrom = (id: string) => formatGbp(ukOfferFor(id)?.from ?? 0)
const usdFrom = (id: string) => formatPrice(findPackage(defaultPackages, id)?.priceFrom.USD ?? 0, "USD")
const usdExtraPage = formatPrice(extraPrices.page.USD, "USD")
const pkrFrom = (id: string) => formatPrice(findPackage(defaultPackages, id)?.priceFrom.PKR ?? 0, "PKR")

// Industry pages (/industries/[slug]). Each one is written for that business
// type; prices come from the live pricing data through `packageId`.
export type Industry = {
  slug: string
  name: string
  // Label for cards and breadcrumbs.
  short: string
  icon: "restaurant" | "salon" | "clinic" | "retail" | "home" | "physio" | "bakery" | "boutique" | "business"
  // Answer-first opening an AI assistant can quote. "{price}" is replaced with
  // the starting price for `packageId` in GBP, PKR and USD.
  intro: string
  problem: string
  needs: { title: string; text: string }[]
  // Services that fit, best first (slugs from data/services.ts).
  serviceSlugs: string[]
  packageId: string
  // UK plan to quote when it differs from `packageId` (ids from data/pricing-uk.ts).
  ukPlanId?: string
  // Projects whose industry contains one of these words are shown as examples.
  projectIndustries: string[]
  faqs: FaqItem[]
  metaTitle: string
  metaDescription: string
}

export const industries: Industry[] = [
  {
    slug: "restaurants",
    name: "Websites for Restaurants & Cafes",
    short: "Restaurants & cafes",
    icon: "restaurant",
    intro:
      "CodeMotive builds restaurant and cafe websites with your menu, location, opening hours and a WhatsApp order button, so hungry customers can find you and order in a few taps. Restaurant websites start from {price}.",
    problem:
      "Customers decide where to eat on their phone in under a minute. If your menu is a blurry photo on Instagram and your hours aren't on Google, they order from the place that made it easy.",
    needs: [
      { title: "A menu that's easy to update", text: "Prices and dishes change. Your menu is real text, not an image, so it loads fast, reads well on phones and is quick to edit." },
      { title: "Order on WhatsApp in one tap", text: "A WhatsApp button opens a chat with your number already filled in. Full online ordering with payment can be added as a custom quote." },
      { title: "Location, hours and directions", text: "Google Maps, opening hours, delivery areas and a call button, so nobody has to ask how to reach you." },
      { title: "Table bookings", text: "Optional booking through Google Calendar or Cal.com, so reservations stop getting lost in DMs." },
      { title: "Photos that load on mobile data", text: "Food photos are compressed and resized automatically, so pages stay fast on 4G." },
      { title: "Linked to your Google Business Profile", text: "Your website and Google listing point to each other, which helps people searching for food nearby." },
    ],
    serviceSlugs: ["websites", "integrations", "care-plans"],
    packageId: "starter",
    projectIndustries: ["restaurant", "food", "cafe"],
    faqs: [
      { question: "Can I update menu prices myself?", answer: "Yes. We can set up simple editing for your menu and show you how to use it at handover. On Care Plus, we make small edits like price changes for you each month." },
      { question: "Can customers order and pay online?", answer: "Every restaurant site includes a WhatsApp order button. Full online ordering with card or wallet payments is available as a custom quote, depending on how you handle delivery." },
      { question: "Will my restaurant show up on Google Maps?", answer: "Maps rankings come from your Google Business Profile and reviews. We link your website and profile together and make sure your name, address and hours match, which supports it." },
    ],
    metaTitle: "Restaurant & Cafe Website Design",
    metaDescription: "Restaurant and cafe websites with your menu, WhatsApp ordering, location, hours and table booking. Fast on mobile. Fixed quote before we start.",
  },
  {
    slug: "bakeries",
    name: "Websites for Bakeries & Cake Makers",
    short: "Bakeries & cakes",
    icon: "bakery",
    intro:
      "CodeMotive builds websites for bakeries and cake makers, with a cake order form, collection or pickup slots, a gallery of your bakes and allergen information, so customers can order a celebration cake without a long DM thread. Bakery websites start from {price}.",
    problem:
      "Custom cake orders usually arrive as Instagram DMs: size, flavour, date and message come in one question at a time, and an order can get lost between posts while you're busy baking.",
    needs: [
      { title: "A cake order form", text: "Asks for size, flavour, date, message and a photo of the design up front, so you can price the order straight away." },
      { title: "Collection, pickup and delivery slots", text: "Customers choose a collection or pickup day and time from the slots you set, or ask for delivery where you offer it." },
      { title: "A gallery of your bakes", text: "Cakes, cupcakes and bakes in a gallery, compressed so the photos load fast on phones." },
      { title: "Allergen information", text: "Allergens listed for each product, so customers can check before they order. You give us the details and we present them clearly." },
      { title: "Linked to Instagram", text: "Your latest posts on the site, and your Instagram bio linking straight to the order form." },
      { title: "Set up for Google search", text: "Opening hours, a map and your Google Business Profile linked to the site, for searches such as cake shop near me." },
    ],
    serviceSlugs: ["websites", "integrations", "care-plans"],
    packageId: "starter",
    ukPlanId: "ordering",
    projectIndustries: ["bakery", "cake", "patisserie"],
    faqs: [
      { question: "Can customers pay a deposit when they order?", answer: "Yes. A deposit or full payment can be taken through a payment link or a checkout, depending on your payment provider. We confirm which works for you in your quote." },
      { question: "Can I stop orders on days I'm fully booked?", answer: "Yes. We set the order form up so you can mark days as fully booked, and customers only see the days you can still take." },
      { question: "Can you show allergen information?", answer: "Yes. Each product can list its allergens. You give us the information and we present it clearly on the page." },
      { question: "I take orders on Instagram already. Why add a website?", answer: "A website shows up on Google, takes orders while you're baking, and asks every question up front. Your Instagram bio can link straight to the order form." },
      { question: "How much does a bakery website cost in the US?", answer: `US bakery websites start from ${usdFrom("starter")}. You get a fixed quote in dollars before any work starts, and the homepage mockup is free.` },
      { question: "How much does a bakery website cost in the UK?", answer: `UK bakery websites with an order form start from ${ukFrom("ordering")} on our Online Ordering Site package. You get a fixed quote in pounds before any work starts, and the homepage mockup is free.` },
    ],
    metaTitle: "Bakery & Cake Maker Website Design",
    metaDescription: `Websites for bakeries and cake makers: cake order form, pickup slots, gallery, allergen info and Instagram. From ${ukFrom("ordering")} in the UK, ${usdFrom("starter")} in the US.`,
  },
  {
    slug: "salons",
    name: "Websites for Salons & Beauty Studios",
    short: "Salons & beauty",
    icon: "salon",
    intro:
      "CodeMotive builds salon and beauty studio websites with your services, prices, gallery and online appointment booking, so clients can book a slot without calling. Salon websites with booking start from {price}.",
    problem:
      "When bookings only happen by phone or DM, you miss clients while you're busy with a client, and no-shows are hard to track.",
    needs: [
      { title: "Online appointment booking", text: "Clients pick a service and a free slot through Cal.com, Calendly or Google Calendar. The booking tool sends them a confirmation email." },
      { title: "Services and prices in one place", text: "A clear service menu with durations and prices, so clients know what to expect before they book." },
      { title: "A gallery of your work", text: "Before-and-after photos and styles, compressed so they look sharp without slowing the page." },
      { title: "WhatsApp for quick questions", text: "A one-tap WhatsApp button for clients who'd rather message first." },
      { title: "Your team and location", text: "Stylist profiles, opening hours, a map and parking notes." },
      { title: "Linked to Instagram", text: "Your website links to your Instagram, and your Instagram bio links back to bookings." },
    ],
    serviceSlugs: ["websites", "integrations", "ai-automation"],
    packageId: "business",
    projectIndustries: ["salon", "beauty", "spa"],
    faqs: [
      { question: "Do clients get booking reminders?", answer: "Booking tools like Cal.com and Calendly send confirmation and reminder emails. WhatsApp reminders can be set up as a custom integration." },
      { question: "Can clients pay a deposit when they book?", answer: "Some booking tools can take payment at booking. Whether it works depends on the tool and your payment provider, so we confirm it in your quote." },
      { question: "I already get bookings on Instagram. Why add a website?", answer: "A website shows up on Google, lets clients book 24/7 without waiting for a reply, and keeps your prices and services in one place. Your Instagram can point straight to it." },
    ],
    metaTitle: "Salon & Beauty Website with Online Booking",
    metaDescription: "Salon and beauty websites with online appointment booking, service menu, prices, gallery and WhatsApp. Fixed quote, live in weeks, not months.",
  },
  {
    slug: "clinics",
    name: "Websites for Clinics & Doctors",
    short: "Clinics & doctors",
    icon: "clinic",
    intro:
      "CodeMotive builds clinic websites that show your doctors, specialties, timings and location, with online appointment requests and a direct WhatsApp line. Clinic websites start from {price}.",
    problem:
      "Patients want to know who the doctor is, when they're available and how to get an appointment. If they can't find that quickly, they call the next clinic.",
    needs: [
      { title: "Doctors and specialties", text: "Profiles with qualifications and specialties, written from the details you provide." },
      { title: "Timings and appointments", text: "Clear clinic hours per doctor, plus online appointment booking or a request form." },
      { title: "Location you can't miss", text: "Google Maps, directions, parking notes and a click-to-call button." },
      { title: "WhatsApp for quick questions", text: "Patients can message the front desk directly instead of waiting on hold." },
      { title: "Careful with patient data", text: "Forms collect only contact details and preferred times. We don't store medical records on the website." },
      { title: "Fast, readable, mobile-first", text: "Large text and simple navigation, because many patients will visit on their phone." },
    ],
    serviceSlugs: ["websites", "integrations", "care-plans"],
    packageId: "business",
    projectIndustries: ["clinic", "health", "pharmacy", "medical"],
    faqs: [
      { question: "Can patients book appointments online?", answer: "Yes, through a booking tool connected to your doctors' timings, or a simple request form your front desk confirms. We set up whichever fits how your clinic works." },
      { question: "Is patient information safe?", answer: "The website only collects contact details and appointment preferences. It doesn't store medical records. Linking to a clinic management system is possible as a custom quote." },
      { question: "Who writes the medical content?", answer: "You or your doctors provide the medical information, and we structure and present it clearly. We don't write medical claims ourselves." },
    ],
    metaTitle: "Clinic & Doctor Website Design",
    metaDescription: "Clinic websites with doctor profiles, timings, online appointments, maps and WhatsApp. Mobile-first and careful with patient data. Fixed quote.",
  },
  {
    slug: "physiotherapy",
    name: "Websites for Physiotherapy & Physical Therapy Clinics",
    short: "Physio & physical therapy",
    icon: "physio",
    intro:
      "CodeMotive builds websites for independent physiotherapy and physical therapy clinics in the UK and the US, with a page for each treatment, your prices and a Book now button that opens the booking system you already use, such as Cliniko, Jane, TM3 or Fresha, so patients can book an assessment online. Clinic websites start from {price}.",
    problem:
      "Most people with back, knee or sports injuries look for a physio or physical therapist on their phone and book the first clinic that shows its prices and a free slot. If your site is out of date, or booking only works by phone during clinic hours, they book somewhere else.",
    needs: [
      { title: "Online booking you already use", text: "A Book now button on every page opens your Cliniko, Jane, TM3 or Fresha booking page, or the online scheduling of the system you use, embedded where it allows. Your diary stays where it is." },
      { title: "A page for each treatment", text: "Back and neck pain, sports injuries, post-surgery rehab, sports massage: one page each, so people searching for that problem find you." },
      { title: "Prices and insurance up front", text: "Assessment and follow-up prices, plus the insurers or insurance plans you accept, written from the details you send us." },
      { title: "Your physios and qualifications", text: "Profiles with HCPC registration and CSP membership in the UK, or state licensure and credentials such as DPT in the US, plus specialist areas, from the details you provide." },
      { title: "Careful with patient data", text: "Website forms ask only for contact details and a preferred time. Clinical notes stay in your practice software, not on the website." },
      { title: "Reviews and Google Business Profile", text: "Your Google reviews and listing linked to the site, which helps in local searches such as physio near me or physical therapy near me." },
    ],
    serviceSlugs: ["websites", "integrations", "care-plans"],
    packageId: "business",
    projectIndustries: ["physio"],
    faqs: [
      { question: "Can you link my website to Cliniko, Jane or TM3?", answer: "Yes. We add your existing online booking page to the site, as a Book now button or embedded where your system allows it. Your diary and patient records stay in your practice software." },
      { question: "How much does a physiotherapy clinic website cost in the UK?", answer: `UK clinic websites with online booking start from ${ukFrom("business")} on our Business package, with extra pages at ${formatGbp(extraPagePrice)} each. You get a fixed quote in pounds before any work starts, and the homepage mockup is free.` },
      { question: "How much does a physical therapy website cost in the US?", answer: `US clinic websites with online booking start from ${usdFrom("business")} on our Business package, with extra pages at ${usdExtraPage} each. You get a fixed quote in dollars before any work starts, and the homepage mockup is free.` },
      { question: "Who writes the treatment pages?", answer: "You tell us which treatments you offer and how you work, and we write and structure the pages for you to check. Writing is added to your quote unless you send the text. Nothing about treatments or outcomes goes live until you approve it." },
      { question: "Can patients see prices and insurers before they book?", answer: "Yes. We list your assessment and follow-up prices and the insurers or plans you accept, so patients know what to expect before they book." },
      { question: "How is patient data handled?", answer: "The website collects only contact details and booking preferences. Clinical notes and medical history stay in your practice software, which is built for that." },
    ],
    metaTitle: "Physio & Physical Therapy Website Design",
    metaDescription: `Websites for UK physio and US physical therapy clinics: treatment pages, prices, insurance and online booking. From ${ukFrom("business")} or ${usdFrom("business")}.`,
  },
  {
    slug: "retail",
    name: "Online Stores for Clothing Brands & Shops",
    short: "Clothing & retail",
    icon: "retail",
    intro:
      "CodeMotive builds online stores for clothing brands and shops, with your products, sizes, cash on delivery, local payments and courier delivery, so customers can order day or night. Online stores start from {price}.",
    problem:
      "Selling through Instagram DMs and Daraz means answering the same size and price questions all day, checking payments by hand, and paying commission on every sale.",
    needs: [
      { title: "Products, sizes and colours", text: "A catalogue with variants, stock and clear photos, so customers can order without asking first." },
      { title: "Cash on delivery and local payments", text: "COD, plus JazzCash and Easypaisa through supported gateways. International: Shopify Payments, Stripe or PayPal." },
      { title: "Courier integration", text: "Shipping set up with couriers such as TCS, Leopards or PostEx, depending on where you deliver." },
      { title: "Move from Instagram or Daraz", text: "We migrate your existing products, photos and prices, so you don't start from zero." },
      { title: "WhatsApp support", text: "A WhatsApp button for size questions and order updates." },
      { title: "Fast on phones", text: "Most fashion shoppers browse on mobile, so every page is built mobile-first." },
    ],
    serviceSlugs: ["shopify", "integrations", "care-plans"],
    packageId: "shopify",
    projectIndustries: ["fashion", "retail", "clothing"],
    faqs: [
      { question: "Shopify or a custom-built store?", answer: "Most shops start on Shopify: it's quick to launch and easy to run. We also build custom stores, like Umar Collections, when you need features Shopify doesn't offer. We'll recommend one in your quote." },
      { question: "Can you move my products from Instagram or Daraz?", answer: "Yes. We migrate your products, photos and prices as part of setting up the store." },
      { question: "Do I pay Shopify separately?", answer: "Yes. Shopify charges you a monthly plan fee directly, and some apps and themes have their own fees. These aren't part of our price." },
    ],
    metaTitle: "Online Store for Clothing Brands & Shops",
    metaDescription: "Online stores for clothing brands and shops: products, sizes, cash on delivery, JazzCash, Easypaisa and courier delivery. Shopify or custom-built.",
  },
  {
    slug: "boutiques",
    name: "Websites for Clothing & Bridal Boutiques",
    short: "Clothing & bridal boutiques",
    icon: "boutique",
    intro:
      "CodeMotive builds websites for clothing and bridal boutiques in the UK, the US and Pakistan, with your collections, prices or price ranges, a booking form for fittings and bridal appointments, and your Instagram linked in, so customers can browse and book before they visit. Boutique websites start from {price}.",
    problem:
      "Boutique customers find you on Instagram, then ask in DMs about sizes, prices, rentals and appointment times. Answering each one by hand is slow, and a customer who has to wait for a reply often books somewhere else.",
    needs: [
      { title: "Collections that look their best", text: "Lookbook-style pages for each collection, with photos compressed so they load fast on phones." },
      { title: "Fitting and bridal appointments", text: "A booking form for fittings, bridal consultations or rental viewings, with the date and time the customer prefers." },
      { title: "Prices and rental terms up front", text: "Prices or price ranges, rental periods and deposits written from the details you send us, so fewer questions reach your DMs." },
      { title: "Size guides", text: "A clear size guide for each collection, so customers can choose with confidence." },
      { title: "Linked to Instagram and WhatsApp", text: "Your latest posts on the site, your Instagram bio linking back, and a WhatsApp button for quick questions." },
      { title: "Ready to sell online later", text: "When you want to take orders and payments, we can move your catalogue to a Shopify store." },
    ],
    serviceSlugs: ["websites", "shopify", "integrations"],
    packageId: "starter",
    projectIndustries: ["boutique", "bridal", "fashion", "clothing"],
    faqs: [
      { question: "Can customers book a fitting or bridal appointment online?", answer: "Yes. The site has a booking form for fittings, consultations or rental viewings. You confirm each appointment, or we connect a booking tool you already use." },
      { question: "Can I show dresses for rent as well as for sale?", answer: "Yes. Each item or collection can show whether it is for sale or rent, with your rental period and deposit terms." },
      { question: "Do I need an online store, or just a website?", answer: `Most boutiques start with a website that shows collections and takes appointments. If you want to sell online, a Shopify store starts from ${ukFrom("shopify")} in the UK or ${usdFrom("shopify")} in the US.` },
      { question: "How much does a boutique website cost?", answer: `Boutique websites start from ${ukFrom("starter")} in the UK and ${usdFrom("starter")} in the US, with extra pages at ${formatGbp(extraPagePrice)} or ${usdExtraPage} each. You get a fixed quote before any work starts, and the homepage mockup is free.` },
    ],
    metaTitle: "Clothing & Bridal Boutique Website Design",
    metaDescription: `Websites for clothing and bridal boutiques: collections, fitting and bridal appointment booking, rental terms and Instagram. From ${ukFrom("starter")} or ${usdFrom("starter")}.`,
  },
  {
    slug: "home-services",
    name: "Websites for Home Services & Contractors",
    short: "Home services",
    icon: "home",
    intro:
      "CodeMotive builds websites for plumbers, electricians, AC technicians, cleaners and builders, with your services, areas covered, quote requests and one-tap calling, so people who need help today can reach you. Websites start from {price}.",
    problem:
      "People looking for a plumber or AC repair want someone they can trust, fast. Without a website showing your services, areas and past work, they call whoever looks most professional on Google.",
    needs: [
      { title: "Services and areas covered", text: "Each service and the areas you work in, so customers know straight away if you can help." },
      { title: "Quote requests", text: "A short form that asks the right questions for your trade, so you can price the job before you visit." },
      { title: "Call and WhatsApp in one tap", text: "Big call and WhatsApp buttons, because urgent jobs don't wait for an email." },
      { title: "Photos of past work", text: "A gallery of finished jobs builds trust before the first call." },
      { title: "Instant replies after hours", text: "Optional AI replies answer enquiries straight away, even when you're on a job." },
      { title: "Linked to Google Business Profile", text: "Your website and Google listing support each other in local searches." },
    ],
    serviceSlugs: ["websites", "ai-automation", "care-plans"],
    packageId: "starter",
    projectIndustries: ["home", "construction", "repair", "cleaning"],
    faqs: [
      { question: "Can customers send photos of the problem?", answer: "Yes, a quote form can include photo uploads so you see the job before you go. It's included in your quote if you need it." },
      { question: "Can enquiries be answered when I'm on a job?", answer: "Yes. Our AI automation service can send an instant, accurate reply to every enquiry and flag urgent ones for you." },
      { question: "Can you show the areas I cover?", answer: "Yes. We list your service areas clearly, and can add a map or a list of neighbourhoods." },
    ],
    metaTitle: "Websites for Home Services & Contractors",
    metaDescription: "Websites for plumbers, electricians, AC repair, cleaners and builders: services, areas, quote requests, call and WhatsApp buttons. Fixed quote.",
  },
  {
    slug: "small-businesses",
    name: "Websites for Small Businesses",
    short: "Any small business",
    icon: "business",
    intro:
      "CodeMotive builds websites for small businesses of any kind, from shops and studios to consultants and local services, in the UK, the US and Pakistan. You get a fast, mobile-first site with your services, prices, contact form and Google Maps location, usually live within 3 weeks. Small business websites start from {price}.",
    problem:
      "Most customers look a business up on their phone before they get in touch. Without a clear website they can't see what you offer, what it costs or how to reach you, so they choose a business that shows it.",
    needs: [
      { title: "Your services and prices", text: "A page for what you offer, with prices or starting prices, so customers know what to expect." },
      { title: "Enquiries and bookings", text: "A contact or booking form and a WhatsApp button, so customers can reach you without phoning." },
      { title: "Set up for Google search", text: "Basic SEO, your Google Business Profile linked, and Google Maps on the contact page." },
      { title: "Fast on phones", text: "A mobile-first design that loads quickly, because most visitors arrive on a phone." },
      { title: "Easy to update", text: "A blog or simple editing for what changes often, or small edits each month on a care plan." },
      { title: "Room to grow", text: "Add an online store, integrations or an AI chat assistant later, without starting again." },
    ],
    serviceSlugs: ["websites", "integrations", "care-plans"],
    packageId: "starter",
    projectIndustries: [],
    faqs: [
      { question: "How much does a small business website cost?", answer: `Small business websites start from ${ukFrom("starter")} in the UK, ${usdFrom("starter")} in the US and ${pkrFrom("starter")} in Pakistan for up to 5 pages. You get a fixed quote before any work starts.` },
      { question: "How long does it take to build?", answer: "Most small business websites go live within 3 weeks, including a week for your revisions. The timeline in your quote depends on the number of pages and how quickly your content arrives." },
      { question: "My business isn't listed on your site. Can you still help?", answer: "Yes. We build websites for any small business. Tell us what you do and who your customers are, and we'll suggest the pages and features that fit." },
      { question: "Do I need a website if I have Instagram or Facebook?", answer: "A website shows up on Google, can't be taken away by a platform change, and puts your services, prices and contact details in one place. Your social profiles can link straight to it." },
    ],
    metaTitle: "Small Business Website Design",
    metaDescription: `Websites for any small business in the UK, the US and Pakistan: services, prices, enquiry forms and Google Maps. From ${ukFrom("starter")}, ${usdFrom("starter")} or ${pkrFrom("starter")}.`,
  },
]

export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug)
