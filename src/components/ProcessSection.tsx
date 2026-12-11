import { process } from "@/data/content"
import PersonChips from "./PersonChips"
import Title from "./Title"

export default function ProcessSection() {
  return (
    <section className="band process" id="process">
      <div className="wrap">
        <Title>How we work</Title>
        <p className="sub">Five steps from first call to live product. You see working software every week, and you always know who owns each step.</p>
        <ol className="route">
          {process.map((step) => (
            <li key={step.title} className="station">
              <span className="dot" aria-hidden="true" />
              <h3>{step.title}</h3>
              <p>{step.text}</p>
              <p className="gets"><b>You get</b>{step.deliverable}</p>
              <PersonChips ids={step.people} />
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
