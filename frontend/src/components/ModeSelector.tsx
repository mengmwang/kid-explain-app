import type { Mode } from "../types";

interface ModeSelectorProps {
  value: Mode;
  onChange: (value: Mode) => void;
}

export function ModeSelector({ value, onChange }: ModeSelectorProps) {
  return (
    <div className="flex items-center gap-3">
      <span className="text-xs font-semibold text-slate-400 uppercase tracking-wide">
        LLM Mode
      </span>
      <div className="flex rounded-xl overflow-hidden border border-slate-200 text-sm font-semibold">
        <button
          onClick={() => onChange("ollama")}
          className={`px-4 py-1.5 transition-colors cursor-pointer
            ${value === "ollama" ? "bg-slate-700 text-white" : "bg-white text-slate-500 hover:bg-slate-50"}`}
        >
          Ollama
        </button>
        <button
          disabled
          title="API mode coming soon"
          className="px-4 py-1.5 bg-white text-slate-300 cursor-not-allowed"
        >
          API
        </button>
      </div>
    </div>
  );
}
