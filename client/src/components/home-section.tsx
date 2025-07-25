import { ChevronDown, FolderOpen, Mail } from "lucide-react"
import { useSmoothScroll } from "@/hooks/use-smooth-scroll"

export function HomeSection() {
  const { scrollToSection } = useSmoothScroll()

  return (
    <section
      id="home"
      className="min-h-screen flex items-center justify-center relative overflow-hidden"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 dark:opacity-10">
        <div
          className="absolute inset-0"
          style={{
            backgroundImage: `radial-gradient(circle at 25px 25px, hsl(207, 90%, 54%) 2px, transparent 0)`,
            backgroundSize: "50px 50px",
          }}
        />
      </div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <div className="animate-fadeIn">
          <img
            src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=400&h=400"
            alt="Profile Picture"
            className="w-32 h-32 sm:w-40 sm:h-40 rounded-full mx-auto mb-8 border-4 border-background shadow-xl object-cover"
          />
          
          <h1 className="font-poppins font-bold text-4xl sm:text-5xl lg:text-6xl mb-4">
            John Developer
          </h1>
          
          <p className="text-xl sm:text-2xl text-primary font-medium mb-6">
            Flutter Developer
          </p>
          
          <p className="text-lg sm:text-xl text-muted-foreground max-w-2xl mx-auto mb-12 leading-relaxed">
            Crafting beautiful, high-performance mobile applications with Flutter.
            Passionate about clean code, exceptional UX, and bringing ideas to life.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={() => scrollToSection("projects")}
              className="btn-primary"
            >
              <FolderOpen className="w-4 h-4 mr-2" />
              View My Work
            </button>
            <button
              onClick={() => scrollToSection("contact")}
              className="btn-secondary"
            >
              <Mail className="w-4 h-4 mr-2" />
              Get In Touch
            </button>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator */}
      <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
        <ChevronDown className="w-6 h-6 text-muted-foreground" />
      </div>
    </section>
  )
}
