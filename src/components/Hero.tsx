import { useMemo } from "react"
import AsteroidBeltPlanet from "@/components/ui/asteroid-belt-planet"
import { useMedia } from "@/lib/useMedia"

export default function Hero() {
  const narrow = useMedia("(max-width: 760px)")
  const params = useMemo(
    () => (narrow
      ? { center: [0.5, 0.3] as [number, number], size: 0.62 }
      : { center: [0.7, 0.46] as [number, number], size: 0.9 }),
    [narrow],
  )

  return (
    <header className="hero" id="top">
      <AsteroidBeltPlanet height="min(100svh, 860px)" params={params} aria-label="A cratered planet with a belt of asteroids. Drag to throw rocks.">
        <div className="hero-copy">
          <h1 data-shatter>The team behind DeltaCubes AI</h1>
          <p className="lede" data-shatter>
            Eight developers, designers and analysts in one crew. We build AI products for DeltaCubes AI and take on freelance projects as a team or one specialist at a time.
          </p>
          <div className="figs">
            <div><b>8</b><span>people</span></div>
            <div><b>6</b><span>disciplines</span></div>
            <div><b>2</b><span>ways to hire us</span></div>
          </div>
          <div className="cta">
            <a className="btn" href="#team">Meet the team</a>
            <a className="btn ghost" href="#work">See our work</a>
          </div>
          <p className="hint">Drag the belt, or grab a rock and throw it at the title.</p>
        </div>
      </AsteroidBeltPlanet>
      <div className="stripes" aria-hidden="true" />
    </header>
  )
}
