"use client"

import { useState } from "react"
import { Menu, X } from "lucide-react"
import Hero from "@/components/hero"
import About from "@/components/about"
import Experience from "@/components/Experience"
import Projects from "@/components/projects"
import Education from "@/components/Education"
import Skills from "@/components/skills" // ✅ New Section
import Certifications from "@/components/certifications"
import Contact from "@/components/contact"
import LanguageSwitcher from "@/components/language-switcher"

export default function Home() {
  const [language, setLanguage] = useState<"en" | "fr">("en")
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const translations = {
    en: {
      nav: {
        home: "Home",
        about: "About",
        experience: "Experience",
        projects: "Projects",
        education: "Education",
        skills: "Skills", // ✅ Added new menu link
        certifications: "Certifications",
        contact: "Contact",
      },
    },
    fr: {
      nav: {
        home: "Accueil",
        about: "À propos",
        experience: "Expérience",
        projects: "Projets",
        education: "Éducation",
        skills: "Compétences", // ✅ French version
        certifications: "Certifications",
        contact: "Contact",
      },
    },
  }

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id)
    element?.scrollIntoView({ behavior: "smooth" })
    setMobileMenuOpen(false)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-background via-background to-muted">
      {/* Navigation */}
      <nav className="fixed top-0 w-full bg-background/80 backdrop-blur-md border-b border-border z-50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            {/* Logo */}
            <div className="text-2xl font-bold bg-gradient-to-r from-primary via-accent to-secondary bg-clip-text text-transparent">
              NJ
            </div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-8">
              {Object.entries(translations[language].nav).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className="text-foreground hover:text-primary transition-colors duration-300 font-medium"
                >
                  {label}
                </button>
              ))}
            </div>

            {/* Language Switcher & Mobile Menu */}
            <div className="flex items-center gap-4">
              <LanguageSwitcher language={language} setLanguage={setLanguage} />
              <button
                className="md:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 space-y-2 animate-fade-in-up">
              {Object.entries(translations[language].nav).map(([key, label]) => (
                <button
                  key={key}
                  onClick={() => scrollToSection(key)}
                  className="block w-full text-left px-4 py-2 text-foreground hover:bg-muted rounded-lg transition-colors"
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </div>
      </nav>

      {/* Main Content */}
      <main className="pt-16">
        <section id="home">
          <Hero language={language} />
        </section>

        <section id="about">
          <About language={language} />
        </section>

        <section id="experience">
          <Experience language={language} />
        </section>

        <section id="projects">
          <Projects language={language} />
        </section>

        <section id="education">
          <Education language={language} />
        </section>

        {/* 🧠 Skills Section */}
        <section id="skills">
          <Skills language={language} />
        </section>

        <section id="certifications">
          <Certifications language={language} />
        </section>

        <section id="contact">
          <Contact language={language} />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-foreground text-background py-8 mt-20">
        <div className="max-w-6xl mx-auto px-4 text-center">
          <p className="text-sm opacity-80">
            {language === "en"
              ? "© 2025 Nada Jouini. All rights reserved."
              : "© 2025 Nada Jouini. Tous droits réservés."}
          </p>
        </div>
      </footer>
    </div>
  )
}
