export interface Service {
  title: string
  text: string
  people: string[]
}

export const services: Service[] = [
  { title: "Product and UI/UX design", text: "Research, user flows, wireframes and a design system your developers can build from.", people: ["manideep"] },
  { title: "Web apps and SaaS builds", text: "Complete products built end to end: interface, APIs, database and admin tools.", people: ["manideep", "varun-reddy", "rahul", "apsra", "laxman", "harsha"] },
  { title: "Frontend engineering", text: "Fast, responsive, accessible interfaces that match the design.", people: ["manideep", "varun-reddy", "rahul", "apsra"] },
  { title: "Backend and APIs", text: "Data models, APIs, integrations and background jobs that scale with your users.", people: ["varun-reddy", "rahul", "laxman", "harsha"] },
  { title: "Cloud, DevOps and deployment", text: "Infrastructure, CI/CD pipelines and hands-on rollout inside your environment.", people: ["sai-varun"] },
  { title: "Data and analytics", text: "Reporting, dashboards and analysis that show what is working.", people: ["sowmya"] },
]

export interface Step {
  title: string
  text: string
  deliverable: string
  people: string[]
}

export const process: Step[] = [
  { title: "Discover", text: "We learn the problem, the users and the numbers that define success.", deliverable: "A one-page scope and plan", people: ["manideep", "sowmya"] },
  { title: "Design", text: "Flows, wireframes and a clickable prototype you can react to early.", deliverable: "Prototype and design system", people: ["manideep", "apsra"] },
  { title: "Build", text: "Short sprints with a working demo at the end of every one.", deliverable: "Weekly demos on a live link", people: ["varun-reddy", "rahul", "apsra", "laxman", "harsha"] },
  { title: "Ship", text: "Infrastructure, CI/CD and rollout inside your environment.", deliverable: "Production launch", people: ["sai-varun"] },
  { title: "Measure", text: "Dashboards on real usage, then the next round of improvements.", deliverable: "Live metrics and next steps", people: ["sowmya"] },
]

/* ponytail: a typical stack for these roles. Edit to the tools the team really uses. */
export const stack: { name: string; group: string }[] = [
  { name: "React", group: "Frontend" },
  { name: "Next.js", group: "Frontend" },
  { name: "TypeScript", group: "Language" },
  { name: "Tailwind CSS", group: "Frontend" },
  { name: "Node.js", group: "Backend" },
  { name: "Python", group: "Language" },
  { name: "FastAPI", group: "Backend" },
  { name: "PostgreSQL", group: "Data" },
  { name: "MongoDB", group: "Data" },
  { name: "Redis", group: "Data" },
  { name: "Docker", group: "DevOps" },
  { name: "Kubernetes", group: "DevOps" },
  { name: "AWS", group: "Cloud" },
  { name: "GitHub Actions", group: "DevOps" },
  { name: "LLM APIs", group: "AI" },
  { name: "Figma", group: "Design" },
  { name: "Power BI", group: "Data" },
]
