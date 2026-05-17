"use client";

import NavigationButtons from "@/components/NavigationButtons";
import LanguageSwitcher from "@/components/LanguageSwitcher";

import { useLanguage } from "@/context/LanguageContext";

import RalDatabaseCalculator from "@/components/calculators/RalDatabaseCalculator";
import RalManualCalculator from "@/components/calculators/RalManualCalculator";

export default function RalCalculatorPage() {
  const { language } = useLanguage();

  const translations = {
    en: {
      title: "RAL Calculator",
      manual: "Manual Mixing",
    },

    lt: {
      title: "RAL Skaičiuoklė",
      manual: "Rankinis Maišymas",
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

      {/* Page Title */}
      <h1 className="text-5xl font-bold text-blue-900 mb-12 text-center">
        {t.title}
      </h1>

      {/* Two Column Layout */}
      <div className="grid lg:grid-cols-2 gap-8 max-w-7xl mx-auto">
        {/* Left Side */}
        <RalDatabaseCalculator />

        {/* Right Side Placeholder */}
        <RalManualCalculator />
      </div>
    </main>
  );
}
