"use client";

import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";

import { RAL_DATA } from "@/data/ralRecipes";

export default function RalDatabaseCalculator() {

  const { language } = useLanguage();

  const translations = {
    en: {
      title: "Database RAL Calculator",
      select: "Select RAL",
      grams: "Total grams",
      placeholder: "Enter grams",
      additive: "ADDITIVE",
      additiveInfo: "700g per 5kg",
      unavailableTitle: "RAL Recipe Unavailable",
      unavailableText: "No mixing data has been provided yet.",
    },

    lt: {
      title: "RAL Duomenų Bazės Skaičiuoklė",
      select: "Pasirinkite RAL",
      grams: "Bendras gramų kiekis",
      placeholder: "Įveskite gramus",
      additive: "PRIEDAS",
      additiveInfo: "700g per 5kg",
      unavailableTitle: "RAL Receptas Nepasiekiamas",
      unavailableText: "Maišymo duomenys dar nepateikti.",
    },
  };

  const t = translations[language];

  const [selectedRal, setSelectedRal] = useState("2000");

  const [totalGrams, setTotalGrams] = useState("");

  const recipe = RAL_DATA[selectedRal];

  const isAvailable = recipe.possible;

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border border-blue-200 h-full flex flex-col">

      {/* Title */}
      <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
        {t.title}
      </h2>

      {/* Select */}
      <div className="mb-5">

        <label className="block mb-2 text-blue-900 font-semibold">
          {t.select}
        </label>

        <select
          value={selectedRal}
          onChange={(e) => setSelectedRal(e.target.value)}
          className="w-full border border-blue-400 rounded-2xl p-4 text-blue-900 bg-white"
        >

          {Object.entries(RAL_DATA).map(([ral, data]) => (

            <option key={ral} value={ral}>
              RAL {ral} - {data.name}
            </option>

          ))}

        </select>

      </div>

      {/* Grams */}
      <div className="mb-8">

        <label className="block mb-2 text-blue-900 font-semibold">
          {t.grams}
        </label>

        <input
          type="number"
          value={totalGrams}
          onChange={(e) => setTotalGrams(e.target.value)}
          placeholder={t.placeholder}
          className="w-full border border-blue-400 rounded-2xl p-4 text-blue-900 bg-white"
        />

      </div>

      {/* Unavailable Warning */}
      {!isAvailable ? (

        <div className="bg-red-100 border border-red-400 rounded-2xl p-6 text-center">

          <p className="text-2xl font-bold text-red-900 mb-3">
            {t.unavailableTitle}
          </p>

          <p className="text-red-800 text-lg">
            {t.unavailableText}
          </p>

        </div>

      ) : (

        <div className="space-y-4">

          {/* Recipe Results */}
          {recipe.mix.map((item) => {

            const grams =
              totalGrams
                ? ((Number(totalGrams) * item.percent) / 100).toFixed(1)
                : 0;

            return (

              <div
                key={item.color}
                className="bg-blue-50 rounded-2xl p-5 border border-blue-200"
              >

                <div className="flex justify-between items-center">

                  <div>

                    <p className="font-bold text-blue-900 text-xl">
                      {item.color}
                    </p>

                    <p className="text-blue-900 text-lg">
                      {item.percent}%
                    </p>

                  </div>

                  <div>

                    <p className="text-4xl font-bold text-blue-900">
                      {grams} g
                    </p>

                  </div>

                </div>

              </div>

            );
          })}

          {/* Additive */}
          {totalGrams && (

            <div className="bg-yellow-100 rounded-2xl p-5 border border-yellow-400 mt-6">

              <div className="flex justify-between items-center">

                <div>

                  <p className="font-bold text-yellow-900 text-xl">
                    {t.additive}
                  </p>

                  <p className="text-yellow-900">
                    {t.additiveInfo}
                  </p>

                </div>

                <div>

                  <p className="text-4xl font-bold text-yellow-900">

                    {(Number(totalGrams) * 0.14).toFixed(1)} g

                  </p>

                </div>

              </div>

            </div>

          )}

        </div>

      )}

    </div>
  );
}