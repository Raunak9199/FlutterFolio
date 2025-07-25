import { Navigation } from "@/components/navigation"
import { HomeSection } from "@/components/home-section"
import { AboutSection } from "@/components/about-section"
import { ProjectsSection } from "@/components/projects-section"
import { SkillsSection } from "@/components/skills-section"
import { ContactSection } from "@/components/contact-section"
import { BottomNavigation } from "@/components/bottom-navigation"

export default function Home() {
  return (
    <div className="min-h-screen">
      <Navigation />
      <main className="pb-20 md:pb-8">
        <HomeSection />
        <AboutSection />
        <ProjectsSection />
        <SkillsSection />
        <ContactSection />
      </main>
      <BottomNavigation />
    </div>
  )
}
