import { byId } from "@/data/team"
import { initials } from "@/lib/format"

export default function PersonChips({ ids }: { ids: string[] }) {
  return (
    <div className="who">
      {ids.map((id) => {
        const m = byId(id)
        return (
          <span key={id}>
            <i style={{ background: m.color }}>{initials(m.name)}</i>
            {m.name}
          </span>
        )
      })}
    </div>
  )
}
