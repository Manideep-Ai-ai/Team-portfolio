import type { TvSlide } from "@/components/ui/carousel-tv"

/* ponytail: sample slides drawn as SVG title cards in the brand colours.
   Replace each `src` with a real project screenshot (put the image in /public and use "./name.jpg"). */
const card = (bg: string, fg: string, art: string) =>
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 450"><rect width="600" height="450" fill="${bg}"/>${art.replace(/FG/g, fg)}</svg>`)

const bars = [120, 190, 150, 260, 220, 320].map((h, i) => `<rect x="${90 + i * 75}" y="${360 - h}" width="48" height="${h}" fill="FG" opacity="${0.45 + i * 0.1}"/>`).join("")

export const projectSlides: TvSlide[] = [
  {
    title: "AI products",
    description: "Assistants, copilots and automations built on large language models, from first prototype to production for DeltaCubes AI.",
    src: card("#050505", "#FE8443", `<rect x="80" y="90" width="300" height="80" rx="18" fill="FG"/><rect x="220" y="200" width="300" height="80" rx="18" fill="#efefef"/><rect x="80" y="310" width="220" height="60" rx="18" fill="FG" opacity=".6"/><circle cx="470" cy="120" r="34" fill="#d00c0c"/>`),
    alt: "Chat bubbles illustrating an AI assistant",
  },
  {
    title: "Web apps and SaaS",
    description: "Full stack products with the interface, APIs, database and admin tools built by one team.",
    src: card("#FE8443", "#050505", `<rect x="70" y="70" width="460" height="310" fill="#efefef" stroke="FG" stroke-width="8"/><rect x="70" y="70" width="460" height="44" fill="FG"/><rect x="100" y="150" width="140" height="200" fill="#d00c0c"/><rect x="270" y="150" width="230" height="40" fill="FG"/><rect x="270" y="210" width="190" height="24" fill="FG" opacity=".4"/><rect x="270" y="250" width="210" height="24" fill="FG" opacity=".4"/>`),
    alt: "Browser window illustrating a web app",
  },
  {
    title: "Data dashboards",
    description: "Reporting and analysis that turn product and business data into decisions.",
    src: card("#efefef", "#d00c0c", `${bars}<rect x="70" y="360" width="470" height="6" fill="#050505"/>`),
    alt: "Bar chart illustrating a data dashboard",
  },
  {
    title: "Cloud and DevOps",
    description: "Infrastructure, CI/CD and hands-on rollout inside the client's own environment.",
    src: card("#d00c0c", "#efefef", `<path d="M150 300a70 70 0 0 1 20-138 100 100 0 0 1 190-20 80 80 0 0 1 90 158z" fill="FG"/><path d="M300 200v150M260 310l40 40 40-40" stroke="#050505" stroke-width="16" fill="none"/>`),
    alt: "Cloud with an arrow illustrating deployment",
  },
  {
    title: "UI/UX design",
    description: "Research, user flows, wireframes and design systems that the developers build straight from.",
    src: card("#050505", "#efefef", `<rect x="90" y="80" width="160" height="290" rx="22" fill="none" stroke="FG" stroke-width="8"/><rect x="115" y="120" width="110" height="70" fill="#FE8443"/><rect x="115" y="210" width="110" height="16" fill="FG"/><rect x="115" y="240" width="80" height="16" fill="FG" opacity=".5"/><circle cx="410" cy="160" r="60" fill="#d00c0c"/><rect x="340" y="250" width="140" height="120" fill="#FE8443"/>`),
    alt: "Phone screen and shapes illustrating interface design",
  },
]
