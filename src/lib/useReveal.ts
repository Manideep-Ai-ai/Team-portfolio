import { useEffect } from "react"

/** Blocks that rise in as they enter the viewport. Siblings are staggered. */
const AUTO = [
  ".sub", ".note", ".chips", ".card", ".tvpanel", ".station", ".row", ".mode",
  ".brief form", ".figs", ".work .wrap > div > p",
].join(",")

/**
 * Marks text and blocks for scroll reveal and sets data-shown when each one enters the viewport.
 * Elements with data-reveal (like <Title>) are handled too. Runs once after mount.
 */
export function useReveal(root: string = "main"): void {
  useEffect(() => {
    const scope = document.querySelector(root)
    if (!scope) return
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return

    for (const el of scope.querySelectorAll<HTMLElement>(AUTO)) {
      if (el.dataset.reveal) continue
      el.dataset.reveal = "rise"
      const siblings = el.parentElement ? [...el.parentElement.children].filter((c) => c.matches(AUTO)) : []
      el.style.setProperty("--d", String(Math.max(0, siblings.indexOf(el))))
    }

    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue
          (e.target as HTMLElement).dataset.shown = ""
          io.unobserve(e.target)
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.12 },
    )
    const targets = scope.querySelectorAll("[data-reveal]")
    targets.forEach((t) => io.observe(t))
    document.documentElement.classList.add("reveal-on")
    return () => io.disconnect()
  }, [root])
}
