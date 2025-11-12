"use client"

import { motion } from "framer-motion"
import { Cpu, Brain, Camera, Code } from "lucide-react"

interface AboutProps {
  language: "en" | "fr"
}

export default function About({ language }: AboutProps) {
  const content = {
    en: {
      title: "About Me",
      description: [
        "Embedded AI Engineer driven by curiosity and creativity, passionate about bridging the gap between hardware and intelligence. I specialize in designing and implementing smart embedded systems that integrate AI models for real-world applications.",
        "I love exploring how machine learning and deep learning can run efficiently on edge devices, enabling autonomy and intelligence at the hardware level.",
        "My goal is to develop reliable, optimized, and scalable embedded AI solutions that combine technical precision with a passion for innovation, bringing intelligence closer to where data is created.",
      ],
      expertiseTitle: "Core Expertise",
      expertise: [
        {
          icon: <Cpu className="w-6 h-6 text-sky-500" />,
          text: "⚙️ Embedded AI Systems – Designing edge-intelligent solutions with model optimization and seamless microcontroller integration (ESP32, STM32, Arduino).",
        },
        {
          icon: <Brain className="w-6 h-6 text-purple-500" />,
          text: "🧠 Machine Learning and Deep Learning – Building and fine-tuning models using TensorFlow, PyTorch, and Keras to deliver efficient and scalable AI systems.",
        },
        {
          icon: <Camera className="w-6 h-6 text-pink-500" />,
          text: "👁️ Computer Vision and Signal Processing – Applying OpenCV and advanced algorithms for image, video, and sensor data analysis.",
        },
        {
          icon: <Code className="w-6 h-6 text-indigo-500" />,
          text: "🌐 Full-Stack AI Development – Creating complete AI pipelines with FastAPI, Streamlit, Docker, and cloud integration for real-world applications.",
        },
      ],
    },

    fr: {
      title: "À propos de moi",
      description: [
        "Ingénieure en IA embarquée, animée par la curiosité et la créativité, je suis passionnée par la conception de systèmes intelligents intégrant l’intelligence artificielle dans le matériel pour des applications concrètes.",
        "J’aime explorer comment l’apprentissage automatique et profond peuvent être optimisés pour fonctionner efficacement sur des dispositifs embarqués, apportant l’intelligence au plus près des données.",
        "Mon objectif est de développer des solutions d’IA embarquée fiables, optimisées et innovantes, alliant précision technique et passion pour la technologie.",
      ],
      expertiseTitle: "Domaines d’expertise",
      expertise: [
        {
          icon: <Cpu className="w-6 h-6 text-sky-500" />,
          text: "⚙️ Systèmes d’IA embarquée – Conception de solutions intelligentes à la périphérie avec optimisation des modèles et intégration fluide des microcontrôleurs (ESP32, STM32, Arduino).",
        },
        {
          icon: <Brain className="w-6 h-6 text-purple-500" />,
          text: "🧠 Apprentissage automatique et profond – Création et ajustement de modèles avec TensorFlow, PyTorch et Keras pour des systèmes d’IA performants et évolutifs.",
        },
        {
          icon: <Camera className="w-6 h-6 text-pink-500" />,
          text: "👁️ Vision par ordinateur et traitement du signal – Application d’OpenCV et d’algorithmes avancés pour l’analyse d’images, de vidéos et de données capteurs.",
        },
        {
          icon: <Code className="w-6 h-6 text-indigo-500" />,
          text: "🌐 Développement IA Full-Stack – Création de pipelines IA complets avec FastAPI, Streamlit, Docker et intégration cloud pour des solutions concrètes.",
        },
      ],
    },
  }

  const t = content[language]

  return (
    <section
      id="about"
      className="py-24 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background via-background to-muted/20"
    >
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        {/* Left - Text */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className="text-4xl md:text-5xl font-extrabold mb-6 bg-gradient-to-r from-sky-500 to-indigo-500 bg-clip-text text-transparent tracking-tight">
            {t.title}
          </h2>

          <div className="space-y-5">
            {t.description.map((p, i) => (
              <p
                key={i}
                className="text-lg text-foreground/80 leading-relaxed backdrop-blur-sm"
              >
                {p}
              </p>
            ))}
          </div>
        </motion.div>

        {/* Right - Expertise Card */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          viewport={{ once: true }}
          className="relative bg-gradient-to-br from-slate-50/70 to-slate-100/40 dark:from-card dark:to-background border border-border rounded-3xl p-8 shadow-lg hover:shadow-xl transition-all duration-500 overflow-hidden group"
        >
          {/* Decorative gradient glow */}
          <div className="absolute inset-0 opacity-0 group-hover:opacity-100 bg-gradient-to-r from-sky-400/10 via-indigo-400/10 to-purple-400/10 blur-2xl transition-opacity duration-700" />

          <h3 className="text-2xl font-semibold mb-6 bg-gradient-to-r from-sky-600 to-indigo-600 bg-clip-text text-transparent">
            {t.expertiseTitle}
          </h3>

          <ul className="space-y-5 relative z-10">
            {t.expertise.map((item, i) => (
              <li
                key={i}
                className="flex items-start gap-4 p-3 rounded-xl hover:bg-primary/5 transition-colors duration-300"
              >
                <div className="flex-shrink-0">{item.icon}</div>
                <span className="text-base text-foreground/80 leading-snug">
                  {item.text}
                </span>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </section>
  )
}
