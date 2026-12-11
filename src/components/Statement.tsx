import { useEffect, useRef, type CSSProperties } from "react"

const TEXT =
  "Eight people, one crew. We design it, build it, ship it and measure it together, for DeltaCubes AI and for every team that hires us. Nobody works alone here: every piece holds up the next."

/** A large statement whose words light up one by one as it scrolls through the screen. */
export default function Statement() {
  const ref = useRef<HTMLElement>(null)
  const words = TEXT.split(" ")

  useEffect(() => {
    const el = ref.current
    if (!el) return
    let raf = 0
    const update = () => {
      raf = 0
      const r = el.getBoundingClientRect()
      const vh = innerHeight
      // 0 when the block's top reaches 85% of the screen, 1 when its bottom passes 45%
      const p = (vh * 0.85 - r.top) / (r.height + vh * 0.4)
      el.style.setProperty("--p", Math.min(1, Math.max(0, p)).toFixed(3))
    }
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(update) }
    update()
    addEventListener("scroll", onScroll, { passive: true })
    addEventListener("resize", onScroll)
    return () => {
      removeEventListener("scroll", onScroll)
      removeEventListener("resize", onScroll)
      cancelAnimationFrame(raf)
    }
  }, [])

  return (
    <section ref={ref} className="band statement" aria-label={TEXT} style={{ "--n": words.length } as CSSProperties}>
      <p className="wrap" aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} style={{ "--i": i } as CSSProperties}>{w} </span>
        ))}
      </p>
    </section>
  )
}
