import type { BlogPost } from "@/data/blog/types"
import { websiteCostPakistan } from "@/data/blog/website-cost-pakistan"
import { shopifyVsWoocommerce } from "@/data/blog/shopify-vs-woocommerce"
import { websiteVsInstagram } from "@/data/blog/website-vs-instagram"
import { websiteBuildTime } from "@/data/blog/website-build-time"
import { physioWebsiteCostUk } from "@/data/blog/physio-website-cost-uk"
import { cakeOrdersOnline } from "@/data/blog/cake-orders-online"

export type { BlogPost }

// Newest first. To add a guide: create a file like the others and list it here.
export const posts: BlogPost[] = [physioWebsiteCostUk, cakeOrdersOnline, websiteCostPakistan, shopifyVsWoocommerce, websiteVsInstagram, websiteBuildTime]

export const publishedPosts = () =>
  posts.filter((p) => p.published).sort((a, b) => b.dateUpdated.localeCompare(a.dateUpdated))

export const getPost = (slug: string) => posts.find((p) => p.slug === slug)
