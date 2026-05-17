"use client";

import Link from "next/link";

import machines from "@/data/machines";

import NavigationButtons from "@/components/NavigationButtons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

export default function MachinesPage() {

  const { language } = useLanguage();

  const translations = {
    en: {
      title: "Select Machine",
    },

    lt: {
      title: "Pasirinkite Įrenginį",
    },
  };

  const t = translations[language];

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-8">

      {/* Top Navigation */}
      <div className="flex justify-between items-center mb-12">

        <NavigationButtons />

        <LanguageSwitcher />

      </div>

      {/* Title */}
      <h1 className="text-4xl font-bold text-blue-900 mb-10 text-center">
        {t.title}
      </h1>

      {/* Machine Cards */}
      <div className="max-w-4xl mx-auto grid gap-6">

        {machines.map((machine) => (

          <Link
            key={machine.id}
            href={`/machines/${machine.id}`}
            className="bg-white border border-blue-200 rounded-2xl p-6 shadow hover:shadow-lg hover:border-blue-400 transition"
          >
            <h2 className="text-2xl font-semibold text-blue-800">
              {machine.name[language]}
            </h2>

            <p className="text-blue-600 mt-2">
              {machine.description[language]}
            </p>
          </Link>

        ))}

      </div>

    </main>
  );
}