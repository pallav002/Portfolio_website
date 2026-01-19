import { Button } from "@/components/ui/button"
import { Mail, Phone, MessageCircle } from "lucide-react"

const contactMethods = [
  {
    icon: Mail,
    label: "Email",
    value: "choudharypallav86@gmail.com",
    href: "mailto:choudharypallav86@gmail.com",
    description: "Send me an email anytime",
  },
  {
    icon: MessageCircle,
    label: "WhatsApp",
    value: "+82690 897636",
    href: "https://wa.me/82690897636",
    description: "Chat with me on WhatsApp",
  },
  {
    icon: Phone,
    label: "Call",
    value: "+82690 897636",
    href: "tel:+82690897636",
    description: "Give me a call",
  },
]

export function Contact() {
  return (
    <section id="contact" className="py-20 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16">
          <p className="text-muted-foreground text-sm uppercase tracking-wide mb-2">
            Get In Touch
          </p>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            {"Let's work together"}
          </h2>
          <p className="text-muted-foreground max-w-xl mx-auto">
            Have a project in mind or want to discuss opportunities?
            I'm always open to new ideas and collaborations.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {contactMethods.map((method) => (
            <a
              key={method.label}
              href={method.href}
              className="group flex flex-col items-center gap-4 p-8 rounded-2xl bg-card border border-border hover:border-accent/50 hover:shadow-lg transition-all duration-300"
            >
              <div className="w-16 h-16 rounded-full bg-accent/10 flex items-center justify-center group-hover:bg-accent group-hover:scale-110 transition-all duration-300">
                <method.icon className="w-7 h-7 text-accent group-hover:text-accent-foreground transition-colors" />
              </div>
              <div className="text-center">
                <p className="font-semibold text-lg text-foreground">{method.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{method.description}</p>
              </div>
            </a>
          ))}
        </div>

        <div className="mt-12 text-center">
          <Button size="lg" className="gap-2" asChild>
            <a href="mailto:choudharypallav86@gmail.com">
              <Mail className="w-5 h-5" />
              Send Me a Message
            </a>
          </Button>
        </div>
      </div>
    </section>
  )
}
