import Image from "next/image"
import { Button } from "@/components/ui/button"
import { ExternalLink, Github } from "lucide-react"

const projects = [
  {
    title: "AI Chatbot Platform",
    description: "A conversational AI platform built with GPT-4 and LangChain for enterprise customer support automation.",
    image: "/images/project-1.jpg",
    tags: ["Python", "LangChain", "FastAPI", "React"],
    github: "#",
    demo: "#",
  },
  {
    title: "ML Analytics Dashboard",
    description: "Real-time machine learning analytics dashboard for monitoring model performance and data drift.",
    image: "/images/project-2.jpg",
    tags: ["TensorFlow", "Streamlit", "Pandas", "Plotly"],
    github: "#",
    demo: "#",
  },
  {
    title: "Python Automation Suite",
    description: "Collection of Python scripts for automating data pipelines, web scraping, and report generation.",
    image: "/images/project-3.jpg",
    tags: ["Python", "Selenium", "BeautifulSoup", "Airflow"],
    github: "#",
    demo: "#",
  },
  {
    title: "E-Commerce AI Recommender",
    description: "Personalized product recommendation engine using collaborative filtering and deep learning.",
    image: "/images/project-4.jpg",
    tags: ["PyTorch", "Redis", "Next.js", "PostgreSQL"],
    github: "#",
    demo: "#",
  },
]

export function Projects() {
  return (
    <section id="projects" className="py-20 px-4 bg-card">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-sm uppercase tracking-wide mb-2">
            My Work
          </p>
          <h2 className="text-3xl md:text-4xl font-bold">
            Featured Projects
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project) => (
            <article
              key={project.title}
              className="group bg-background rounded-2xl overflow-hidden border border-border hover:border-accent/50 hover:shadow-xl transition-all duration-300"
            >
              <div className="relative h-52 overflow-hidden">
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{project.title}</h3>
                <p className="text-muted-foreground text-sm mb-4 leading-relaxed">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs px-3 py-1 rounded-full bg-secondary text-secondary-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3">
                  <Button variant="outline" size="sm" className="gap-2 bg-transparent" asChild>
                    <a href={project.github} target="_blank" rel="noopener noreferrer">
                      <Github className="w-4 h-4" />
                      Code
                    </a>
                  </Button>
                  <Button size="sm" className="gap-2" asChild>
                    <a href={project.demo} target="_blank" rel="noopener noreferrer">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </a>
                  </Button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
