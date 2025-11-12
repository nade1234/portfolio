"use client"

import { Briefcase, MapPin } from "lucide-react"
import { motion } from "framer-motion"

interface ExperienceProps {
  language: "en" | "fr"
}

interface Experience {
  title: string
  company: string
  location: string
  date: string
  description: string[]
}

export default function Experience({ language }: ExperienceProps) {
  const content = {
    en: {
      title: "Professional Experience",
      experiences: [
        {
          title: "AI Engineer (Part-Time)",
          company: "Dwexo",
          location: "🇹🇳 Tunisia",
          date: "09/2024 – Present",
          description: [
            "Design and implementation of AI solutions including RAG systems and conversational agents.",
            "Full-cycle responsibility: design, development, integration, and deployment with Docker and Git.",
            "Continuous research on cutting-edge AI technologies.",
          ],
        },
        {
          title: "AI Intern (Summer Internship)",
          company: "Axonn",
          location: "🇦🇪 Abu Dhabi",
          date: "06/2025 – 08/2025",
          description: [
            "Developed a multi-agent nutritional assistant with Streamlit interface and contextual memory.",
            "Built NLP pipelines, integrated MongoDB, and managed versioning with Git.",
            "Implemented document ingestion and vector search with ChromaDB for personalized nutrition tracking.",
          ],
        },
        {
          title: "AI Intern (Summer Internship)",
          company: "Dwexo",
          location: "🇹🇳 Tunisia",
          date: "06/2024 – 08/2024",
          description: [
            "Built a RAG-powered FastAPI backend for document Q&A.",
            "Integrated ChromaDB (semantic search) and LangChain (pipeline orchestration).",
            "Added multi-language support and automated document ingestion for scalability.",
          ],
        },
        {
          title: "Junior Machine Learning Engineer",
          company: "Omdena",
          location: "🗽 New York",
          date: "2025 – Present",
          description: [
            "Contributing to a SaaS platform for small-scale farmers using AI, satellite imagery, and sensor data.",
            "Developing real-time analytics and ML models for crop and soil health monitoring.",
            "Delivering actionable recommendations on planting, irrigation, and harvesting through API integration.",
          ],
        },
      ] as Experience[],
    },

    fr: {
      title: "Expérience professionnelle",
      experiences: [
        {
          title: "Ingénieure IA (Temps partiel)",
          company: "Dwexo",
          location: "🇹🇳 Tunisie",
          date: "09/2024 – Présent",
          description: [
            "Conception et mise en œuvre de solutions d’intelligence artificielle, incluant des systèmes RAG et des agents conversationnels.",
            "Responsabilité du cycle complet : conception, développement, intégration et déploiement avec Docker et Git.",
            "Veille continue sur les technologies d’IA les plus récentes.",
          ],
        },
        {
          title: "Stagiaire IA (Stage d’été)",
          company: "Axonn",
          location: "🇦🇪 Abu Dhabi",
          date: "06/2025 – 08/2025",
          description: [
            "Développement d’un assistant nutritionnel multi-agents avec interface Streamlit et mémoire contextuelle.",
            "Mise en place de pipelines NLP, intégration de MongoDB et gestion du versionnement avec Git.",
            "Implémentation de l’ingestion documentaire et recherche vectorielle avec ChromaDB pour un suivi nutritionnel personnalisé.",
          ],
        },
        {
          title: "Stagiaire IA (Stage d’été)",
          company: "Dwexo",
          location: "🇹🇳 Tunisie",
          date: "06/2024 – 08/2024",
          description: [
            "Création d’un backend FastAPI alimenté par RAG pour la recherche documentaire et les questions-réponses.",
            "Intégration de ChromaDB (recherche sémantique) et LangChain (orchestration des pipelines).",
            "Ajout du support multilingue et automatisation de l’ingestion documentaire pour une meilleure scalabilité.",
          ],
        },
        {
          title: "Ingénieure Junior en Machine Learning",
          company: "Omdena",
          location: "🗽 New York",
          date: "2025 – Présent",
          description: [
            "Contribution à une plateforme SaaS pour les petits exploitants agricoles utilisant l’IA, l’imagerie satellite et les capteurs.",
            "Développement de modèles de Machine Learning pour le suivi en temps réel de la santé des cultures et des sols.",
            "Fourniture de recommandations sur la plantation, l’irrigation et la récolte via intégration API.",
          ],
        },
      ] as Experience[],
    },
  } as const

  const t = content[language]

  return (
    <section
      id="experience"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-muted/30"
    >
      <div className="max-w-5xl mx-auto">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="flex items-center gap-4 mb-16"
        >
          <div className="h-8 w-1.5 bg-gradient-to-b from-sky-400 to-cyan-500 rounded-full" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-wider uppercase text-foreground">
            {t.title}
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative border-l border-border pl-6">
          {t.experiences.map((exp, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="mb-14 relative"
            >
              {/* Timeline Dot */}
              <div className="absolute -left-3 top-2 w-5 h-5 rounded-full bg-gradient-to-br from-primary to-accent border-2 border-background shadow-lg" />

              {/* Experience Card */}
              <div className="bg-card border border-border rounded-xl p-8 shadow-lg hover:shadow-xl transition-all duration-300">
                <div className="flex items-center justify-between flex-wrap gap-2 mb-4">
                  <div className="flex items-center gap-3">
                    <Briefcase className="w-6 h-6 text-primary" />
                    <h3 className="font-bold text-xl text-foreground">{exp.title}</h3>
                  </div>
                  <span className="text-base text-foreground/70">{exp.date}</span>
                </div>

                {/* Company + Location */}
                <div className="flex items-center gap-3 text-base text-foreground/80 mb-4 font-semibold">
                  <span>{exp.company}</span>
                  <span className="flex items-center gap-1 text-primary/90">
                    <MapPin className="w-4 h-4" />
                    {exp.location}
                  </span>
                </div>

                {/* Description */}
                <ul className="list-disc list-inside space-y-2 text-[15px] text-foreground/85 leading-relaxed">
                  {exp.description.map((line, j) => (
                    <li key={j}>{line}</li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
