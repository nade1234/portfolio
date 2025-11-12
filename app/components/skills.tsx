"use client"

import { motion } from "framer-motion"
import Image from "next/image"

interface SkillsProps {
  language: "en" | "fr"
}

export default function Skills({ language }: SkillsProps) {
  const skillsData = {
    en: {
      title: "Skills and Tools",
      categories: [
        {
          title: "Programming Languages",
          items: [
            { name: "Python", icon: "/icons/python.png" },
            { name: "JavaScript", icon: "/icons/javascript.png" },
            { name: "C/C++", icon: "/icons/c++.png" },
            { name: "R", icon: "/icons/LanguageR.png" },
          ],
        },
        {
          title: "Microcontrollers",
          items: [
            { name: "ESP32", icon: "/icons/esp32.png" },
            { name: "STM32", icon: "/icons/stm32.png" },
            { name: "Arduino", icon: "/icons/arduino.png" },
          ],
        },
        {
          title: "Frameworks and Platforms",
          items: [
            { name: "FastAPI", icon: "/icons/fastapi.png" },
            { name: "Streamlit", icon: "/icons/streamlit.png" },
            { name: "LangChain", icon: "/icons/langchain.png" },
            { name: "LangGraph", icon: "/icons/langgraph.png" },
          ],
        },
        {
          title: "AI and ML Libraries",
          items: [
            { name: "TensorFlow", icon: "/icons/tensorflow.png" },
            { name: "PyTorch", icon: "/icons/pytorch.png" },
            { name: "Keras", icon: "/icons/keras.png" },
            { name: "OpenCV", icon: "/icons/opencv.png" },
          ],
        },
        {
          title: "Tools and Environments",
          items: [
            { name: "Linux", icon: "/icons/linux.png" },
            { name: "Docker", icon: "/icons/docker.png" },
            { name: "Jupyter", icon: "/icons/jupyter.png" },
            { name: "PyCharm", icon: "/icons/pycharm.png" },
          ],
        },
        {
          title: "Simulation",
          items: [
            { name: "MATLAB", icon: "/icons/matlab.png" },
            { name: "Simulink", icon: "/icons/simulink.png" },
            { name: "LabVIEW", icon: "/icons/labview.png" },
          ],
        },
      ],
    },
    fr: {
      title: "Compétences et Outils",
      categories: [
        {
          title: "Langages de Programmation",
          items: [
            { name: "Python", icon: "/icons/python.png" },
            { name: "JavaScript", icon: "/icons/javascript.png" },
            { name: "C/C++", icon: "/icons/c++.png" },
            { name: "R", icon: "/icons/LanguageR.png" },
          ],
        },
        {
          title: "Microcontrôleurs",
          items: [
            { name: "ESP32", icon: "/icons/esp32.png" },
            { name: "STM32", icon: "/icons/stm32.png" },
            { name: "Arduino", icon: "/icons/arduino.png" },
          ],
        },
        {
          title: "Frameworks et Plateformes",
          items: [
            { name: "FastAPI", icon: "/icons/fastapi.png" },
            { name: "Streamlit", icon: "/icons/streamlit.png" },
            { name: "LangChain", icon: "/icons/langchain.png" },
            { name: "LangGraph", icon: "/icons/langgraph.png" },
          ],
        },
        {
          title: "Bibliothèques IA et ML",
          items: [
            { name: "TensorFlow", icon: "/icons/tensorflow.png" },
            { name: "PyTorch", icon: "/icons/pytorch.png" },
            { name: "Keras", icon: "/icons/keras.png" },
            { name: "OpenCV", icon: "/icons/opencv.png" },
          ],
        },
        {
          title: "Outils et Environnements",
          items: [
            { name: "Linux", icon: "/icons/linux.png" },
            { name: "Docker", icon: "/icons/docker.png" },
            { name: "Jupyter", icon: "/icons/jupyter.png" },
            { name: "PyCharm", icon: "/icons/pycharm.png" },
          ],
        },
        {
          title: "Simulation",
          items: [
            { name: "MATLAB", icon: "/icons/matlab.png" },
            { name: "Simulink", icon: "/icons/simulink.png" },
            { name: "LabVIEW", icon: "/icons/labview.png" },
          ],
        },
      ],
    },
  }

  const t = skillsData[language]

  return (
    <section
      id="skills"
      className="py-24 px-6 sm:px-8 bg-gradient-to-b from-transparent to-muted/20"
    >
      <div className="max-w-6xl mx-auto text-center">
        {/* --- Title --- */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-4xl font-extrabold mb-16 bg-gradient-to-r from-blue-500 to-indigo-600 bg-clip-text text-transparent flex items-center justify-center gap-3"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="w-7 h-7 text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth="2"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M12 6v6l4 2m6 6a9 9 0 11-18 0 9 9 0 0118 0z"
            />
          </svg>
          {t.title}
        </motion.h2>

        {/* --- Categories --- */}
        <div className="space-y-16">
          {t.categories.map((category, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="text-center"
            >
              <h3 className="text-2xl font-bold text-blue-600 mb-8">
                {category.title}
              </h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-8 justify-items-center">
                {category.items.map((item, i) => (
                  <motion.div
                    key={i}
                    whileHover={{ scale: 1.05 }}
                    className="bg-white p-5 rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 flex flex-col items-center justify-center w-40 h-40"
                  >
                    <div className="relative w-18 h-18 mb-3">
                      <Image
                        src={item.icon}
                        alt={item.name}
                        fill
                        className="object-contain"
                      />
                    </div>
                    <p className="font-medium text-gray-800">{item.name}</p>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
