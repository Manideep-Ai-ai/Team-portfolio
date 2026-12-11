import { useRef, useState } from "react"
import { disciplines, team, type Discipline } from "@/data/team"
import CubeCluster from "./CubeCluster"
import MemberCard from "./MemberCard"
import Title from "./Title"

export default function TeamSection() {
  const [filter, setFilter] = useState<Discipline | "all">("all")
  const [hot, setHot] = useState<string | null>(null)
  const cards = useRef(new Map<string, HTMLElement>())

  const visible = (id: string) => filter === "all" || !!team.find((m) => m.id === id)?.disciplines.includes(filter as Discipline)
  const count = (k: Discipline | "all") => (k === "all" ? team.length : team.filter((m) => m.disciplines.includes(k)).length)

  const pick = (id: string) => {
    if (!visible(id)) setFilter("all")
    // wait a frame so a card un-hidden by the filter reset can scroll into view
    requestAnimationFrame(() => {
      const el = cards.current.get(id)
      el?.scrollIntoView({ block: "center", behavior: "smooth" })
      el?.focus({ preventScroll: true })
    })
  }

  return (
    <section className="band" id="team">
      <div className="wrap">
        <div className="teamhead">
          <div>
            <Title>Eight people, every layer of the stack</Title>
            <p className="sub">From the first wireframe to the production server and the dashboard that tracks it. Filter by discipline, or hover a person to find their cube.</p>
          </div>
          <CubeCluster hot={hot} visible={visible} onHover={setHot} onPick={pick} />
        </div>

        <div className="chips" role="group" aria-label="Filter by discipline">
          {disciplines.map((d) => (
            <button key={d.key} type="button" className="chip" aria-pressed={filter === d.key} onClick={() => setFilter(d.key)}>
              {d.label}<small>{count(d.key)}</small>
            </button>
          ))}
        </div>

        <div className="grid" onMouseLeave={() => setHot(null)}>
          {team.filter((m) => visible(m.id)).map((m) => (
            <MemberCard key={m.id} member={m} active={hot === m.id} onHover={setHot}
              ref={(el) => { if (el) cards.current.set(m.id, el); else cards.current.delete(m.id) }} />
          ))}
        </div>
        <p className="note">Initials stand in for headshots. Swap each coloured block for a photo when you have them.</p>
      </div>
    </section>
  )
}
