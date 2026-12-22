// Which Cloudflare Turnstile keys to use. Shared by the browser and the server
// so both sides always agree on whether the check is on.

// The code-motive.dev widget. Site keys are public; the secret key is not and
// lives only in the TURNSTILE_SECRET_KEY environment variable on Vercel.
export const TURNSTILE_SITE_KEY = "0x4AAAAAAFkSls8oFZwKBJqx"

// Cloudflare's documented always-pass test keys, for local dev, Vercel preview
// deployments and the end-to-end tests only. They never protect anything.
export const TURNSTILE_TEST_SITE_KEY = "1x00000000000000000000AA"
export const TURNSTILE_TEST_SECRET_KEY = "1x0000000000000000000000000000000AA"

export type TurnstileEnv = {
  /** NEXT_PUBLIC_TURNSTILE_SITE_KEY: overrides the key outside production (tests). */
  siteKey?: string
  /** NEXT_PUBLIC_VERCEL_ENV (set by Vercel): "production", "preview" or "development". Read the
   * same way in the browser and on the server, so the two never disagree. */
  vercelEnv?: string
  /** NODE_ENV */
  nodeEnv?: string
}

// - Live site (Vercel production): the real widget, always.
// - An explicit NEXT_PUBLIC_TURNSTILE_SITE_KEY elsewhere (the e2e tests).
// - Vercel previews and `next dev`: the test key, so the widget and the
//   server check run end to end without touching the real widget.
// - Anything else (unit tests, a local `next start` with no key): off.
export function resolveTurnstileSiteKey({ siteKey, vercelEnv, nodeEnv }: TurnstileEnv): string | undefined {
  if (vercelEnv === "production") return TURNSTILE_SITE_KEY
  const explicit = siteKey?.trim()
  if (explicit) return explicit
  if (vercelEnv === "preview" || vercelEnv === "development" || nodeEnv === "development") return TURNSTILE_TEST_SITE_KEY
  return undefined
}

// The secret that matches a site key. The test site key always pairs with the
// test secret; the real key needs TURNSTILE_SECRET_KEY.
export function resolveTurnstileSecret(siteKey: string | undefined, secretEnv: string | undefined): string | undefined {
  if (!siteKey) return undefined
  if (siteKey === TURNSTILE_TEST_SITE_KEY) return TURNSTILE_TEST_SECRET_KEY
  return secretEnv?.trim() || undefined
}
