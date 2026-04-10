import type { AgeGroup } from "../types";

interface AgeSelectorProps {
  value: AgeGroup;
  onChange: (value: AgeGroup) => void;
}

const options: { value: AgeGroup; label: string; emoji: string; desc: string }[] = [
  { value: "0-2", label: "0–2 years", emoji: "👶", desc: "Baby talk" },
  { value: "3-5", label: "3–5 years", emoji: "🧒", desc: "Simple words" },
  { value: "5-8", label: "5–8 years", emoji: "🧑", desc: "Basic reasoning" },
];

export function AgeSelector({ value, onChange }: AgeSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-700 text-slate-600 mb-2">
        Child's Age
      </label>
      <div className="flex gap-3">
        {options.map((opt) => (
          <button
            key={opt.value}
            onClick={() => onChange(opt.value)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 px-4 rounded-2xl border-2 font-semibold transition-all duration-150 cursor-pointer
              ${
                value === opt.value
                  ? "border-violet-500 bg-violet-50 text-violet-700 shadow-sm"
                  : "border-slate-200 bg-white text-slate-500 hover:border-violet-300 hover:bg-violet-50/50"
              }`}
          >
            <span className="text-2xl">{opt.emoji}</span>
            <span className="text-sm font-bold">{opt.label}</span>
            <span className="text-xs font-normal opacity-70">{opt.desc}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
