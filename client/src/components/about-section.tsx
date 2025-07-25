import { Download, Briefcase, GraduationCap } from "lucide-react"

export function AboutSection() {
  const handleDownloadCV = () => {
    // Create a dummy PDF blob for demonstration
    const pdfContent = `%PDF-1.4
1 0 obj
<<
/Type /Catalog
/Pages 2 0 R
>>
endobj

2 0 obj
<<
/Type /Pages
/Kids [3 0 R]
/Count 1
>>
endobj

3 0 obj
<<
/Type /Page
/Parent 2 0 R
/MediaBox [0 0 612 792]
/Contents 4 0 R
>>
endobj

4 0 obj
<<
/Length 44
>>
stream
BT
/F1 12 Tf
72 720 Td
(John Developer - CV) Tj
ET
endstream
endobj

xref
0 5
0000000000 65535 f 
0000000009 00000 n 
0000000058 00000 n 
0000000115 00000 n 
0000000207 00000 n 
trailer
<<
/Size 5
/Root 1 0 R
>>
startxref
295
%%EOF`

    const blob = new Blob([pdfContent], { type: "application/pdf" })
    const url = URL.createObjectURL(blob)
    const a = document.createElement("a")
    a.href = url
    a.download = "John_Developer_CV.pdf"
    document.body.appendChild(a)
    a.click()
    document.body.removeChild(a)
    URL.revokeObjectURL(url)
  }

  return (
    <section id="about" className="py-20 bg-muted/20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="section-title">About Me</h2>
          <div className="w-24 h-1 bg-primary mx-auto mt-4 rounded-full" />
        </div>
        
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <div className="prose prose-lg max-w-none">
              <p className="text-muted-foreground leading-relaxed">
                I'm a passionate Flutter developer with over 3 years of experience creating
                cross-platform mobile applications. My journey in software development started
                with a curiosity about how apps work, and it evolved into a deep love for
                crafting user experiences that matter.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                I specialize in building scalable, maintainable applications using modern
                development practices. When I'm not coding, you can find me contributing to
                open-source projects or exploring the latest in mobile technology.
              </p>
            </div>
            
            <div className="pt-4">
              <button onClick={handleDownloadCV} className="btn-primary">
                <Download className="w-4 h-4 mr-2" />
                Download CV
              </button>
            </div>
          </div>
          
          <div className="space-y-8">
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
              <h3 className="font-poppins font-semibold text-xl mb-4 flex items-center">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3 opacity-20">
                  <Briefcase className="w-5 h-5 text-primary" />
                </div>
                Experience
              </h3>
              <div className="space-y-4">
                <div className="border-l-2 border-primary pl-4">
                  <h4 className="font-medium">Senior Flutter Developer</h4>
                  <p className="text-sm text-muted-foreground">TechCorp Inc. • 2022 - Present</p>
                </div>
                <div className="border-l-2 border-border pl-4">
                  <h4 className="font-medium">Flutter Developer</h4>
                  <p className="text-sm text-muted-foreground">StartupXYZ • 2021 - 2022</p>
                </div>
              </div>
            </div>
            
            <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
              <h3 className="font-poppins font-semibold text-xl mb-4 flex items-center">
                <div className="w-10 h-10 bg-primary rounded-lg flex items-center justify-center mr-3 opacity-20">
                  <GraduationCap className="w-5 h-5 text-primary" />
                </div>
                Education
              </h3>
              <div className="space-y-2">
                <h4 className="font-medium">B.S. Computer Science</h4>
                <p className="text-sm text-muted-foreground">University of Technology • 2017 - 2021</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
