import { DCT_ORANGE, DCT_PATH, DCT_VIEWBOX } from "./brand/dctPath"

interface MarkProps {
  height?: number
  color?: string
  className?: string
}

/** The DCT wordmark on its own, scaled by height. */
export function DctMark({ height = 26, color = DCT_ORANGE, className }: MarkProps) {
  return (
    <svg className={className} height={height} width={(height * 1354) / 587} viewBox={DCT_VIEWBOX} role="img" aria-label="DCT">
      <path d={DCT_PATH} fill={color} fillRule="evenodd" />
    </svg>
  )
}

interface LogoProps {
  height?: number
  /** Show "DeltaCubes Team" under the mark, as on the full logo. */
  withTag?: boolean
}

export default function Logo({ height = 26, withTag = true }: LogoProps) {
  return (
    <span className="logo">
      <DctMark height={height} />
      {withTag && <span className="logo-tag">DeltaCubes Team</span>}
    </span>
  )
}
