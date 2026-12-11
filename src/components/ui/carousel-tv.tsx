"use client"

import * as React from "react"
import { AnimatePresence, motion, useReducedMotion } from "framer-motion"

/**
 * Carousel TV — a retro television whose screen cycles through slides.
 * Under it, a strip of numbered dots: the active one fills a loading ring,
 * and when the ring closes the TV changes channel. Click or tap any number
 * to jump there. Title and description fade up for each slide.
 *
 * Rebuilt in React from Zaid Karigar's Framer component "Carousel TV".
 * The TV artwork is the original SVG; ids are scoped per instance.
 */

export type TvSlide = {
  title: string
  description: string
  /** Image, GIF or video (mp4/webm) shown on the screen. */
  src: string
  alt?: string
}

export type CarouselTvProps = {
  slides?: TvSlide[]
  /** Milliseconds each slide stays on before the ring closes. */
  duration?: number
  autoPlay?: boolean
  /** Pause the ring while the pointer is over the component. */
  pauseOnHover?: boolean
  /** Brief static between channels. */
  staticFlash?: boolean
  /** Font for the slide title. */
  titleFont?: string
  onChange?: (index: number) => void
  className?: string
}

export const DEFAULT_TV_SLIDES: TvSlide[] = [
  {
    title: "Revolve",
    description:
      "Designed a distinctive brand logo for a real estate business, creating a visual identity that reflects the brand’s personality and builds a sense of trust and professionalism.",
    src: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=600&q=80",
  },
  {
    title: "Northwind",
    description:
      "A calm, editorial website for a travel studio: big photography, quiet type and a booking flow that stays out of the way.",
    src: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=600&q=80",
  },
  {
    title: "Whisker Co.",
    description:
      "Packaging and a playful mascot system for a small pet-food brand, built to stand out on a crowded shelf.",
    src: "https://images.unsplash.com/photo-1518791841217-8f162f1e1131?w=600&q=80",
  },
  {
    title: "Project MChrome",
    description:
      "Created custom micro graphics for the brand, adding small visual details that bring its identity to life and keep the overall look consistent.",
    src: "https://images.unsplash.com/photo-1469474968028-56623f02e42e?w=600&q=80",
  },
  {
    title: "Summit",
    description:
      "Motion identity for an outdoor festival: a logo that climbs, posters that shift with the time of day, and a set of looping social clips.",
    src: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=600&q=80",
  },
  {
    title: "Canopy",
    description:
      "A field guide app for weekend hikers, with offline maps and a gentle illustrated style for every trail.",
    src: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=600&q=80",
  },
]

