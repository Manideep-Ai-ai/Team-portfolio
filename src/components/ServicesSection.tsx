import { services } from "@/data/content"
import PersonChips from "./PersonChips"
import Title from "./Title"

export default function ServicesSection() {
  return (
    <section className="band svc" id="services">
      <div className="wrap">
        <Title>What the team covers</Title>
        <p className="sub">Each service has named people behind it, so you know who you are working with from day one.</p>
        <div className="rows">
          {services.map((s) => (
            <div key={s.title} className="row">
              <h3>{s.title}</h3>
              <p>{s.text}</p>
              <PersonChips ids={s.people} />
            </div>
          ))}
        </div>
        <div className="modes">
          <div className="mode cut" style={{ background: "var(--org)" }}>
            <h3>DeltaCubes AI products</h3>
            <p>Our core work: designing, building and running the AI products that DeltaCubes AI ships, with the whole team on one roadmap.</p>
          </div>
          <div className="mode cut" style={{ background: "var(--wht)" }}>
            <h3>Freelance projects</h3>
            <p>Hire the full crew for a complete build, or bring in one specialist (a backend engineer, a designer, an analyst) to join your own team.</p>
          </div>
        </div>
      </div>
    </section>
  )
}
