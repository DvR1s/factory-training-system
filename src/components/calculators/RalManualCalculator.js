"use client";

import { useState } from "react";

import { useLanguage } from "@/context/LanguageContext";

export default function RalManualCalculator() {

  const { language } = useLanguage();

  const translations = {
    en: {
      title: "Manual Mixing",
      grams: "Total grams",
      placeholder: "Enter grams",
      color: "Color",
      percent: "Percent",
      gramsColumn: "Grams",
      codePlaceholder: "Code",
      percentPlaceholder: "%",
      add: "+ Add Color",
      total: "Total Percentage",
      additive: "ADDITIVE",
      additiveInfo: "700g per 5kg",
    },

    lt: {
      title: "Rankinis Maišymas",
      grams: "Bendras gramų kiekis",
      placeholder: "Įveskite gramus",
      color: "Spalva",
      percent: "Procentai",
      gramsColumn: "Gramai",
      codePlaceholder: "Kodas",
      percentPlaceholder: "%",
      add: "+ Pridėti Spalvą",
      total: "Bendras Procentas",
      additive: "PRIEDAS",
      additiveInfo: "700g per 5kg",
    },
  };

  const t = translations[language];

  const [totalGrams, setTotalGrams] = useState("");

  const [colors, setColors] = useState([
    { code: "", percent: "" },
  ]);

  // Update field
  function updateColor(index, field, value) {

    const updated = [...colors];

    updated[index][field] = value;

    setColors(updated);
  }

  // Add row
  function addColorRow() {

    if (colors.length >= 5) return;

    setColors([
      ...colors,
      { code: "", percent: "" },
    ]);
  }

  // Total %
  const totalPercent = colors.reduce(
    (sum, item) => sum + Number(item.percent || 0),
    0
  );

  return (
    <div className="bg-white rounded-3xl shadow-lg p-8 border border-blue-200 h-full flex flex-col">

      {/* Title */}
      <h2 className="text-3xl font-bold text-blue-900 text-center mb-8">
        {t.title}
      </h2>

      {/* Total grams */}
      <div className="mb-6">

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

      {/* Header */}
      <div className="grid grid-cols-3 gap-3 mb-4 px-2">

        <p className="font-semibold text-blue-900">
          {t.color}
        </p>

        <p className="font-semibold text-blue-900">
          {t.percent}
        </p>

        <p className="font-semibold text-blue-900 text-right">
          {t.gramsColumn}
        </p>

      </div>

      {/* Rows */}
      <div className="space-y-4">

        {colors.map((item, index) => {

          const grams =
            totalGrams && item.percent
              ? ((Number(totalGrams) * Number(item.percent)) / 100).toFixed(1)
              : 0;

          return (

            <div
              key={index}
              className="grid grid-cols-3 gap-3 items-center"
            >

              {/* Color */}
              <input
                type="text"
                placeholder={t.codePlaceholder}
                value={item.code}
                onChange={(e) =>
                  updateColor(index, "code", e.target.value)
                }
                className="border border-blue-400 rounded-2xl p-4 text-blue-900 bg-white"
              />

              {/* Percent */}
              <input
                type="number"
                placeholder={t.percentPlaceholder}
                value={item.percent}
                onChange={(e) =>
                  updateColor(index, "percent", e.target.value)
                }
                className="border border-blue-400 rounded-2xl p-4 text-blue-900 bg-white"
              />

              {/* Result */}
              <div className="text-right text-3xl font-bold text-blue-900">
                {grams} g
              </div>

            </div>

          );
        })}

      </div>

      {/* Add Row */}
      {colors.length < 5 && (

        <button
          onClick={addColorRow}
          className="mt-6 w-full border border-dashed border-blue-400 rounded-2xl p-4 text-blue-700 hover:bg-blue-50 transition"
        >
          {t.add}
        </button>

      )}

      {/* Total Percentage */}
      <div
        className={`mt-8 rounded-2xl p-6 border text-center ${
          totalPercent === 100
            ? "bg-green-100 border-green-400"
            : "bg-red-100 border-red-400"
        }`}
      >

        <p className="text-2xl font-semibold mb-3 text-black">
          {t.total}
        </p>

        <p className="text-5xl font-bold text-black">
          {totalPercent}%
        </p>

      </div>

      {/* Additive */}
      {totalGrams && (

        <div className="bg-yellow-100 rounded-2xl p-6 border border-yellow-400 mt-8">

          <div className="flex justify-between items-center">

            <div>

              <p className="font-bold text-yellow-900 text-2xl">
                {t.additive}
              </p>

              <p className="text-yellow-900 text-lg">
                {t.additiveInfo}
              </p>

            </div>

            <div>

              <p className="text-5xl font-bold text-yellow-900">

                {(Number(totalGrams) * 0.14).toFixed(1)} g

              </p>

            </div>

          </div>

        </div>

      )}

    </div>
  );
}