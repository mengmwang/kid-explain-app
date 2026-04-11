import type { Language } from "../types";

interface LanguageSelectorProps {
  value: Language;
  onChange: (value: Language) => void;
}

const options: { value: Language; label: string; native: string; emoji: string }[] = [
  { value: "en", label: "English", native: "English", emoji: "🇦🇺" },
  { value: "zh", label: "Chinese", native: "中文", emoji: "🇨🇳" },
  { value: "fa", label: "Farsi", native: "فارسی", emoji: "🇮🇷" },
];

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-semibold text-slate-600 mb-2">
        Language
      </label>
      <div className="flex gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex-1 flex flex-col items-center justify-center gap-1 py-3 px-2 rounded-2xl border-2 font-semibold transition-all duration-150 cursor-pointer
              ${
                value === opt.value
                  ? "border-sky-500 bg-sky-50 text-sky-700 shadow-sm"
                  : "border-slate-200 bg-white text-slate-500 hover:border-sky-300 hover:bg-sky-50/50"
              }`}
          >
            <span className="text-2xl">{opt.emoji}</span>
            <span className="text-sm font-bold">{opt.native}</span>
            <span className="text-xs font-normal opacity-60">{opt.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
