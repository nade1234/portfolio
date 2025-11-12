"use client"

interface HeroProps {
  language: "en" | "fr"
}

export default function Hero({ language }: HeroProps) {
  const content = {
    en: {
      greeting: "Hello, I'm",
      name: "Nada Jouini",
      title: "Embedded AI Engineer", // ✅ Updated title
      intro: "Passionate about building intelligent embedded systems and AI solutions that create real-world impact.",
      cta: "See my projects",
    },
    fr: {
      greeting: "Bonjour, je suis",
      name: "Nada Jouini",
      title: "Ingénieure IA Embarquée", // ✅ Updated title
      intro: "Passionnée par la conception de systèmes embarqués intelligents et de solutions d'IA à impact réel.",
      cta: "Voir mes projets",
    },
  }

  const text = content[language]

  const scrollToProjects = () => {
    document.getElementById("projects")?.scrollIntoView({ behavior: "smooth" })
  }

  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-primary/20 rounded-full blur-3xl animate-pulse"></div>
      <div
        className="absolute bottom-20 right-10 w-72 h-72 bg-accent/20 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "1s" }}
      ></div>
      <div
        className="absolute top-1/2 left-1/2 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse"
        style={{ animationDelay: "2s" }}
      ></div>

      <div className="relative z-10 max-w-4xl mx-auto text-center animate-fade-in-up">
        <p className="text-lg sm:text-xl text-primary font-semibold mb-4 animate-slide-in-left">{text.greeting}</p>
        <h1 className="text-5xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent animate-slide-in-right">
          {text.name}
        </h1>
        <p
          className="text-2xl sm:text-3xl font-semibold text-accent mb-6 animate-fade-in-up"
          style={{ animationDelay: "0.2s" }}
        >
          {text.title}
        </p>
        <p
          className="text-lg sm:text-xl text-foreground/70 mb-12 max-w-2xl mx-auto leading-relaxed animate-fade-in-up"
          style={{ animationDelay: "0.4s" }}
        >
          {text.intro}
        </p>
        <button
          onClick={scrollToProjects}
          className="inline-block px-8 py-4 bg-gradient-to-r from-primary to-accent text-primary-foreground font-semibold rounded-full hover:shadow-lg hover:shadow-primary/50 transition-all duration-300 transform hover:scale-105 animate-fade-in-up animate-pulse-glow"
          style={{ animationDelay: "0.6s" }}
        >
          {text.cta}
        </button>
      </div>
    </section>
  )
}
