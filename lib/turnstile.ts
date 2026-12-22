import { getEnv } from "@/lib/env"
import { resolveTurnstileSecret, resolveTurnstileSiteKey } from "@/lib/turnstile-keys"

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify"

// Error codes that mean our own setup is wrong (not the visitor). A visitor
// can't cause these, so they let the form through (rate limit and honeypot
// still apply) instead of silently rejecting every real lead.
const CONFIG_ERRORS = ["missing-input-secret", "invalid-input-secret"]

export type TurnstileConfig = {
  siteKey: string | undefined
  secret: string | undefined
}

// Server-side view of the keys, read at call time.
export function turnstileConfig(): TurnstileConfig {
  const siteKey = resolveTurnstileSiteKey({
    siteKey: process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY,
    vercelEnv: process.env.NEXT_PUBLIC_VERCEL_ENV,
    nodeEnv: process.env.NODE_ENV,
  })
  return { siteKey, secret: resolveTurnstileSecret(siteKey, getEnv().TURNSTILE_SECRET_KEY) }
}

// Cloudflare Turnstile check (siteverify). Returns true when the visitor
// passed, or when Turnstile is off for this environment.
export async function verifyTurnstile(token: string | undefined, ip: string) {
  const { siteKey, secret } = turnstileConfig()
  if (!siteKey) return true
  if (!secret) {
    console.error("[turnstile] TURNSTILE_SECRET_KEY is missing: forms are not bot-checked. Add it in Vercel and redeploy.")
    return true
  }
  if (!token) return false

  try {
    const body = new URLSearchParams({ secret, response: token })
    if (ip !== "unknown") body.set("remoteip", ip)
    const res = await fetch(SITEVERIFY_URL, {
      method: "POST",
      body,
      signal: AbortSignal.timeout(8000),
    })
    const data = (await res.json()) as { success?: boolean; "error-codes"?: string[] }
    if (data.success === true) return true

    const codes = data["error-codes"] ?? []
    if (codes.some((code) => CONFIG_ERRORS.includes(code))) {
      console.error(`[turnstile] Cloudflare rejected TURNSTILE_SECRET_KEY (${codes.join(", ")}): forms are not bot-checked. Copy the secret from the widget again.`)
      return true
    }
    console.warn(`[turnstile] Check failed: ${codes.join(", ") || "no reason given"}`)
    return false
  } catch (error) {
    console.error("[turnstile] Verification request failed", error)
    return false
  }
}
