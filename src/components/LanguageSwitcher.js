"use client";

import { useLanguage } from "@/context/LanguageContext";

export default function LanguageSwitcher() {

  const { language, setLanguage } = useLanguage();

  return (
    <div className="flex gap-3">

      <button
        onClick={() => setLanguage("en")}
        className={`px-4 py-2 rounded-xl border transition ${
          language === "en"
            ? "bg-blue-700 text-white border-blue-700"
            : "border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white"
        }`}
      >
        ENG
      </button>

      <button
        onClick={() => setLanguage("lt")}
        className={`px-4 py-2 rounded-xl border transition ${
          language === "lt"
            ? "bg-blue-700 text-white border-blue-700"
            : "border-blue-700 text-blue-700 hover:bg-blue-700 hover:text-white"
        }`}
      >
        LT
      </button>

    </div>
  );
}