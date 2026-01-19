import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ArrowRight, Download } from "lucide-react"

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 py-20 md:py-0">
      <div className="max-w-6xl mx-auto w-full">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          {/* Text Content */}
          <div className="order-2 md:order-1 text-center md:text-left">
            <p className="text-muted-foreground text-sm md:text-base mb-2 tracking-wide uppercase">
              Full Stack Developer & AI Enthusiast
            </p>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight mb-6 text-balance">
              Hi, I'm{" "}
              <span className="text-accent">Pallav Choudhary</span>
            </h1>
            <p className="text-muted-foreground text-lg md:text-xl mb-8 max-w-lg mx-auto md:mx-0 leading-relaxed">
              I build intelligent systems and elegant web applications.
              Specializing in Machine Learning, Deep Learning, and full-stack development.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
              <Button size="lg" className="gap-2">
                Hire Me
                <ArrowRight className="w-4 h-4" />
              </Button>
              <Button size="lg" variant="outline" className="gap-2 bg-transparent">
                <Download className="w-4 h-4" />
                Download Resume
              </Button>
            </div>
          </div>

          {/* Profile Image */}
          <div className="order-1 md:order-2 flex justify-center">
            <div className="relative">
              <div className="w-64 h-64 md:w-80 md:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-4 border-card shadow-2xl">
                <Image
                  src="/images/profile.jpg"
                  alt="Pallav Choudhary - Full Stack Developer"
                  width={384}
                  height={384}
                  className="object-cover w-full h-full"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 bg-card rounded-full p-4 shadow-lg border border-border">
                <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center">
                  <span className="text-accent-foreground font-bold text-lg">AI</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
