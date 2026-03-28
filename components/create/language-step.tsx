"use client";

import { useEffect } from "react";
import { Language } from "@/constants/video-data";
import { Globe } from "lucide-react";

interface LanguageStepProps {
  data: {
    language: string;
    countryCode: string;
    countryFlag: string;
    modelName: string;
    modelLangCode: string;
    voice: string | null;
  };
  onUpdate: (data: LanguageStepProps["data"]) => void;
  onValidation: (isValid: boolean) => void;
}

export function LanguageStep({ data, onUpdate, onValidation }: LanguageStepProps) {
  useEffect(() => {
    // We only validate that a language is selected. In this structure, it defaults to English.
    onValidation(!!data.modelLangCode);
  }, [data.modelLangCode, onValidation]);

  const handleLanguageChange = (lang: typeof Language[0]) => {
    onUpdate({
      ...lang,
      voice: null, // Reset voice when language changes
    });
  };

  return (
    <div className="language-step-root p-6">
      <div className="language-step-heading border-b border-slate-100 pb-5 mb-6">
        <h2 className="text-2xl font-bold text-slate-900 mb-1">Select Language</h2>
        <p className="text-sm text-slate-500">
          Select the language for your video script and captions.
        </p>
      </div>

      <div className="language-selection-section">
        <label className="flex items-center gap-2 text-sm font-semibold text-slate-500 uppercase tracking-wider mb-5">
          <Globe className="w-4 h-4" />
          Available Languages
        </label>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
          {Language.map((lang) => (
            <button
              key={lang.modelLangCode}
              className={`flex items-center gap-3 p-3 rounded-xl border-2 transition-all ${
                data.modelLangCode === lang.modelLangCode
                  ? "border-indigo-500 bg-indigo-50/50"
                  : "border-slate-200 bg-white hover:border-slate-300"
              }`}
              onClick={() => handleLanguageChange(lang)}
            >
              <span className="text-2xl">{lang.countryFlag}</span>
              <span className={`font-medium ${data.modelLangCode === lang.modelLangCode ? "text-indigo-900" : "text-slate-700"}`}>
                {lang.language}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
