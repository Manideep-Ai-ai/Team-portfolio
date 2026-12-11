export type Discipline = "fullstack" | "frontend" | "backend" | "design" | "devops" | "data"

export interface Member {
  id: string
  name: string
  role: string
  disciplines: Discipline[]
  color: string
  about: string
  tags: string[]
  /** Leave empty until you have the real address. Empty values are hidden. */
  email: string
  /** Full profile URL, e.g. https://www.linkedin.com/in/name. Empty values are hidden. */
  linkedin: string
  /** Personal site or portfolio (https). Optional. */
  website?: string
}

export const COLORS = { red: "#d00c0c", orange: "#FE8443", black: "#262626" } as const

export const team: Member[] = [
  { id: "manideep", name: "Manideep", role: "Full stack developer & UI/UX designer", disciplines: ["fullstack", "design"], color: COLORS.orange,
    about: "Designs the product and builds it: user flows, wireframes and design systems, then the front end and the APIs behind it.",
    tags: ["UI/UX", "Front end", "Back end", "Design systems"], email: "", linkedin: "", website: "https://manideepreddy.website/" },
  { id: "varun-reddy", name: "Varun Reddy", role: "Full stack developer", disciplines: ["fullstack"], color: COLORS.red,
    about: "Builds features end to end, from the interface to the database, and keeps the codebase in shape as it grows.",
    tags: ["Front end", "Back end", "Databases"], email: "", linkedin: "" },
  { id: "rahul", name: "Rahul", role: "Full stack developer", disciplines: ["fullstack"], color: COLORS.black,
    about: "Ships complete features across client and server, and wires in the third-party services a product depends on.",
    tags: ["Front end", "Back end", "Integrations"], email: "", linkedin: "" },
  { id: "sai-varun", name: "Sai Varun", role: "DevOps & forward deployed engineer", disciplines: ["devops"], color: COLORS.orange,
    about: "Runs the infrastructure and deployments, and works on site with clients to get our products live inside their systems.",
    tags: ["Cloud", "CI/CD", "Deployment", "Client rollout"], email: "", linkedin: "" },
  { id: "sowmya", name: "Sowmya", role: "Data analyst", disciplines: ["data"], color: COLORS.red,
    about: "Turns product and business data into reports and dashboards, and finds the numbers that should change a decision.",
    tags: ["Analysis", "Dashboards", "Reporting"], email: "", linkedin: "" },
  { id: "apsra", name: "Apsra", role: "Frontend developer", disciplines: ["frontend"], color: COLORS.black,
    about: "Builds the interfaces people touch: responsive, accessible screens that match the design down to the spacing.",
    tags: ["Interfaces", "Responsive", "Accessibility"], email: "", linkedin: "" },
  { id: "laxman", name: "Laxman", role: "Backend developer", disciplines: ["backend"], color: COLORS.orange,
    about: "Designs APIs and data models, and builds the services that hold the business logic together.",
    tags: ["APIs", "Data models", "Services"], email: "", linkedin: "" },
  { id: "harsha", name: "Harsha", role: "Backend developer", disciplines: ["backend"], color: COLORS.red,
    about: "Builds and tunes server-side systems: endpoints, background jobs and the performance work that keeps them fast.",
    tags: ["APIs", "Background jobs", "Performance"], email: "", linkedin: "" },
]

export const disciplines: { key: Discipline | "all"; label: string }[] = [
  { key: "all", label: "All" },
  { key: "fullstack", label: "Full stack" },
  { key: "frontend", label: "Frontend" },
  { key: "backend", label: "Backend" },
  { key: "design", label: "UI/UX" },
  { key: "devops", label: "DevOps & FDE" },
  { key: "data", label: "Data" },
]

export const byId = (id: string): Member => {
  const m = team.find((t) => t.id === id)
  if (!m) throw new Error(`Unknown team member id: ${id}`)
  return m
}
