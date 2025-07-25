import { Home, User, FolderOpen, Code, Mail } from "lucide-react"
import { useActiveSection } from "@/hooks/use-active-section"
import { useSmoothScroll } from "@/hooks/use-smooth-scroll"

const navItems = [
  { id: "home", label: "Home", icon: Home },
  { id: "about", label: "About", icon: User },
  { id: "projects", label: "Projects", icon: FolderOpen },
  { id: "skills", label: "Skills", icon: Code },
  { id: "contact", label: "Contact", icon: Mail },
]

export function BottomNavigation() {
  const activeSection = useActiveSection()
  const { scrollToSection } = useSmoothScroll()

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background/80 backdrop-blur-md border-t border-border z-50">
      <div className="flex justify-around items-center py-2">
        {navItems.map((item) => {
          const IconComponent = item.icon
          return (
            <button
              key={item.id}
              onClick={() => scrollToSection(item.id)}
              className={`bottom-nav-item ${
                activeSection === item.id ? "active" : ""
              }`}
            >
              <IconComponent className="w-5 h-5 mb-1" />
              <span className="text-xs">{item.label}</span>
            </button>
          )
        })}
      </div>
    </nav>
  )
}
