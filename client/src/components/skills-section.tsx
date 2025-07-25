import { useQuery } from "@tanstack/react-query"
import { Smartphone, Server, Wrench, Code, Database, Palette } from "lucide-react"
import type { Skill } from "@shared/schema"

const categoryIcons: Record<string, React.ComponentType<any>> = {
  "Mobile Development": Smartphone,
  "Backend & APIs": Server,
  "Tools & Others": Wrench,
  "Programming": Code,
  "Databases": Database,
  "Design & UX": Palette,
}

const categoryColors: Record<string, string> = {
  "Mobile Development": "text-primary bg-primary opacity-20",
  "Backend & APIs": "text-green-500 bg-green-500 opacity-20",
  "Tools & Others": "text-purple-500 bg-purple-500 opacity-20",
  "Programming": "text-orange-500 bg-orange-500 opacity-20",
  "Databases": "text-blue-500 bg-blue-500 opacity-20",
  "Design & UX": "text-red-500 bg-red-500 opacity-20",
}

export function SkillsSection() {
  const { data: skillsData = {}, isLoading } = useQuery<Record<string, Skill[]>>({
    queryKey: ["/api/skills"],
  })

  if (isLoading) {
    return (
      <section id="skills" className="py-20 bg-muted opacity-20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="section-title">Skills & Technologies</h2>
            <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full" />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {Array.from({ length: 6 }).map((_, i) => (
              <div key={i} className="skill-category animate-pulse">
                <div className="flex items-center mb-6">
                  <div className="w-12 h-12 bg-muted rounded-lg mr-4" />
                  <div className="h-6 bg-muted rounded w-32" />
                </div>
                <div className="flex flex-wrap gap-2">
                  {Array.from({ length: 6 }).map((_, j) => (
                    <div key={j} className="h-8 w-20 bg-muted rounded-lg" />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    )
  }

  return (
    <section id="skills" className="py-20 bg-muted opacity-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">Skills & Technologies</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full" />
          <p className="text-muted-foreground mt-4 max-w-2xl mx-auto">
            Technologies and tools I use to bring ideas to life.
          </p>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {Object.entries(skillsData).map(([category, skills]) => {
            const IconComponent = categoryIcons[category] || Code
            const colorClasses = categoryColors[category] || "text-primary bg-primary opacity-20"
            
            return (
              <div key={category} className="skill-category">
                <div className="flex items-center mb-6">
                  <div className={`w-12 h-12 rounded-lg flex items-center justify-center mr-4 ${colorClasses}`}>
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <h3 className="font-poppins font-semibold text-xl">{category}</h3>
                </div>
                <div className="flex flex-wrap gap-2">
                  {skills.map((skill) => (
                    <span key={skill.id} className="skill-chip">
                      {skill.name}
                    </span>
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
