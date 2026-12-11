import { useRef, useState, type FormEvent } from "react"
import { team } from "@/data/team"
import { buildBrief } from "@/lib/format"
import Title from "./Title"

const TYPES = [
  "Web app or SaaS",
  "AI product or integration",
  "UI/UX design",
  "Cloud and DevOps setup",
  "Data analysis and dashboards",
  "Something else",
]

export default function BriefForm() {
  const [name, setName] = useState("")
  const [type, setType] = useState(TYPES[0])
  const [picked, setPicked] = useState<string[]>([])
  const [message, setMessage] = useState("")
  const [status, setStatus] = useState("")
  const nameRef = useRef<HTMLInputElement>(null)

  const brief = buildBrief({ name, type, message, people: team.filter((m) => picked.includes(m.id)) })
  const toggle = (id: string) => setPicked((p) => (p.includes(id) ? p.filter((x) => x !== id) : [...p, id]))

  const submit = async (e: FormEvent) => {
    e.preventDefault()
    if (!name.trim()) {
      setStatus("Add your name first.")
      nameRef.current?.focus()
      return
    }
    try {
      await navigator.clipboard.writeText(brief)
      setStatus("Brief copied. Paste it into an email or message to us.")
    } catch {
      setStatus("Copy was blocked. Select the brief above and copy it by hand.")
    }
  }

  return (
    <section className="band brief" id="brief">
      <div className="wrap">
        <div>
          <Title>Tell us what you want to build</Title>
          <p className="sub">Pick the people you need and describe the project. We turn it into a short brief you can copy and send to us on any channel.</p>
          <p className="sub">Not sure who you need? Leave the picks empty and we will put the right people on it.</p>
        </div>
        <form onSubmit={submit} noValidate>
          <label htmlFor="fn">Your name
            <input id="fn" ref={nameRef} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setStatus("") }} />
          </label>
          <label htmlFor="ft">Project type
            <select id="ft" value={type} onChange={(e) => setType(e.target.value)}>
              {TYPES.map((t) => <option key={t}>{t}</option>)}
            </select>
          </label>
          <fieldset>
            <legend>People you want on it</legend>
            <div className="picks">
              {team.map((m) => (
                <label key={m.id} htmlFor={`p-${m.id}`}>
                  <input type="checkbox" id={`p-${m.id}`} checked={picked.includes(m.id)} onChange={() => toggle(m.id)} />
                  {m.name}
                </label>
              ))}
            </div>
          </fieldset>
          <label htmlFor="fm">About the project
            <textarea id="fm" placeholder="What it does, who it is for, and when you need it" value={message} onChange={(e) => setMessage(e.target.value)} />
          </label>
          <pre aria-live="polite">{brief}</pre>
          <div className="out">
            <button className="btn" type="submit">Copy brief</button>
            <span className="ok" role="status">{status}</span>
          </div>
        </form>
      </div>
    </section>
  )
}
