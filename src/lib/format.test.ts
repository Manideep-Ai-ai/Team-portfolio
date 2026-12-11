import { describe, expect, it } from "vitest"
import { buildBrief, displayHost, initials, isEmail, isLinkedIn, isWebsite } from "./format"
import { team } from "@/data/team"

describe("format helpers", () => {
  it("makes initials from one or two names", () => {
    expect(initials("Manideep")).toBe("M")
    expect(initials("Sai Varun")).toBe("SV")
  })

  it("accepts real emails and rejects junk", () => {
    expect(isEmail("name@example.com")).toBe(true)
    expect(isEmail("")).toBe(false)
    expect(isEmail("no-at-sign.com")).toBe(false)
  })

  it("only accepts linkedin.com profile links", () => {
    expect(isLinkedIn("https://www.linkedin.com/in/some-name/")).toBe(true)
    expect(isLinkedIn("javascript:alert(1)")).toBe(false)
    expect(isLinkedIn("https://evil.com/in/x")).toBe(false)
  })

  it("accepts https websites only and shows a short host", () => {
    expect(isWebsite("https://manideepreddy.website/")).toBe(true)
    expect(isWebsite("http://insecure.site")).toBe(false)
    expect(isWebsite("javascript:alert(1)")).toBe(false)
    expect(isWebsite("not a url")).toBe(false)
    expect(displayHost("https://www.manideepreddy.website/")).toBe("manideepreddy.website")
  })

  it("builds a brief with fallbacks and picked people", () => {
    expect(buildBrief({ name: "", type: "UI/UX design", people: [], message: "" })).toContain("Team to suggest")
    const brief = buildBrief({ name: "Asha", type: "Web app or SaaS", people: [team[0]], message: "A booking app" })
    expect(brief).toContain("From: Asha")
    expect(brief).toContain("Manideep (Full stack developer & UI/UX designer)")
  })

  it("every team id referenced in content exists", async () => {
    const { services, process } = await import("@/data/content")
    const ids = new Set(team.map((m) => m.id))
    for (const id of [...services, ...process].flatMap((x) => x.people)) expect(ids.has(id)).toBe(true)
  })
})
