"use client"

import { Code, Play } from "lucide-react"
import { motion } from "framer-motion"

interface ProjectsProps {
  language: "en" | "fr"
}

interface Project {
  title: string
  description: string
  icon: string
  color: string
  github?: string
  demo?: string
}

export default function Projects({ language }: ProjectsProps) {
  const projectsData = {
    en: {
      title: "Projects",
      projects: [
        {
          title: "AI Email Agent for Invoice Detection",
          description:
            "Intelligent email agent that automatically detects and processes invoices using advanced NLP and computer vision.",
          icon: "🧠",
          color: "from-purple-500 to-indigo-500",
          github: "https://github.com/nade1234",
        },
        {
          title: "OCR API for Invoice Extraction",
          description:
            "Robust OCR API that extracts structured data from invoices with high accuracy using deep learning models.",
          icon: "💻",
          color: "from-cyan-500 to-blue-500",
          github: "https://github.com/nade1234",
        },
        {
          title: "Facial Recognition Attendance System",
          description:
            "Real-time facial recognition system for automated attendance tracking with secure biometric authentication.",
          icon: "👁️",
          color: "from-orange-500 to-red-500",
          github: "https://github.com/nade1234",
          demo: "https://drive.google.com/file/d/1XBTVxHJsMQ4cQNwcNH3uCItPntqyOOMZ/view?usp=sharing",
        },
        {
          title: "Facial Emotion Recognition",
          description:
            "Deep learning model that recognizes and classifies human emotions from facial expressions in real-time.",
          icon: "😊",
          color: "from-pink-500 to-fuchsia-500",
          github: "https://github.com/nade1234",
        },
        {
          title: "Weather App (Advanced)",
          description:
            "A complete weather application with CRUD persistence, API integrations, and data export features  focused on reliability, creativity, and user experience.",
          icon: "☁️",
          color: "from-blue-500 to-cyan-500",
          github: "https://github.com/nade1234",
          demo: "https://drive.google.com/file/d/1DiEisnXl6ojnxQcOLYvOckysL19OSitj/view?usp=sharing",
        },
        {
          title: "Projects with Workflows (n8n)",
          description:
            "Automation workflows built with n8n  streamlining repetitive tasks, integrating APIs, and orchestrating intelligent data pipelines for productivity and scalability.",
          icon: "🔁",
          color: "from-green-500 to-emerald-500",
        },
      ] as Project[],
    },
    fr: {
      title: "Projets",
      projects: [
        {
          title: "Agent IA pour la détection de factures",
          description:
            "Agent de messagerie intelligent qui détecte et traite automatiquement les factures en utilisant le NLP avancé et la vision par ordinateur.",
          icon: "🧠",
          color: "from-purple-500 to-indigo-500",
          github: "https://github.com/nade1234",
        },
        {
          title: "API OCR pour l’extraction de factures",
          description:
            "API OCR robuste qui extrait les données structurées des factures avec une grande précision grâce aux modèles d’apprentissage profond.",
          icon: "💻",
          color: "from-cyan-500 to-blue-500",
          github: "https://github.com/nade1234",
        },
        {
          title: "Système de présence par reconnaissance faciale",
          description:
            "Système en temps réel basé sur la reconnaissance faciale pour automatiser le suivi des présences avec authentification biométrique sécurisée.",
          icon: "👁️",
          color: "from-orange-500 to-red-500",
          github: "https://github.com/nade1234",
          demo: "https://drive.google.com/file/d/1XBTVxHJsMQ4cQNwcNH3uCItPntqyOOMZ/view?usp=sharing",
        },
        {
          title: "Reconnaissance des émotions faciales",
          description:
            "Modèle d’apprentissage profond qui reconnaît et classe les émotions humaines à partir des expressions faciales en temps réel.",
          icon: "😊",
          color: "from-pink-500 to-fuchsia-500",
          github: "https://github.com/nade1234",
        },
        {
          title: "Application Météo (Avancée)",
          description:
            "Application météo complète avec persistance CRUD, intégration d’API et exportation de données axée sur la fiabilité, la créativité et l’expérience utilisateur.",
          icon: "☁️",
          color: "from-blue-500 to-cyan-500",
          github: "https://github.com/nade1234",
          demo: "https://drive.google.com/file/d/1DiEisnXl6ojnxQcOLYvOckysL19OSitj/view?usp=sharing",
        },
        {
          title: "Projets avec Workflows (n8n)",
          description:
            "Workflows automatisés construits avec n8n  pour automatiser les tâches répétitives, intégrer les API et orchestrer des pipelines de données intelligents et évolutifs.",
          icon: "🔁",
          color: "from-green-500 to-emerald-500",
        },
      ] as Project[],
    },
  }

  const { title, projects } = projectsData[language]

  return (
    <section id="projects" className="py-20 bg-gradient-to-b from-transparent to-muted/30">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold text-center mb-14 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent"
        >
          {title}
        </motion.h2>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-card border border-border rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 p-6 flex flex-col justify-between"
            >
              <div>
                <div
                  className={`w-12 h-12 rounded-xl bg-gradient-to-r ${project.color} flex items-center justify-center text-white text-2xl shadow-md`}
                >
                  {project.icon}
                </div>
                <h3 className="mt-5 text-lg font-bold text-foreground">
                  {project.title}
                </h3>
                <p className="mt-3 text-sm text-foreground/70 leading-relaxed">
                  {project.description}
                </p>
              </div>

              {(project.github || project.demo) && (
                <div className="flex gap-3 mt-6">
                  {project.github && (
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/10 hover:bg-foreground/20 text-foreground text-sm font-medium transition-all duration-300"
                    >
                      <Code className="w-4 h-4" />
                      GitHub
                    </a>
                  )}

                  {project.demo && (
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-foreground/10 hover:bg-foreground/20 text-foreground text-sm font-medium transition-all duration-300"
                    >
                      <Play className="w-4 h-4" />
                      Demo Video
                    </a>
                  )}
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
