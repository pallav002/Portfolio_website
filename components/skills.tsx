import { Brain, Code, Database, GitBranch, Palette, Cpu } from "lucide-react"

const skills = [
  {
    name: "Python",
    icon: Code,
    color: "#3776AB",
    category: "Language",
  },
  {
    name: "Machine Learning",
    icon: Brain,
    color: "#FF6F00",
    category: "AI/ML",
  },
  {
    name: "TensorFlow",
    icon: Cpu,
    color: "#FF6F00",
    category: "AI/ML",
  },
  {
    name: "React",
    icon: Code,
    color: "#61DAFB",
    category: "Frontend",
  },
  {
    name: "Tailwind CSS",
    icon: Palette,
    color: "#06B6D4",
    category: "Frontend",
  },
  {
    name: "Git",
    icon: GitBranch,
    color: "#F05032",
    category: "Tools",
  },
]

export function Skills() {
  return (
    <section id="skills" className="py-20 px-4">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-sm uppercase tracking-wide mb-2">
            My Skills
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Technologies I work with
          </h2>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="group flex flex-col items-center gap-4 p-6 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div 
                className="w-14 h-14 rounded-xl flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300"
                style={{ backgroundColor: `${skill.color}15` }}
              >
                <skill.icon 
                  className="w-8 h-8" 
                  style={{ color: skill.color }}
                />
              </div>
              <div className="text-center">
                <p className="font-medium text-foreground">{skill.name}</p>
                <p className="text-xs text-muted-foreground">{skill.category}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
