import type { Language } from "../types";

interface LanguageSelectorProps {
  value: Language;
  onChange: (value: Language) => void;
}

const options: { value: Language; label: string; native: string }[] = [
  { value: "en", label: "English", native: "English" },
  { value: "zh", label: "Chinese", native: "中文" },
  { value: "fa", label: "Farsi", native: "فارسی" },
];

export function LanguageSelector({ value, onChange }: LanguageSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-700 text-slate-600 mb-2">
        Language
      </label>
      <div className="flex gap-2">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex-1 py-2 px-3 rounded-xl border-2 font-semibold text-sm transition-all duration-150 cursor-pointer
              ${
                value === opt.value
                  ? "border-sky-500 bg-sky-50 text-sky-700"
                  : "border-slate-200 bg-white text-slate-500 hover:border-sky-300 hover:bg-sky-50/50"
              }`}
          >
            <div className="font-bold">{opt.native}</div>
            <div className="text-xs font-normal opacity-70">{opt.label}</div>
          </button>
        ))}
      </div>
    </div>
  );
}
