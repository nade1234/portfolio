"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface EducationProps {
  language: "en" | "fr"
}

export default function Education({ language }: EducationProps) {
  const content = {
    en: {
      title: "Education",
      schools: [
        {
          title: "National Engineering School of Carthage (ENICarthage)",
          degree: "Engineering Program – Embedded Systems",
          date: "2023 – 2026",
          place: "Tunisia",
          logo: "/certs/images/enicarthage.png",
          description:
            "Currently pursuing an engineering degree specialized in Embedded Systems. The program combines advanced coursework in artificial intelligence, machine learning, computer vision, and embedded technologies. It focuses on designing intelligent systems that integrate AI algorithms with hardware implementation, preparing for real-world applications in IoT, robotics, and autonomous systems.",
        },
        {
          title: "Preparatory Institute for Engineering Studies of Monastir (IPEIM)",
          degree: "Preparatory Cycle – Mathematics and Physics",
          date: "2021 – 2023",
          place: "Tunisia",
          logo: "/certs/images/ipeim.png",
          description:
            "Completed a two-year intensive national preparatory program focused on mathematics, physics, and chemistry. Developed strong analytical and problem-solving skills, with a solid foundation in mechanics, thermodynamics, and advanced mathematics.",
        },
        {
          title: "Pilot High School of Kairouan",
          degree: "Scientific Baccalaureate",
          date: "2020 – 2021",
          place: "Tunisia",
          logo: "/icons/school.png",
          description:
            "High school diploma specializing in scientific studies, including mathematics, physics, and natural sciences, providing a strong academic foundation for engineering studies.",
        },
      ],
    },
    fr: {
      title: "Éducation",
      schools: [
        {
          title: "École Nationale d’Ingénieurs de Carthage (ENICarthage)",
          degree: "Cycle Ingénieur – Systèmes Embarqués",
          date: "2023 – 2026",
          place: "Tunisie",
          logo: "/certs/images/enicarthage.png",
          description:
            "Actuellement étudiante en cycle d’ingénieur spécialisé en Systèmes Embarqués. Le programme combine des cours avancés en intelligence artificielle, apprentissage automatique, vision par ordinateur et technologies embarquées. Il vise à concevoir des systèmes intelligents intégrant des algorithmes d’IA dans le matériel pour des applications concrètes en IoT, robotique et automatisation industrielle.",
        },
        {
          title: "Institut Préparatoire aux Études d’Ingénieurs de Monastir (IPEIM)",
          degree: "Cycle Préparatoire – Mathématiques et Physique",
          date: "2021 – 2023",
          place: "Tunisie",
          logo: "/certs/images/ipeim.png",
          description:
            "Formation nationale de deux ans axée sur les mathématiques, la physique et la chimie. Développement de solides compétences analytiques et d’une base scientifique approfondie en mécanique, thermodynamique et mathématiques avancées.",
        },
        {
          title: "Lycée Pilote de Kairouan",
          degree: "Baccalauréat – Sciences Expérimentales",
          date: "2020 – 2021",
          place: "Tunisie",
          logo: "/icons/school.png",
          description:
            "Baccalauréat en sciences expérimentales, comprenant des cours approfondis en mathématiques, physique et sciences naturelles, offrant une base scientifique solide.",
        },
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="education"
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

        {/* Education Cards */}
        <div className="space-y-10">
          {t.schools.map((school, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              viewport={{ once: true }}
              className="bg-card border border-border rounded-2xl p-6 shadow-md hover:shadow-xl transition-all duration-300 flex flex-col sm:flex-row sm:items-center gap-6"
            >
              <div className="relative w-20 h-20 flex-shrink-0 mx-auto sm:mx-0">
                <Image
                  src={school.logo}
                  alt={school.title}
                  fill
                  className="object-contain rounded-lg"
                />
              </div>

              <div className="flex-1 text-center sm:text-left">
                <h3 className="font-bold text-lg text-foreground">
                  {school.title}
                </h3>
                <p className="italic text-foreground/70">{school.degree}</p>
                <p className="text-sm text-foreground/60">
                  {school.date} • {school.place}
                </p>
                <p className="text-sm text-foreground/70 mt-2 leading-relaxed">
                  {school.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
