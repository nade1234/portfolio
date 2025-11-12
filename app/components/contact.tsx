"use client"

import { Mail, Linkedin, Github, ArrowRight } from "lucide-react"

interface ContactProps {
  language: "en" | "fr"
}

export default function Contact({ language }: ContactProps) {
  const content = {
    en: {
      title: "Get In Touch",
      subtitle: "Let's collaborate and create something amazing together.",
      email: "nada.jouini@enicar.ucar.tn",
      contacts: [
        {
          icon: Mail,
          label: "Email",
          value: "nada.jouini@enicar.ucar.tn",
          href: "mailto:nada.jouini@enicar.ucar.tn",
          color: "from-red-500 to-pink-500",
        },
        {
          icon: Linkedin,
          label: "LinkedIn",
          value: "linkedin.com/in/nada-jouini-9807892b6",
          href: "https://linkedin.com/in/nada-jouini-9807892b6",
          color: "from-blue-500 to-cyan-500",
        },
        {
          icon: Github,
          label: "GitHub",
          value: "github.com/nade1234",
          href: "https://github.com/nade1234",
          color: "from-gray-700 to-gray-900",
        },
      ],
    },
    fr: {
      title: "Contactez-moi",
      subtitle: "Collaborons et créons quelque chose d'extraordinaire ensemble.",
      email: "nada.jouini@enicar.ucar.tn",
      contacts: [
        {
          icon: Mail,
          label: "Email",
          value: "nada.jouini@enicar.ucar.tn",
          href: "mailto:nada.jouini@enicar.ucar.tn",
          color: "from-red-500 to-pink-500",
        },
        {
          icon: Linkedin,
          label: "LinkedIn",
          value: "linkedin.com/in/nada-jouini-9807892b6",
          href: "https://linkedin.com/in/nada-jouini-9807892b6",
          color: "from-blue-500 to-cyan-500",
        },
        {
          icon: Github,
          label: "GitHub",
          value: "github.com/nade1234",
          href: "https://github.com/nade1234",
          color: "from-gray-700 to-gray-900",
        },
      ],
    },
  }

  const text = content[language]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-muted/30 to-transparent">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-16 animate-fade-in-up">
          <h2 className="text-4xl sm:text-5xl font-bold mb-6 bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">
            {text.title}
          </h2>
          <p className="text-lg text-foreground/70">{text.subtitle}</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {text.contacts.map((contact, index) => {
            const Icon = contact.icon
            return (
              <a
                key={index}
                href={contact.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group animate-fade-in-up"
                style={{ animationDelay: `${index * 0.1}s` }}
              >
                <div
                  className={`absolute inset-0 bg-gradient-to-r ${contact.color} rounded-2xl blur-xl opacity-0 group-hover:opacity-30 transition-opacity duration-300`}
                ></div>
                <div className="relative bg-card border border-border rounded-2xl p-8 hover:border-primary transition-all duration-300 h-full flex flex-col items-center text-center">
                  <div className={`inline-flex p-4 rounded-lg bg-gradient-to-r ${contact.color} mb-6`}>
                    <Icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-foreground mb-2">{contact.label}</h3>
                  <p className="text-foreground/70 text-sm mb-4 break-all">{contact.value}</p>
                  <div className="flex items-center gap-2 text-primary font-semibold group-hover:gap-3 transition-all">
                    {language === "en" ? "Connect" : "Connecter"}
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
