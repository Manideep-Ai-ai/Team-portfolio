import CarouselTv from "@/components/ui/carousel-tv"
import { projectSlides } from "@/data/slides"
import Title from "./Title"

export default function WorkSection() {
  return (
    <section className="band work" id="work">
      <div className="wrap">
        <div>
          <Title>What we have been building</Title>
          <p className="sub">A quick tour of the work the team ships. Each channel is one area: tap the numbers under the TV to switch.</p>
          <p className="note">Sample slides for now: swap them for real project screenshots in src/data/slides.ts.</p>
        </div>
        <div className="tvpanel">
          <div className="tv">
            <CarouselTv slides={projectSlides} duration={5000} pauseOnHover titleFont="Archivo, system-ui, sans-serif" />
          </div>
        </div>
      </div>
    </section>
  )
}
