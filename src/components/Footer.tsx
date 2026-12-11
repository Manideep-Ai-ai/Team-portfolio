import SingularityHorizon, { type SingularityState } from "@/components/ui/singularity-horizon"
import { useMedia } from "@/lib/useMedia"
import Logo from "./Logo"

const states: SingularityState[] = [
  { title: "DeltaCubes AI", status: "Team: 8 builders", accent: "#FE8443", velocity: "Design", morph: 0.1, compression: 1, intensity: 1, orbit: 1, spin: 0.08, camDistance: 85, camHeight: 25 },
  { title: "Open for freelance", status: "Status: Taking projects", accent: "#ff8a3d", velocity: "Build", morph: 4.5, compression: 1.15, intensity: 1.4, orbit: 1.8, spin: 0.3, camDistance: 95, camHeight: 45 },
  { title: "Let's build yours", status: "Start a project above", accent: "#ff4b3b", velocity: "Ship", morph: 0.8, compression: 0.38, intensity: 3.5, orbit: 4.5, spin: 0.9, camDistance: 55, camHeight: 12 },
]

export default function Footer() {
  const touch = useMedia("(pointer: coarse)")
  return (
    <footer>
      {/* ponytail: drag-to-orbit off on touch screens, its touch-none canvas would trap page scrolling */}
      <SingularityHorizon height="min(80svh, 640px)" states={states} interval={7000}
        mass="8 builders" lensing="Full stack" radiation="AI products"
        interactive={!touch} particles={touch ? 3000 : 5000} />
      <div className="band">
        <div className="wrap">
          <Logo height={22} />
          <span>Product team and freelance studio</span>
          <span>&copy; {new Date().getFullYear()} DeltaCubes AI</span>
        </div>
      </div>
    </footer>
  )
}
