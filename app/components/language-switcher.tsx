"use client"

interface LanguageSwitcherProps {
  language: "en" | "fr"
  setLanguage: (lang: "en" | "fr") => void
}

export default function LanguageSwitcher({ language, setLanguage }: LanguageSwitcherProps) {
  return (
    <div className="flex gap-2 bg-muted rounded-full p-1">
      <button
        onClick={() => setLanguage("en")}
        className={`px-4 py-1 rounded-full font-medium transition-all duration-300 ${
          language === "en" ? "bg-primary text-primary-foreground shadow-lg" : "text-foreground hover:text-primary"
        }`}
      >
        EN
      </button>
      <button
        onClick={() => setLanguage("fr")}
        className={`px-4 py-1 rounded-full font-medium transition-all duration-300 ${
          language === "fr" ? "bg-primary text-primary-foreground shadow-lg" : "text-foreground hover:text-primary"
        }`}
      >
        FR
      </button>
    </div>
  )
}
