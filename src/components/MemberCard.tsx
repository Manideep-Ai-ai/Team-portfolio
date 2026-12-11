import { forwardRef, useState } from "react"
import type { Member } from "@/data/team"
import { displayHost, initials, isEmail, isLinkedIn, isWebsite } from "@/lib/format"

interface Props {
  member: Member
  active: boolean
  onHover: (id: string | null) => void
}

const MailIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <path d="M3 5h18v14H3z" fill="none" stroke="currentColor" strokeWidth="2" />
    <path d="m3 6 9 7 9-7" fill="none" stroke="currentColor" strokeWidth="2" />
  </svg>
)
const LinkedInIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true">
    <rect width="24" height="24" fill="#0a66c2" />
    <path d="M6 10h3v8H6zM7.5 5.5a1.75 1.75 0 1 1 0 3.5 1.75 1.75 0 0 1 0-3.5zM11 10h2.9v1.2c.5-.8 1.5-1.4 2.8-1.4 2.4 0 3.3 1.5 3.3 4V18h-3v-3.7c0-1-.2-1.9-1.3-1.9s-1.6.8-1.6 1.9V18H11z" fill="#fff" />
  </svg>
)

const GlobeIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2">
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.7 3.8 5.7 3.8 9s-1.3 6.3-3.8 9c-2.5-2.7-3.8-5.7-3.8-9S9.5 5.7 12 3z" />
  </svg>
)

function Contact({ member }: { member: Member }) {
  const [copied, setCopied] = useState("Copy")
  const email = isEmail(member.email) ? member.email : ""
  const linkedin = isLinkedIn(member.linkedin) ? member.linkedin : ""
  const website = member.website && isWebsite(member.website) ? member.website : ""
  if (!email && !linkedin && !website) return null

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email)
      setCopied("Copied")
    } catch {
      setCopied("Select to copy")
    }
    window.setTimeout(() => setCopied("Copy"), 2000)
  }

  return (
    <div className="ct">
      {email && (
        <div className="em">
          <a href={`mailto:${email}`}><MailIcon />{email}</a>
          <button type="button" onClick={copy} aria-label={`Copy ${member.name}'s email`}>{copied}</button>
        </div>
      )}
      {website && <a href={website} target="_blank" rel="noopener noreferrer"><GlobeIcon />{displayHost(website)}</a>}
      {linkedin && <a href={linkedin} target="_blank" rel="noopener noreferrer"><LinkedInIcon />LinkedIn</a>}
    </div>
  )
}

const MemberCard = forwardRef<HTMLElement, Props>(function MemberCard({ member, active, onHover }, ref) {
  return (
    <article ref={ref} className={`card${active ? " on" : ""}`} tabIndex={0}
      onMouseEnter={() => onHover(member.id)} onFocus={() => onHover(member.id)}>
      <div className="av" style={{ background: member.color }}>{initials(member.name)}</div>
      <h3>{member.name}</h3>
      <p className="role">{member.role}</p>
      <p className="does">{member.about}</p>
      <div className="tags">{member.tags.map((t) => <span key={t}>{t}</span>)}</div>
      <Contact member={member} />
    </article>
  )
})

export default MemberCard
