import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"
import {
  TURNSTILE_SITE_KEY,
  TURNSTILE_TEST_SECRET_KEY,
  TURNSTILE_TEST_SITE_KEY,
  resolveTurnstileSecret,
  resolveTurnstileSiteKey,
} from "@/lib/turnstile-keys"
import { turnstileConfig, verifyTurnstile } from "@/lib/turnstile"
import { features } from "@/lib/env"

describe("resolveTurnstileSiteKey", () => {
  it("always uses the code-motive.dev widget on the live site", () => {
    expect(resolveTurnstileSiteKey({ vercelEnv: "production", nodeEnv: "production" })).toBe(TURNSTILE_SITE_KEY)
    // An old key left in Vercel can't override the live widget.
    expect(resolveTurnstileSiteKey({ vercelEnv: "production", siteKey: "0xOLDKEY" })).toBe(TURNSTILE_SITE_KEY)
  })

  it("uses Cloudflare's test key on previews and in next dev", () => {
    expect(resolveTurnstileSiteKey({ vercelEnv: "preview", nodeEnv: "production" })).toBe(TURNSTILE_TEST_SITE_KEY)
    expect(resolveTurnstileSiteKey({ nodeEnv: "development" })).toBe(TURNSTILE_TEST_SITE_KEY)
  })

  it("honours an explicit key outside production (e2e tests)", () => {
    expect(resolveTurnstileSiteKey({ siteKey: "1x00000000000000000000BB", nodeEnv: "production" })).toBe("1x00000000000000000000BB")
    expect(resolveTurnstileSiteKey({ siteKey: "  ", nodeEnv: "development" })).toBe(TURNSTILE_TEST_SITE_KEY)
  })

  it("is off in unit tests and a local build with no key", () => {
    expect(resolveTurnstileSiteKey({ nodeEnv: "test" })).toBeUndefined()
    expect(resolveTurnstileSiteKey({ nodeEnv: "production" })).toBeUndefined()
  })
})

describe("resolveTurnstileSecret", () => {
  it("pairs the test site key with the test secret", () => {
    expect(resolveTurnstileSecret(TURNSTILE_TEST_SITE_KEY, "real-secret")).toBe(TURNSTILE_TEST_SECRET_KEY)
  })
  it("needs TURNSTILE_SECRET_KEY for the real widget", () => {
    expect(resolveTurnstileSecret(TURNSTILE_SITE_KEY, " real-secret ")).toBe("real-secret")
    expect(resolveTurnstileSecret(TURNSTILE_SITE_KEY, "")).toBeUndefined()
    expect(resolveTurnstileSecret(undefined, "real-secret")).toBeUndefined()
  })
})

describe("verifyTurnstile", () => {
  const fetchMock = vi.fn()
  const reply = (data: object) => fetchMock.mockResolvedValueOnce(new Response(JSON.stringify(data)))
  const live = (secret = "live-secret") => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production")
    vi.stubEnv("TURNSTILE_SECRET_KEY", secret)
  }

  beforeEach(() => {
    fetchMock.mockReset()
    vi.stubGlobal("fetch", fetchMock)
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "")
    vi.stubEnv("NEXT_PUBLIC_TURNSTILE_SITE_KEY", "")
    vi.stubEnv("TURNSTILE_SECRET_KEY", "")
    vi.spyOn(console, "error").mockImplementation(() => {})
    vi.spyOn(console, "warn").mockImplementation(() => {})
  })
  afterEach(() => {
    vi.unstubAllEnvs()
    vi.unstubAllGlobals()
    vi.restoreAllMocks()
  })

  it("lets forms through without calling Cloudflare when Turnstile is off", async () => {
    expect(turnstileConfig().siteKey).toBeUndefined()
    expect(await verifyTurnstile(undefined, "10.0.0.1")).toBe(true)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("sends the live secret, token and visitor IP to siteverify", async () => {
    live()
    reply({ success: true, "error-codes": [] })
    expect(await verifyTurnstile("token-1", "10.0.0.1")).toBe(true)

    const [url, init] = fetchMock.mock.calls[0]
    expect(url).toBe("https://challenges.cloudflare.com/turnstile/v0/siteverify")
    expect(init.method).toBe("POST")
    const sent = new URLSearchParams(init.body)
    expect(sent.get("secret")).toBe("live-secret")
    expect(sent.get("response")).toBe("token-1")
    expect(sent.get("remoteip")).toBe("10.0.0.1")
  })

  it("leaves out remoteip when the IP is unknown", async () => {
    live()
    reply({ success: true })
    await verifyTurnstile("token-1", "unknown")
    expect(new URLSearchParams(fetchMock.mock.calls[0][1].body).has("remoteip")).toBe(false)
  })

  it("rejects a missing token on the live site", async () => {
    live()
    expect(await verifyTurnstile(undefined, "10.0.0.1")).toBe(false)
    expect(await verifyTurnstile("", "10.0.0.1")).toBe(false)
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it("rejects a failed, expired or reused token", async () => {
    live()
    reply({ success: false, "error-codes": ["invalid-input-response"] })
    expect(await verifyTurnstile("bad", "10.0.0.1")).toBe(false)
    reply({ success: false, "error-codes": ["timeout-or-duplicate"] })
    expect(await verifyTurnstile("reused", "10.0.0.1")).toBe(false)
  })

  it("rejects when Cloudflare can't be reached", async () => {
    live()
    fetchMock.mockRejectedValueOnce(new Error("network down"))
    expect(await verifyTurnstile("token-1", "10.0.0.1")).toBe(false)
  })

  it("doesn't block real leads when our secret is wrong, and logs it", async () => {
    live("wrong-secret")
    reply({ success: false, "error-codes": ["invalid-input-secret"] })
    expect(await verifyTurnstile("token-1", "10.0.0.1")).toBe(true)
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("rejected TURNSTILE_SECRET_KEY"))
  })

  it("doesn't block real leads when the secret isn't set yet, and logs it", async () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production")
    expect(await verifyTurnstile("token-1", "10.0.0.1")).toBe(true)
    expect(fetchMock).not.toHaveBeenCalled()
    expect(console.error).toHaveBeenCalledWith(expect.stringContaining("TURNSTILE_SECRET_KEY is missing"))
  })

  it("uses the test secret on preview deployments, never the live one", async () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "preview")
    vi.stubEnv("TURNSTILE_SECRET_KEY", "live-secret")
    reply({ success: true })
    expect(await verifyTurnstile("XXXX.DUMMY.TOKEN.XXXX", "10.0.0.1")).toBe(true)
    expect(new URLSearchParams(fetchMock.mock.calls[0][1].body).get("secret")).toBe(TURNSTILE_TEST_SECRET_KEY)
  })
})

describe("features().turnstile", () => {
  afterEach(() => vi.unstubAllEnvs())

  it("is on for the live site only once the secret is set", () => {
    vi.stubEnv("NEXT_PUBLIC_VERCEL_ENV", "production")
    vi.stubEnv("TURNSTILE_SECRET_KEY", "")
    expect(features().turnstile).toBe(false)
    vi.stubEnv("TURNSTILE_SECRET_KEY", "live-secret")
    expect(features().turnstile).toBe(true)
  })
})
