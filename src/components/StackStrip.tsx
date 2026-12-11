import { stack } from "@/data/content"

const groupColor: Record<string, string> = {
  Frontend: "#FE8443",
  Backend: "#d00c0c",
  Language: "#efefef",
  Data: "#FE8443",
  DevOps: "#d00c0c",
  Cloud: "#efefef",
  AI: "#FE8443",
  Design: "#d00c0c",
}

function Row({ hidden = false }: { hidden?: boolean }) {
  return (
    <ul className="track" aria-hidden={hidden || undefined}>
      {stack.map((t) => (
        <li key={t.name}>
          <i style={{ background: groupColor[t.group] ?? "#efefef" }} />
          {t.name}
          <small>{t.group}</small>
        </li>
      ))}
    </ul>
  )
}

/** Endless strip: the list is rendered twice and slid by exactly one copy's width. */
export default function StackStrip() {
  return (
    <section className="stack" aria-label="Tools we use">
      <div className="marquee">
        <Row />
        <Row hidden />
      </div>
    </section>
  )
}
