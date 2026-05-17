"use client";

import Link from "next/link";
import { useParams } from "next/navigation";

import machines from "@/data/machines";

import NavigationButtons from "@/components/NavigationButtons";
import LanguageSwitcher from "@/components/LanguageSwitcher";
import { useLanguage } from "@/context/LanguageContext";

export default function MachinePage() {

  const params = useParams();

  const { language } = useLanguage();

  const machine = machines.find(
    (m) => m.id === params.id
  );

  if (!machine) {
    return (
      <main className="p-10">
        Machine not found
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-gradient-to-b from-blue-50 to-white p-8">

      {/* Top Navigation */}
      <div className="flex justify-between items-center mb-12">

        <NavigationButtons />

        <LanguageSwitcher />

      </div>

      {/* Machine Title */}
      <div className="max-w-5xl mx-auto">

        <h1 className="text-5xl font-bold text-blue-900 mb-10">
          {machine.name[language]}
        </h1>

        {/* Trainings */}
        <div className="grid gap-5">

          {machine.trainings.map((training) => (

            <Link
              key={training.id}
              href={`/machines/${machine.id}/${training.id}`}
              className="bg-white border border-blue-200 rounded-2xl p-6 shadow hover:shadow-lg hover:border-blue-400 transition text-left"
            >

              <h2 className="text-2xl font-semibold text-blue-800">
                {training.title[language]}
              </h2>

              <p className="text-blue-900 mt-2">

                {training.type === "training" &&
                  (language === "en"
                    ? "Training Procedure"
                    : "Mokymo Procedūra")}

                {training.type === "check" &&
                  (language === "en"
                    ? "Check Procedure"
                    : "Patikros Procedūra")}

                {training.type === "tool" &&
                  (language === "en"
                    ? "Interactive Tool"
                    : "Interaktyvus Įrankis")}

              </p>

            </Link>

          ))}

        </div>

      </div>

    </main>
  );
}