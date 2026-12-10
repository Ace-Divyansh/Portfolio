import dynamic from "next/dynamic"
import { Navbar } from "@/components/navbar"
import { HeroSection } from "@/components/hero-section"
import { BeamsBackground } from "@/components/BeamsBackground"
import { ScrollFadeSection } from "@/components/scroll-fade-section"

const WorkflowSection = dynamic(
  () => import("@/components/workflow-section").then((m) => m.WorkflowSection),
  { ssr: true }
)
const ProjectsSection = dynamic(
  () => import("@/components/projects-section").then((m) => m.ProjectsSection),
  { ssr: true }
)
const AboutSection = dynamic(
  () => import("@/components/about-section").then((m) => m.AboutSection),
  { ssr: true }
)

export default function Home() {
  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="relative isolate">
        <BeamsBackground />
        <ScrollFadeSection index={0}>
          <HeroSection />
        </ScrollFadeSection>
        <ScrollFadeSection index={1}>
          <WorkflowSection />
        </ScrollFadeSection>
        <ScrollFadeSection index={2}>
          <ProjectsSection />
        </ScrollFadeSection>
        <ScrollFadeSection index={3}>
          <AboutSection />
        </ScrollFadeSection>
      </main>
    </div>
  )
}
