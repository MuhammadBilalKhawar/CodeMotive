import { Activity, CakeSlice, HeartPulse, Scissors, Shirt, ShoppingBag, Store, UtensilsCrossed, Wrench } from "lucide-react"
import type { Industry } from "@/data/industries"

export const industryIcons: Record<Industry["icon"], typeof Wrench> = {
  restaurant: UtensilsCrossed,
  salon: Scissors,
  clinic: HeartPulse,
  retail: ShoppingBag,
  home: Wrench,
  physio: Activity,
  bakery: CakeSlice,
  boutique: Shirt,
  business: Store,
}
