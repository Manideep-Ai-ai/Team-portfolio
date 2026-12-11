import type { Member } from "@/data/team"

export const initials = (name: string): string =>
  name.split(/\s+/).filter(Boolean).map((w) => w[0]).join("").slice(0, 2).toUpperCase()

export const isEmail = (v: string): boolean => /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/.test(v)

export const isLinkedIn = (v: string): boolean =>
  /^https:\/\/([a-z]{2,3}\.)?linkedin\.com\/in\/[A-Za-z0-9_%-]+\/?$/.test(v)

/** Only https links, so a typo or a javascript: URL never becomes a clickable link. */
export const isWebsite = (v: string): boolean => {
  try {
    return new URL(v).protocol === "https:"
  } catch {
    return false
  }
}

/** "https://www.name.site/" -> "name.site", for display. */
export const displayHost = (v: string): string => new URL(v).host.replace(/^www\./, "")

export interface BriefInput {
  name: string
  type: string
  people: Member[]
  message: string
}

export const buildBrief = ({ name, type, people, message }: BriefInput): string =>
  [
    "Project brief for DeltaCubes AI",
    `From: ${name.trim() || "(add your name)"}`,
    `Type: ${type}`,
    `People: ${people.length ? people.map((p) => `${p.name} (${p.role})`).join(", ") : "Team to suggest"}`,
    "",
    message.trim() || "(describe the project)",
  ].join("\n")
