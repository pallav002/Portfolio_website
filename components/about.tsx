import { Code, Brain, Database, Lightbulb } from "lucide-react"

const highlights = [
  {
    icon: Code,
    label: "Clean Code",
  },
  {
    icon: Brain,
    label: "AI/ML Expert",
  },
  {
    icon: Database,
    label: "Data-Driven",
  },
  {
    icon: Lightbulb,
    label: "Problem Solver",
  },
]

export function About() {
  return (
    <section id="about" className="py-20 px-4 bg-card">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12">
          <p className="text-muted-foreground text-sm uppercase tracking-wide mb-2">
            About Me
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Passionate about building intelligent solutions
          </h2>
        </div>

        <div className="space-y-6 text-muted-foreground leading-relaxed text-center md:text-left">
          <p className="text-lg">
            I'm a Python developer and AI engineer with over 5 years of experience 
            creating innovative solutions. My journey in tech started with a curiosity 
            about how machines can learn and make decisions.
          </p>
          <p>
            Currently, I focus on building machine learning models, developing RESTful APIs, 
            and creating full-stack web applications. I love working at the intersection of 
            data science and software engineering, where I can leverage AI to solve real-world problems.
          </p>
          <p>
            When I'm not coding, you'll find me contributing to open-source projects, 
            writing technical articles, or exploring the latest advancements in artificial intelligence.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="flex flex-col items-center gap-3 p-6 rounded-xl bg-secondary hover:bg-secondary/80 transition-colors"
            >
              <div className="w-12 h-12 rounded-full bg-accent/10 flex items-center justify-center">
                <item.icon className="w-6 h-6 text-accent" />
              </div>
              <span className="font-medium text-sm text-foreground">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
