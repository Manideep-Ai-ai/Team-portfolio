import { useEffect, useRef, useState } from "react"
import { DCT_PATH, DCT_VIEWBOX } from "./brand/dctPath"
import "@/styles/preloader.css"

/**
 * DCT intro, ported from asstes/dct-preloader.html.
 * The mark rises out of the sand, the tagline types in, progress creeps toward 90% until
 * the page has loaded, then two panels split open. Fires a "dct:ready" event when gone.
 */
const MIN_TIME = 2600
const MAX_TIME = 8000 // never hold the page longer than this, even if a slow asset never finishes
const TAGLINE = "DELTACUBES TEAM"

type Phase = "loading" | "leaving" | "done"

function useSparks(canvas: React.RefObject<HTMLCanvasElement | null>, active: boolean) {
  useEffect(() => {
    const cv = canvas.current
    const ctx = cv?.getContext("2d")
    if (!cv || !ctx || !active || matchMedia("(prefers-reduced-motion: reduce)").matches) return
    const dpr = Math.min(devicePixelRatio || 1, 2)
    const fit = () => { cv.width = innerWidth * dpr; cv.height = innerHeight * dpr }
    fit()
    addEventListener("resize", fit)
    type Spark = { x: number; y: number; vx: number; vy: number; r: number; life: number; max: number }
    let sparks: Spark[] = []
    const t0 = performance.now()
    let raf = 0
    const loop = () => {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      ctx.clearRect(0, 0, innerWidth, innerHeight)
      if (performance.now() - t0 > 900 && sparks.length < 45 && Math.random() < 0.5) {
        const w = Math.min(innerWidth * 0.7, 460)
        sparks = [...sparks, {
          x: innerWidth / 2 + (Math.random() - 0.5) * w, y: innerHeight / 2 + Math.random() * 0.3 * w * 0.4,
          vx: (Math.random() - 0.5) * 0.25, vy: -(0.25 + Math.random() * 0.6), r: 0.6 + Math.random() * 1.6, life: 0, max: 90 + Math.random() * 90,
        }]
      }
      sparks = sparks
        .map((p) => ({ ...p, life: p.life + 1, x: p.x + p.vx + Math.sin(p.life * 0.05) * 0.15, y: p.y + p.vy }))
        .filter((p) => p.life < p.max)
      for (const p of sparks) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.r, 0, 7)
        ctx.fillStyle = `rgba(254,${(132 + Math.random() * 40) | 0},67,${Math.sin((Math.PI * p.life) / p.max) * 0.8})`
        ctx.shadowBlur = 8
        ctx.shadowColor = "#FE8443"
        ctx.fill()
      }
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", fit) }
  }, [canvas, active])
}

// ponytail: add ?nointro to the URL to skip the intro while developing
const skipIntro = () => new URLSearchParams(location.search).has("nointro")
/** Tells the page the intro is gone: sets data-ready on <html> (CSS hooks) and fires "dct:ready". */
const announceReady = () => {
  document.documentElement.dataset.ready = ""
  document.dispatchEvent(new Event("dct:ready"))
}

export default function Preloader() {
  const [phase, setPhase] = useState<Phase>(() => (skipIntro() ? "done" : "loading"))
  const [progress, setProgress] = useState(0)
  const canvas = useRef<HTMLCanvasElement>(null)
  useSparks(canvas, phase !== "done")

  useEffect(() => {
    if (skipIntro()) {
      const t = window.setTimeout(announceReady, 0)
      return () => clearTimeout(t)
    }
    document.body.classList.add("dct-loading")
    let loaded = document.readyState === "complete"
    const onLoad = () => { loaded = true }
    addEventListener("load", onLoad)
    const start = performance.now()
    let last = start
    let p = 0
    let raf = 0
    const timers: number[] = []

    const leave = () => {
      setPhase("leaving")
      document.body.classList.remove("dct-loading")
      timers.push(window.setTimeout(() => {
        setPhase("done")
        announceReady()
      }, 1250))
    }
    const tick = () => {
      const now = performance.now()
      const elapsed = now - start
      const done = loaded || elapsed > MAX_TIME
      const target = done ? Math.min(1, elapsed / MIN_TIME) : Math.min(0.9, elapsed / (MIN_TIME * 1.4))
      // time-based easing, so slow frame rates don't stretch the intro
      p += (target - p) * (1 - Math.exp(-(now - last) / 180))
      last = now
      if (done && elapsed >= MIN_TIME && p > 0.985) {
        setProgress(1)
        timers.push(window.setTimeout(leave, 180))
        return
      }
      setProgress(p)
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      timers.forEach(clearTimeout)
      removeEventListener("load", onLoad)
      document.body.classList.remove("dct-loading")
    }
  }, [])

  if (phase === "done") return null

  return (
    <div id="dct-preloader" className={phase === "leaving" ? "is-leaving" : ""} aria-busy={phase === "loading"} aria-label="Loading DeltaCubes Team">
      <div className="dct-panel top" />
      <div className="dct-panel bot" />
      <div className="dct-flash" />
      <canvas ref={canvas} className="dct-sparks" />
      <div className="dct-stage">
        <svg className="dct-mark" viewBox={DCT_VIEWBOX} role="img" aria-label="DCT">
          <defs>
            <path id="dct-glyphs" d={DCT_PATH} />
            <clipPath id="dct-clip"><use href="#dct-glyphs" /></clipPath>
            <linearGradient id="dct-shine" x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#fff" stopOpacity="0" />
              <stop offset=".5" stopColor="#fff" stopOpacity=".75" />
              <stop offset="1" stopColor="#fff" stopOpacity="0" />
            </linearGradient>
          </defs>
          <use href="#dct-glyphs" fill="#FE8443" fillRule="evenodd" />
          <g clipPath="url(#dct-clip)">
            <rect className="dct-sheen" x="-460" y="-100" width="420" height="800" fill="url(#dct-shine)" />
          </g>
        </svg>
        <div className="dct-tag" aria-hidden="true">
          {[...TAGLINE].map((c, i) => (
            <span key={i} style={{ "--i": i } as React.CSSProperties}>{c === " " ? " " : c}</span>
          ))}
        </div>
        <div className="dct-progress"><i style={{ "--p": progress.toFixed(3) } as React.CSSProperties} /></div>
        <div className="dct-pct">{Math.round(progress * 100)}%</div>
      </div>
    </div>
  )
}