const isVideo = (src: string) => /\.(mp4|webm|mov)(\?|#|$)/i.test(src)

function useNoise() {
  const [url, setUrl] = React.useState<string | null>(null)
  React.useEffect(() => {
    const c = document.createElement("canvas")
    c.width = c.height = 128
    const ctx = c.getContext("2d")
    if (!ctx) return
    const img = ctx.createImageData(128, 128)
    for (let i = 0; i < img.data.length; i += 4) {
      const v = Math.random() * 255
      img.data[i] = img.data[i + 1] = img.data[i + 2] = v
      img.data[i + 3] = 255
    }
    ctx.putImageData(img, 0, 0)
    setUrl(c.toDataURL())
  }, [])
  return url
}

const styles = `
@keyframes ctv-static {
  0% { opacity: .9; background-position: 0 0 }
  25% { background-position: -37px 21px }
  50% { opacity: .7; background-position: 53px -18px }
  75% { background-position: -11px 64px }
  100% { opacity: 0; background-position: 29px 7px }
}
.ctv-static { animation: ctv-static 260ms steps(4) both }
`

export default function CarouselTv({
  slides = DEFAULT_TV_SLIDES,
  duration = 4000,
  autoPlay = true,
  pauseOnHover = false,
  staticFlash = true,
  titleFont = '"EB Garamond", "EB Garamond Placeholder", Garamond, serif',
  onChange,
  className = "",
}: CarouselTvProps) {
  const list = slides.length ? slides : DEFAULT_TV_SLIDES
  const count = list.length
  const u = React.useId().replace(/:/g, "")
  const reduced = useReducedMotion()
  const noise = useNoise()

  const [index, setIndex] = React.useState(0)
  const [hovered, setHovered] = React.useState(false)
  const [changes, setChanges] = React.useState(0)

  const go = React.useCallback(
    (next: number) => {
      const i = ((next % count) + count) % count
      setIndex(i)
      setChanges((c) => c + 1)
      elapsed.current = 0
      onChange?.(i)
    },
    [count, onChange],
  )

  // Loading ring: driven by rAF and written straight to the circle, so the
  // component doesn't re-render sixty times a second.
  const elapsed = React.useRef(0)
  const ringRef = React.useRef<SVGCircleElement | null>(null)
  const paused = !autoPlay || (pauseOnHover && hovered)
  const indexRef = React.useRef(index)
  indexRef.current = index

  React.useEffect(() => {
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      const dt = last ? Math.min(now - last, 100) : 0
      last = now
      if (!paused) elapsed.current += dt
      const p = Math.min(elapsed.current / duration, 1)
      ringRef.current?.setAttribute("stroke-dasharray", `${p} 1`)
      if (p >= 1 && !paused) {
        go(indexRef.current + 1)
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [paused, duration, go])

  // Keep the active number centred in the strip.
  const viewportRef = React.useRef<HTMLDivElement>(null)
  const btnRefs = React.useRef<(HTMLDivElement | null)[]>([])
  const [shift, setShift] = React.useState(0)
  React.useLayoutEffect(() => {
    const measure = () => {
      const vp = viewportRef.current
      const b = btnRefs.current[index]
      if (!vp || !b) return
      setShift(vp.clientWidth / 2 - (b.offsetLeft + b.offsetWidth / 2))
    }
    measure()
    const ro = new ResizeObserver(measure)
    if (viewportRef.current) ro.observe(viewportRef.current)
    return () => ro.disconnect()
  }, [index, count])

  const onKey = (e: React.KeyboardEvent) => {
    if (e.key === "ArrowRight") { e.preventDefault(); go(index + 1) }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(index - 1) }
  }

  const slide = list[index]

  const screen = (
    <foreignObject x="28.1" y="24.5" width="248" height="181" clipPath={`url(#${u}-screen)`}>
      <div style={{ position: "relative", width: "100%", height: "100%", background: "#171717", overflow: "hidden" }}>
        <AnimatePresence initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.3 }}
            style={{ position: "absolute", inset: 0 }}
          >
            {isVideo(slide.src) ? (
              <video src={slide.src} autoPlay muted loop playsInline
                style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
            ) : (
              <img src={slide.src} alt={slide.alt ?? slide.title} draggable={false}
                style={{ width: "100%", height: "100%", objectFit: "cover", objectPosition: "center", display: "block" }} />
            )}
          </motion.div>
        </AnimatePresence>
        {staticFlash && !reduced && noise && changes > 0 && (
          <div key={changes} className="ctv-static"
            style={{ position: "absolute", inset: 0, backgroundImage: `url(${noise})`, mixBlendMode: "screen", pointerEvents: "none" }} />
        )}
      </div>
    </foreignObject>
  )

  return (
    <div
      className={className}
      style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", boxSizing: "border-box", marginInline: "auto" }}
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
    >
      <style>{styles}</style>

      <div style={{ position: "relative", width: "100%" }}>
        <svg viewBox="0 0 377 243" fill="none" xmlns="http://www.w3.org/2000/svg"
          role="img" aria-label={`TV showing ${slide.title}`}
          style={{ display: "block", width: "100%", height: "auto" }}>
      <g><g><mask id={`${u}-a19`} fill="white"><path d="M30.1006 242.5H347.101C350.967 242.5 354.101 239.366 354.101 235.5H23.1006C23.1006 239.366 26.2346 242.5 30.1006 242.5Z"/></mask><path d="M30.1006 242.5H347.101C350.967 242.5 354.101 239.366 354.101 235.5H23.1006C23.1006 239.366 26.2346 242.5 30.1006 242.5Z" fill="#737373" stroke="#737373" strokeWidth="2" mask={`url(#${u}-a19)`}/></g><g filter={`url(#${u}-a2)`}><path d="M3.10059 8.5C3.10059 4.08172 6.68231 0.5 11.1006 0.5H365.101C369.519 0.5 373.101 4.08172 373.101 8.5V223.5H3.10059V8.5Z" fill={`url(#${u}-a13)`}/></g><path d="M372.601 8.5C372.601 4.35787 369.243 1 365.101 1H11.1006C6.95845 1 3.60059 4.35786 3.60059 8.5V223H372.601V8.5ZM373.601 224H2.60059V8.5C2.60059 3.80558 6.40617 0 11.1006 0H365.101C369.795 0 373.601 3.80558 373.601 8.5V224Z" fill="#D4D4D4"/><g><g filter={`url(#${u}-a4)`}><path d="M299.101 15.5C299.101 12.7386 301.339 10.5 304.101 10.5H359.101C361.862 10.5 364.101 12.7386 364.101 15.5V210.5C364.101 213.261 361.862 215.5 359.101 215.5H304.101C301.339 215.5 299.101 213.261 299.101 210.5V15.5Z" fill={`url(#${u}-a14)`}/></g><path d="M363.601 15.5C363.601 13.0147 361.586 11 359.101 11H304.101C301.615 11 299.601 13.0147 299.601 15.5V210.5C299.601 212.985 301.615 215 304.101 215H359.101C361.586 215 363.601 212.985 363.601 210.5V15.5ZM364.601 210.5C364.601 213.538 362.138 216 359.101 216H304.101C301.063 216 298.601 213.538 298.601 210.5V15.5C298.601 12.4624 301.063 10 304.101 10H359.101C362.138 10 364.601 12.4624 364.601 15.5V210.5Z" fill="#737373"/><g><g filter={`url(#${u}-a5)`}><rect x="301.601" y="116.5" width="60" height="89" rx="5" fill={`url(#${u}-a15)`}/></g><rect x="302.101" y="117" width="59" height="88" rx="4.5" stroke="#737373"/></g><g><g><circle cx="341.101" cy="139" r="17" fill={`url(#${u}-a16)`} stroke="#737373"/><g><g id={`${u}-a1`}><circle cx="341.035" cy="125.535" r="1" fill="#D4D4D4"/></g><use href={`#${u}-a1`} transform="translate(129.577 -162.227) rotate(32.7273)"/><use href={`#${u}-a1`} transform="translate(326.29 -228.646) rotate(65.4545)"/><use href={`#${u}-a1`} transform="translate(527.685 -178.171) rotate(98.1818)"/><use href={`#${u}-a1`} transform="translate(669.82 -26.8259) rotate(130.909)"/><use href={`#${u}-a1`} transform="translate(707.568 177.338) rotate(163.636)"/><use href={`#${u}-a1`} transform="translate(628.945 369.499) rotate(-163.636)"/><use href={`#${u}-a1`} transform="translate(458.912 488.649) rotate(-130.909)"/><use href={`#${u}-a1`} transform="translate(251.455 496.957) rotate(-98.1818)"/><use href={`#${u}-a1`} transform="translate(72.4385 391.787) rotate(-65.4546)"/><use href={`#${u}-a1`} transform="translate(-21.3003 206.528) rotate(-32.7273)"/></g><g><circle cx="341.101" cy="139" r="9.5" stroke="#737373"/><g filter={`url(#${u}-a6)`}><path d="M342.601 146.5C342.601 147.052 342.153 147.5 341.601 147.5H340.601C340.048 147.5 339.601 147.052 339.601 146.5V133.342L341.101 130.5L342.601 133.342V146.5Z" fill="#FAFAFA"/></g></g></g><g><rect x="336.101" y="158.5" width="10" height="5" fill="#404040"/><rect x="339.101" y="159.5" width="4" height="3" fill="#D4D4D4"/></g><g><circle cx="341.101" cy="183" r="17" fill={`url(#${u}-a17)`} stroke="#737373"/><g><g id={`${u}-a0`}><circle cx="341.035" cy="169.535" r="1" fill="#D4D4D4"/></g><use href={`#${u}-a0`} transform="translate(153.365 -155.242) rotate(32.7273)"/><use href={`#${u}-a0`} transform="translate(366.314 -202.925) rotate(65.4545)"/><use href={`#${u}-a0`} transform="translate(571.237 -127.909) rotate(98.1818)"/><use href={`#${u}-a0`} transform="translate(703.073 45.988) rotate(130.909)"/><use href={`#${u}-a0`} transform="translate(719.964 263.555) rotate(163.636)"/><use href={`#${u}-a0`} transform="translate(616.548 455.717) rotate(-163.636)"/><use href={`#${u}-a0`} transform="translate(425.659 561.463) rotate(-130.909)"/><use href={`#${u}-a0`} transform="translate(207.903 547.219) rotate(-98.1818)"/><use href={`#${u}-a0`} transform="translate(32.4146 417.509) rotate(-65.4546)"/><use href={`#${u}-a0`} transform="translate(-45.0885 213.513) rotate(-32.7273)"/></g><g><circle cx="341.101" cy="183" r="9.5" stroke="#737373"/><g filter={`url(#${u}-a7)`}><path d="M342.601 190.5C342.601 191.052 342.153 191.5 341.601 191.5H340.601C340.048 191.5 339.601 191.052 339.601 190.5V177.342L341.101 174.5L342.601 177.342V190.5Z" fill="#FAFAFA"/></g></g></g></g><g><mask id={`${u}-a20`} fill="white"><path d="M302.601 120.5H316.601C319.362 120.5 321.601 122.739 321.601 125.5V196.5C321.601 199.261 319.362 201.5 316.601 201.5H302.601V120.5Z"/></mask><path d="M302.601 120.5H316.601C319.362 120.5 321.601 122.739 321.601 125.5V196.5C321.601 199.261 319.362 201.5 316.601 201.5H302.601V120.5Z" fill="#171717"/><path d="M302.601 119.5H316.601C319.914 119.5 322.601 122.186 322.601 125.5H320.601C320.601 123.291 318.81 121.5 316.601 121.5H302.601V119.5ZM322.601 196.5C322.601 199.814 319.914 202.5 316.601 202.5H302.601V200.5H316.601C318.81 200.5 320.601 198.709 320.601 196.5H322.601ZM320.601 196.5M302.601 201.5V120.5V201.5M316.601 119.5C319.914 119.5 322.601 122.186 322.601 125.5V196.5C322.601 199.814 319.914 202.5 316.601 202.5V200.5C318.81 200.5 320.601 198.709 320.601 196.5V125.5C320.601 123.291 318.81 121.5 316.601 121.5V119.5Z" fill="#737373" mask={`url(#${u}-a20)`}/></g><g><g><circle cx="311.101" cy="128.5" r="4.5" fill="#171717" stroke="#737373"/><g><g filter={`url(#${u}-a8)`}><circle cx="311.101" cy="128.5" r="3" fill="#D4D4D4"/></g><circle cx="311.101" cy="128.5" r="2.5" stroke="#D4D4D4"/></g></g><g><circle cx="311.101" cy="144.5" r="4.5" fill="#171717" stroke="#737373"/><g><g filter={`url(#${u}-a9)`}><circle cx="311.101" cy="144.5" r="3" fill="#D4D4D4"/></g><circle cx="311.101" cy="144.5" r="2.5" stroke="#D4D4D4"/></g></g><g><circle cx="311.101" cy="160.5" r="4.5" fill="#171717" stroke="#737373"/><g><g filter={`url(#${u}-a10)`}><circle cx="311.101" cy="160.5" r="3" fill="#D4D4D4"/></g><circle cx="311.101" cy="160.5" r="2.5" stroke="#D4D4D4"/></g></g><g><circle cx="311.101" cy="176.5" r="4.5" fill="#171717" stroke="#737373"/><g><g filter={`url(#${u}-a11)`}><circle cx="311.101" cy="176.5" r="3" fill="#D4D4D4"/></g><circle cx="311.101" cy="176.5" r="2.5" stroke="#D4D4D4"/></g></g><g><circle cx="311.101" cy="192.5" r="4.5" fill="#171717" stroke="#737373"/><g><g filter={`url(#${u}-a12)`}><circle cx="311.101" cy="192.5" r="3" fill="#D4D4D4"/></g><circle cx="311.101" cy="192.5" r="2.5" stroke="#D4D4D4"/></g></g></g><line x1="300.101" y1="18" x2="363.101" y2="18" stroke="#737373"/><line x1="300.101" y1="208" x2="363.101" y2="208" stroke="#737373"/><g><line x1="300.101" y1="22" x2="363.101" y2="22" stroke="#737373"/><line x1="300.101" y1="26" x2="363.101" y2="26" stroke="#737373"/><line x1="300.101" y1="30" x2="363.101" y2="30" stroke="#737373"/><line x1="300.101" y1="34" x2="363.101" y2="34" stroke="#737373"/><line x1="300.101" y1="38" x2="363.101" y2="38" stroke="#737373"/><line x1="300.101" y1="42" x2="363.101" y2="42" stroke="#737373"/><line x1="300.101" y1="46" x2="363.101" y2="46" stroke="#737373"/><line x1="300.101" y1="50" x2="363.101" y2="50" stroke="#737373"/><line x1="300.101" y1="54" x2="363.101" y2="54" stroke="#737373"/><line x1="300.101" y1="58" x2="363.101" y2="58" stroke="#737373"/><line x1="300.101" y1="62" x2="363.101" y2="62" stroke="#737373"/><line x1="300.101" y1="66" x2="363.101" y2="66" stroke="#737373"/><line x1="300.101" y1="70" x2="363.101" y2="70" stroke="#737373"/><line x1="300.101" y1="74" x2="363.101" y2="74" stroke="#737373"/><line x1="300.101" y1="78" x2="363.101" y2="78" stroke="#737373"/><line x1="300.101" y1="82" x2="363.101" y2="82" stroke="#737373"/><line x1="300.101" y1="86" x2="363.101" y2="86" stroke="#737373"/><line x1="300.101" y1="90" x2="363.101" y2="90" stroke="#737373"/><line x1="300.101" y1="94" x2="363.101" y2="94" stroke="#737373"/><line x1="300.101" y1="98" x2="363.101" y2="98" stroke="#737373"/><line x1="300.101" y1="102" x2="363.101" y2="102" stroke="#737373"/></g></g><g><g filter={`url(#${u}-a3)`}><path d="M13.1006 15.5C13.1006 12.7386 15.3392 10.5 18.1006 10.5H287.101C289.862 10.5 292.101 12.7386 292.101 15.5V210.5C292.101 213.261 289.862 215.5 287.101 215.5H18.1006C15.3392 215.5 13.1006 213.261 13.1006 210.5V15.5Z" fill="#D9D9D9"/></g><path d="M291.601 15.5C291.601 13.0147 289.586 11 287.101 11H18.1006C15.6153 11 13.6006 13.0147 13.6006 15.5V210.5C13.6006 212.985 15.6153 215 18.1006 215H287.101C289.586 215 291.601 212.985 291.601 210.5V15.5ZM292.601 210.5C292.601 213.538 290.138 216 287.101 216H18.1006C15.063 216 12.6006 213.538 12.6006 210.5V15.5C12.6006 12.4624 15.063 10 18.1006 10H287.101C290.138 10 292.601 12.4624 292.601 15.5V210.5Z" fill="#A1A1A1"/><g><mask id={`${u}-a21`} fill="white"><path d="M26.7297 28.7302C26.9398 26.2781 28.8645 24.3855 31.3209 24.2329C47.9961 23.1966 110.438 19.5 152.601 19.5C194.764 19.5 257.205 23.1966 273.88 24.2329C276.337 24.3855 278.261 26.278 278.472 28.73C279.629 42.2411 283.101 85.1865 283.101 114.5C283.101 143.814 279.629 186.759 278.472 200.27C278.261 202.722 276.337 204.615 273.88 204.767C257.207 205.803 194.775 209.5 152.601 209.5C110.426 209.5 47.9944 205.803 31.3208 204.767C28.8645 204.615 26.9398 202.722 26.7297 200.27C25.5719 186.757 22.1006 143.802 22.1006 114.5C22.1006 85.1985 25.5718 42.2434 26.7297 28.7302Z"/></mask><path d="M26.7297 28.7302C26.9398 26.2781 28.8645 24.3855 31.3209 24.2329C47.9961 23.1966 110.438 19.5 152.601 19.5C194.764 19.5 257.205 23.1966 273.88 24.2329C276.337 24.3855 278.261 26.278 278.472 28.73C279.629 42.2411 283.101 85.1865 283.101 114.5C283.101 143.814 279.629 186.759 278.472 200.27C278.261 202.722 276.337 204.615 273.88 204.767C257.207 205.803 194.775 209.5 152.601 209.5C110.426 209.5 47.9944 205.803 31.3208 204.767C28.8645 204.615 26.9398 202.722 26.7297 200.27C25.5719 186.757 22.1006 143.802 22.1006 114.5C22.1006 85.1985 25.5718 42.2434 26.7297 28.7302Z" fill="#171717" stroke="#737373" strokeWidth="2" mask={`url(#${u}-a21)`}/></g><path d="M32.1237 37.7726C32.5273 32.8667 36.4348 29.0306 41.3482 28.7334C61.8707 27.4921 115.172 24.5 152.101 24.5C189.03 24.5 242.331 27.4922 262.853 28.7334C267.767 29.0306 271.674 32.8667 272.078 37.7724C273.409 53.949 276.101 89.7734 276.101 115C276.101 140.227 273.409 176.051 272.078 192.228C271.674 197.133 267.767 200.969 262.853 201.267C242.333 202.508 189.039 205.5 152.101 205.5C115.162 205.5 61.8685 202.508 41.3481 201.267C36.4347 200.969 32.5273 197.133 32.1237 192.228C30.7924 176.048 28.1006 140.217 28.1006 115C28.1006 89.7833 30.7924 53.9517 32.1237 37.7726Z"/>{screen}</g><path d="M0.600586 236.5L3.18027 222.5H373.101L375.601 236.5H0.600586Z" fill={`url(#${u}-a18)`} stroke="#D4D4D4"/></g><defs><clipPath id={`${u}-screen`}><path d="M32.1237 37.7726C32.5273 32.8667 36.4348 29.0306 41.3482 28.7334C61.8707 27.4921 115.172 24.5 152.101 24.5C189.03 24.5 242.331 27.4922 262.853 28.7334C267.767 29.0306 271.674 32.8667 272.078 37.7724C273.409 53.949 276.101 89.7734 276.101 115C276.101 140.227 273.409 176.051 272.078 192.228C271.674 197.133 267.767 200.969 262.853 201.267C242.333 202.508 189.039 205.5 152.101 205.5C115.162 205.5 61.8685 202.508 41.3481 201.267C36.4347 200.969 32.5273 197.133 32.1237 192.228C30.7924 176.048 28.1006 140.217 28.1006 115C28.1006 89.7833 30.7924 53.9517 32.1237 37.7726Z"/></clipPath><filter id={`${u}-a2`} x="3.10059" y="-6.5" width="370" height="233" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="3"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0.960784 0 0 0 0 0.960784 0 0 0 0 0.960784 0 0 0 1 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="-7"/><feGaussianBlur stdDeviation="3.5"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0.45098 0 0 0 0 0.45098 0 0 0 0 0.45098 0 0 0 1 0"/><feBlend mode="normal" in2="effect1_innerShadow_522_73" result="effect2_innerShadow_522_73"/></filter><filter id={`${u}-a4`} x="299.101" y="10.5" width="65" height="210" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="5"/><feGaussianBlur stdDeviation="7.1"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0.0392157 0 0 0 0 0.0392157 0 0 0 0 0.0392157 0 0 0 1 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a5`} x="301.601" y="116.5" width="60" height="93" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="4"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a6`} x="339.601" y="127.5" width="3" height="20" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a7`} x="339.601" y="171.5" width="3" height="20" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a8`} x="308.101" y="125.5" width="6" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="4"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a9`} x="308.101" y="141.5" width="6" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="4"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a10`} x="308.101" y="157.5" width="6" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="4"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a11`} x="308.101" y="173.5" width="6" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="4"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a12`} x="308.101" y="189.5" width="6" height="10" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset dy="4"/><feGaussianBlur stdDeviation="2"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.25 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><filter id={`${u}-a3`} x="13.1006" y="10.5" width="279" height="205" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"><feFlood floodOpacity="0" result="BackgroundImageFix"/><feBlend mode="normal" in="SourceGraphic" in2="BackgroundImageFix" result="shape"/><feColorMatrix in="SourceAlpha" type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0" result="hardAlpha"/><feOffset/><feGaussianBlur stdDeviation="7.5"/><feComposite in2="hardAlpha" operator="arithmetic" k2="-1" k3="1"/><feColorMatrix type="matrix" values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0.65 0"/><feBlend mode="normal" in2="shape" result="effect1_innerShadow_522_73"/></filter><linearGradient id={`${u}-a13`} x1="188.101" y1="0.5" x2="188.101" y2="223.5" gradientUnits="userSpaceOnUse"><stop stopColor="#E5E5E5"/><stop offset="0.947115" stopColor="#D4D4D4"/></linearGradient><linearGradient id={`${u}-a14`} x1="331.601" y1="10.5" x2="331.601" y2="215.5" gradientUnits="userSpaceOnUse"><stop stopColor="#262626"/><stop offset="1" stopColor="#404040"/></linearGradient><linearGradient id={`${u}-a15`} x1="331.601" y1="116.5" x2="331.601" y2="205.5" gradientUnits="userSpaceOnUse"><stop stopColor="#E5E5E5"/><stop offset="1" stopColor="#D4D4D4"/></linearGradient><radialGradient id={`${u}-a16`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(341.101 139) rotate(90) scale(17.5)"><stop offset="0.778846" stopColor="#171717"/><stop offset="1" stopColor="#D4D4D4"/></radialGradient><radialGradient id={`${u}-a17`} cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(341.101 183) rotate(90) scale(17.5)"><stop offset="0.778846" stopColor="#171717"/><stop offset="1" stopColor="#D4D4D4"/></radialGradient><radialGradient cx="0" cy="0" r="1" gradientUnits="userSpaceOnUse" gradientTransform="translate(152.101 115) rotate(90) scale(90.5 124)"><stop stopColor="#525252"/><stop offset="1" stopColor="#404040"/></radialGradient><linearGradient id={`${u}-a18`} x1="194.601" y1="222.5" x2="195.101" y2="252" gradientUnits="userSpaceOnUse"><stop stopColor="#D4D4D4"/><stop offset="1" stopColor="#404040"/></linearGradient></defs>
        </svg>
      </div>

      <div ref={viewportRef} style={{ position: "relative", width: "100%", overflow: "hidden" }}>
        <div
          role="tablist"
          aria-label="Slides"
          onKeyDown={onKey}
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            gap: "clamp(1.5rem, 5vw, 2rem)",
            width: "max-content",
            marginTop: "2rem",
            paddingBlock: 4,
            transform: `translateX(${shift}px)`,
            transition: reduced ? "none" : "transform 350ms ease-in-out",
            willChange: "transform",
          }}
        >
          {list.map((s, i) => {
            const active = i === index
            const dist = Math.min(Math.abs(i - index), count - Math.abs(i - index))
            return (
              <div key={i} ref={(el) => { btnRefs.current[i] = el }} style={{ flexShrink: 0 }}>
                <motion.button
                  type="button"
                  role="tab"
                  aria-selected={active}
                  aria-label={`Show slide ${i + 1}: ${s.title}`}
                  tabIndex={active ? 0 : -1}
                  onClick={() => go(i)}
                  whileTap={{ scale: 0.88 }}
                  animate={{ scale: active ? 1 : 0.72, opacity: active ? 1 : Math.max(0.35, 1 - dist * 0.22) }}
                  transition={{ type: "spring", stiffness: 420, damping: 30 }}
                  style={{
                    position: "relative", display: "flex", alignItems: "center", justifyContent: "center",
                    width: "2rem", height: "2rem", padding: 0, border: 0, borderRadius: 9999, outline: "none",
                    cursor: "pointer", background: "transparent", userSelect: "none",
                    WebkitTapHighlightColor: "transparent",
                  }}
                >
                  <span style={{ position: "absolute", inset: 0, borderRadius: 9999, background: "#e5e5e5" }} />
                  {active && (
                    <svg viewBox="0 0 32 32" aria-hidden="true"
                      style={{ position: "absolute", inset: 0, width: "2rem", height: "2rem", transform: "rotate(-90deg)", overflow: "visible" }}>
                      <circle ref={ringRef} cx="16" cy="16" r="14" fill="none" stroke="#000" strokeWidth="2.5"
                        strokeLinecap="round" pathLength={1} strokeDasharray="0 1" />
                    </svg>
                  )}
                  <span style={{ position: "relative", zIndex: 10, color: "#000", fontSize: 13, fontWeight: 500, lineHeight: 1, fontFamily: "Inter, system-ui, sans-serif" }}>
                    {i + 1}
                  </span>
                </motion.button>
              </div>
            )
          })}
        </div>
        <div style={{ position: "absolute", inset: "0 auto 0 0", width: 52, background: "linear-gradient(to right, white, transparent)", pointerEvents: "none", zIndex: 2 }} />
        <div style={{ position: "absolute", inset: "0 0 0 auto", width: 52, background: "linear-gradient(to left, white, transparent)", pointerEvents: "none", zIndex: 2 }} />
      </div>

      <div aria-live="polite"
        style={{ display: "flex", flexDirection: "column", alignItems: "center", width: "100%", minHeight: 200, marginTop: "2.5rem", textAlign: "center" }}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: reduced ? 0 : 0.3, ease: "easeOut" }}
            style={{ display: "flex", flexDirection: "column", alignItems: "stretch", width: "100%", minWidth: 0 }}
          >
            <h2 style={{ margin: 0, fontFamily: titleFont, fontSize: 32, fontWeight: 400, lineHeight: "1.15em", color: "#000", overflowWrap: "anywhere" }}>
              {slide.title}
            </h2>
            <p style={{ margin: "0.5rem 0 0", padding: "0 0.75rem", fontFamily: "Inter, system-ui, sans-serif", fontSize: 12, lineHeight: "1.25em", color: "rgb(74, 73, 73)", overflowWrap: "anywhere" }}>
              {slide.description}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  )
}
