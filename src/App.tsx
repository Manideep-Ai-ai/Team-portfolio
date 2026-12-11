import Nav from "./components/Nav"
import Preloader from "./components/Preloader"
import Statement from "./components/Statement"
import { useReveal } from "./lib/useReveal"
import Hero from "./components/Hero"
import TeamSection from "./components/TeamSection"
import WorkSection from "./components/WorkSection"
import StackStrip from "./components/StackStrip"
import ProcessSection from "./components/ProcessSection"
import ServicesSection from "./components/ServicesSection"
import BriefForm from "./components/BriefForm"
import Footer from "./components/Footer"

export default function App() {
  useReveal("main")
  return (
    <>
      <Preloader />
      <Nav />
      <Hero />
      <main>
        <Statement />
        <TeamSection />
        <WorkSection />
        <StackStrip />
        <ProcessSection />
        <ServicesSection />
        <BriefForm />
      </main>
      <Footer />
    </>
  )
}
