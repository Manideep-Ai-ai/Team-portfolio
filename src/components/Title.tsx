import { Fragment, type CSSProperties } from "react"

interface Props {
  children: string
  as?: "h2" | "h3"
}

/** Section heading whose words slide up one after another when it scrolls into view. */
export default function Title({ children, as: Tag = "h2" }: Props) {
  const words = children.split(" ")
  return (
    <Tag className="title" data-reveal="words" aria-label={children}>
      {words.map((w, i) => (
        <Fragment key={i}>
          {/* the space sits between the clipping boxes: inside one it would collapse */}
          {i > 0 && " "}
          <span className="w" aria-hidden="true">
            <span style={{ "--i": i } as CSSProperties}>{w}</span>
          </span>
        </Fragment>
      ))}
    </Tag>
  )
}
