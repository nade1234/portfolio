"use client"

import { Award, FileText } from "lucide-react"

interface CertificationsProps {
  language: "en" | "fr"
}

interface Certification {
  name: string
  issuer: string
  date: string
  pdf: string
}

export default function Certifications({ language }: CertificationsProps) {
  const content = {
    en: {
      title: "Certifications",
      viewCertificate: "View Certificate",
      certifications: [
        {
          name: "OCI 2025 Certified AI Foundations Associate",
          issuer: "Oracle Cloud Infrastructure",
          date: "September 1, 2025",
          pdf: "/certs/oracle-certification.pdf",
        },
        {
          name: "OCI 2025 Certified Generative AI Professional",
          issuer: "Oracle Cloud Infrastructure",
          date: "October 23, 2025",
          pdf: "/certs/oracle-certification2.pdf",
        },
        {
          name: "OCI 2025 Certified Cloud AI Engineer",
          issuer: "Oracle Cloud Infrastructure",
          date: "October 30, 2025",
          pdf: "/certs/oracle-certification3.pdf",
        },
        {
          name: "Azure AI Fundamentals (AI-900)",
          issuer: "Microsoft",
          date: "November 27, 2024",
          pdf: "/certs/microsoft-certification.pdf",
        },
        {
          name: "Supervised Machine Learning: Regression and Classification",
          issuer: "Stanford University & DeepLearning.AI",
          date: "September 11, 2025",
          pdf: "/certs/stanford-certification.pdf",
        },
        {
          name: "Machine Learning & Deep Learning in Python & R",
          issuer: "Udemy",
          date: "September 1, 2025",
          pdf: "/certs/udemy-certification.pdf",
        },
      ] as Certification[],
    },
    fr: {
      title: "Certifications",
      viewCertificate: "Voir le certificat",
      certifications: [
        {
          name: "OCI 2025 Certified AI Foundations Associate",
          issuer: "Oracle Cloud Infrastructure",
          date: "1er septembre 2025",
          pdf: "/certs/oracle-certification.pdf",
        },
        {
          name: "OCI 2025 Certified Generative AI Professional",
          issuer: "Oracle Cloud Infrastructure",
          date: "23 octobre 2025",
          pdf: "/certs/oracle-certification2.pdf",
        },
        {
          name: "OCI 2025 Certified Cloud AI Engineer",
          issuer: "Oracle Cloud Infrastructure",
          date: "30 octobre 2025",
          pdf: "/certs/oracle-certification3.pdf",
        },
        {
          name: "Azure AI Fundamentals (AI-900)",
          issuer: "Microsoft",
          date: "27 novembre 2024",
          pdf: "/certs/microsoft-certification.pdf",
        },
        {
          name: "Apprentissage Supervisé : Régression et Classification",
          issuer: "Université Stanford & DeepLearning.AI",
          date: "11 septembre 2025",
          pdf: "/certs/stanford-certification.pdf",
        },
        {
          name: "Apprentissage Automatique et Profond en Python & R",
          issuer: "Udemy",
          date: "1er septembre 2025",
          pdf: "/certs/udemy-certification.pdf",
        },
      ] as Certification[],
    },
  } as const

  const t = content[language]

  return (
    <section
      id="certifications"
      className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-transparent to-muted/30"
    >
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="flex items-center gap-4 mb-12">
          <div className="h-8 w-1.5 bg-gradient-to-b from-sky-400 to-cyan-500 rounded-full" />
          <h2 className="text-3xl md:text-4xl font-bold tracking-wider uppercase text-foreground">
            {t.title}
          </h2>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 gap-6">
          {t.certifications.map((cert, i) => (
            <div
              key={i}
              className="bg-card rounded-xl border border-border p-6 flex flex-col justify-between hover:shadow-xl hover:-translate-y-1 transition-all duration-300"
            >
              <div className="flex items-start gap-3 mb-4">
                <div className="p-2 rounded-lg bg-gradient-to-r from-primary/20 to-accent/20 flex-shrink-0">
                  <Award className="w-5 h-5 text-primary" />
                </div>
                <div className="flex-1">
                  <h3 className="font-bold text-foreground text-base group-hover:text-primary transition-colors">
                    {cert.name}
                  </h3>
                  <p className="text-sm text-foreground/60">{cert.issuer}</p>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-xs text-foreground/50 font-medium mb-3">{cert.date}</p>
                <a
                  href={cert.pdf}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-4 py-2 bg-gradient-to-r from-primary to-accent text-white rounded-lg hover:shadow-lg transition-all duration-300 font-medium text-sm"
                >
                  <FileText className="w-4 h-4" />
                  {t.viewCertificate}
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
