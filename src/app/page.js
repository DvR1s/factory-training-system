"use client";

import Link from "next/link";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

export default function Home() {

  const { language } = useLanguage();

  const translations = {
    en: {
      title: "Factory Training System",
      description:
        "Digital SOP and machine training platform for factory employees.",
      button: "Go to Machine Selection",
    },

    lt: {
      title: "Gamyklos Mokymų Sistema",
      description:
        "Skaitmeninė SOP ir įrenginių mokymų platforma darbuotojams.",
      button: "Eiti į Įrenginių Pasirinkimą",
    },
  };

  const t = translations[language];

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white flex flex-col items-center justify-center px-6">

      {/* Top Right Language Switch */}
      <div className="absolute top-6 right-6">
        <LanguageSwitcher />
      </div>

      {/* Title */}
      <h1 className="text-5xl font-bold mb-6 text-center text-blue-900">
        {t.title}
      </h1>

      {/* Description */}
      <p className="text-lg text-blue-700 text-center max-w-2xl mb-10">
        {t.description}
      </p>

      {/* Main Button */}
      <Link
        href="/machines"
        className="bg-blue-700 text-white px-8 py-4 rounded-2xl text-lg hover:bg-blue-800 transition shadow-lg"
      >
        {t.button}
      </Link>

    </main>
  );
}