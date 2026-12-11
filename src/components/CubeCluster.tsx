import { useEffect, useRef, useState } from "react"
import { team } from "@/data/team"
import { initials } from "@/lib/format"

/** Exploded 2x2x2 isometric cube, one cube per team member. */
const G = 1.95 // horizontal spacing
const GZ = 4.1 // vertical spacing, tall enough that no cube hides another
const C30 = Math.cos(Math.PI / 6)
const EXT = G + 1

type V3 = [number, number, number]
const positions: V3[] = []
for (let z = 0; z < 2; z++) for (let y = 0; y < 2; y++) for (let x = 0; x < 2; x++) positions.push([x, y, z])
positions.sort((a, b) => a[0] + a[1] + a[2] - (b[0] + b[1] + b[2]) || a[2] - b[2])

const project = (x: number, y: number, z: number): [number, number] => [(x - y) * C30, (x + y) * 0.5 - z]

interface Props {
  hot: string | null
  visible: (id: string) => boolean
  onHover: (id: string | null) => void
  onPick: (id: string) => void
}

export default function CubeCluster({ hot, visible, onHover, onPick }: Props) {
  const ref = useRef<SVGSVGElement>(null)
  const [box, setBox] = useState({ w: 0, h: 0 })

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const ro = new ResizeObserver(([e]) => setBox({ w: e.contentRect.width, h: e.contentRect.height }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const { w, h } = box
  const minY = -(GZ + 1)
  const maxY = EXT
  const s = w && h ? Math.min((w - 20) / (2 * EXT * C30), (h - 40) / (maxY - minY)) : 0
  const ox = w / 2
  const oy = h / 2 - ((minY + maxY) / 2) * s + 10
  const pt = (x: number, y: number, z: number) => {
    const [a, b] = project(x, y, z)
    return `${(ox + a * s).toFixed(1)},${(oy + b * s).toFixed(1)}`
  }
  const poly = (q: V3[]) => q.map((p) => pt(...p)).join(" ")

  return (
    <div className="fig" aria-label="Eight cubes, one for each team member">
      <svg ref={ref} role="img">
        {s > 0 && (
          <>
            <ellipse cx={ox} cy={oy + (EXT - 0.65) * s} rx={EXT * C30 * s * 0.95} ry={EXT * s * 0.18} fill="#1a1a1a" />
            {positions.map(([cx, cy, cz], i) => {
              const m = team[i]
              const x = cx * G, y = cy * G, z = cz * GZ
              const [tx, ty] = project(x, y, z + 1)
              const matrix = `matrix(${C30 * s},${0.5 * s},${-C30 * s},${0.5 * s},${ox + tx * s},${oy + ty * s})`
              const cls = ["cube", hot === m.id && "on", !visible(m.id) && "dim"].filter(Boolean).join(" ")
              return (
                <g key={m.id} className={cls} style={{ animationDelay: `${i * 80}ms` }}
                  onMouseEnter={() => onHover(m.id)} onMouseLeave={() => onHover(null)} onClick={() => onPick(m.id)}>
                  <title>{`${m.name}, ${m.role}`}</title>
                  <polygon points={poly([[x, y + 1, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])} fill="#141414" />
                  <polygon points={poly([[x + 1, y, z], [x + 1, y + 1, z], [x + 1, y + 1, z + 1], [x + 1, y, z + 1]])} fill="#d00c0c" />
                  <polygon className="t" points={poly([[x, y, z + 1], [x + 1, y, z + 1], [x + 1, y + 1, z + 1], [x, y + 1, z + 1]])} fill="#FE8443" />
                  <text transform={matrix} x={0.5} y={0.62} textAnchor="middle">{initials(m.name)}</text>
                </g>
              )
            })}
          </>
        )}
      </svg>
    </div>
  )
}
