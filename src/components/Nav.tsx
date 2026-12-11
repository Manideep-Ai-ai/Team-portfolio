import Logo from "./Logo"

const links = [
  { href: "#team", label: "Team" },
  { href: "#work", label: "Work" },
  { href: "#process", label: "How we work" },
  { href: "#services", label: "Services" },
]

export default function Nav() {
  return (
    <nav>
      <div className="wrap">
        <a href="#top" className="home" aria-label="DeltaCubes AI home"><Logo /></a>
        <div className="links">
          {links.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
        </div>
        <a className="btn" href="#brief">Start a project</a>
      </div>
    </nav>
  )
}
