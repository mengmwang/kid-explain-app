import { useState, useEffect } from "react";
import { AgeSelector } from "./components/AgeSelector";
import { LanguageSelector } from "./components/LanguageSelector";
import { ModeSelector } from "./components/ModeSelector";
import { ExplanationOutput } from "./components/ExplanationOutput";
import type { AgeGroup, Language, Mode, ExplainResponse } from "./types";

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() => window.innerWidth < 768);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const handler = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);
  return isMobile;
}

export default function App() {
  const [question, setQuestion] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("3-5");
  const [language, setLanguage] = useState<Language>("en");
  const [mode, setMode] = useState<Mode>("ollama");
  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [model, setModel] = useState<string | null>(null);

  const isMobile = useIsMobile();

  useEffect(() => {
    fetch("/api/config")
      .then((r) => r.json())
      .then((d) => setModel(d.model))
      .catch(() => null);
  }, []);

  const handleExplain = async () => {
    if (!question.trim() || isLoading) return;
    setIsLoading(true);
    setError(null);
    setExplanation(null);
    try {
      const res = await fetch("/api/explain", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question: question.trim(),
          age_group: ageGroup,
          language,
          mode,
        }),
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.detail ?? `Server error: ${res.status}`);
      }
      const data: ExplainResponse = await res.json();
      setExplanation(data.explanation);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unknown error occurred");
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    // Desktop: plain Enter submits. Shift+Enter adds a newline.
    if (!isMobile && e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleExplain();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-50 to-amber-50 font-rounded">
      {/* ── Desktop layout ── */}
      <div className="hidden md:flex flex-col items-center px-6 pt-20 pb-16">
        <div className="w-full max-w-2xl">

          {/* Top bar */}
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-3">
              <span className="text-3xl">🧒</span>
              <h1 className="text-3xl font-extrabold text-slate-800 tracking-tight">KidExplain</h1>
            </div>
            <ModeSelector value={mode} onChange={setMode} />
          </div>
          <p className="text-base text-slate-400 font-medium mb-8">
            Explain anything to your child, in words they understand.
          </p>

          {/* Controls row: age + language side by side */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <AgeSelector value={ageGroup} onChange={setAgeGroup} />
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>

          {/* Textarea — hero element */}
          <div className="relative">
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What would you like to explain to your child?&#10;e.g. Why is the sky blue? What is death? Where do babies come from?"
              rows={3}
              className="w-full rounded-3xl border-2 border-slate-200 bg-white/90 px-6 py-4 text-slate-800 placeholder-slate-400 text-base font-medium resize-none focus:outline-none focus:border-violet-400 focus:bg-white transition-colors shadow-lg shadow-slate-100"
            />
            <span className="absolute bottom-4 right-5 text-xs text-slate-400 pointer-events-none select-none">
              {isLoading ? "Thinking..." : "Enter ↵ to explain · Shift+Enter for newline"}
            </span>
          </div>

          {/* Output */}
          <ExplanationOutput explanation={explanation} isLoading={isLoading} error={error} />

          {/* Footer */}
          <p className="text-center text-xs text-slate-400 mt-6 font-medium">
            Powered by Ollama{model ? ` · ${model}` : ""}
          </p>
        </div>
      </div>

      {/* ── Mobile layout ── */}
      <div className="flex md:hidden flex-col min-h-screen px-4 pt-10 pb-8">

        {/* Header */}
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <span className="text-2xl">🧒</span>
            <h1 className="text-2xl font-extrabold text-slate-800 tracking-tight">KidExplain</h1>
          </div>
          <ModeSelector value={mode} onChange={setMode} />
        </div>
        <p className="text-sm text-slate-400 font-medium mb-6">
          Explain anything to your child, in words they understand.
        </p>

        {/* Age */}
        <div className="mb-4">
          <AgeSelector value={ageGroup} onChange={setAgeGroup} />
        </div>

        {/* Language */}
        <div className="mb-5">
          <LanguageSelector value={language} onChange={setLanguage} />
        </div>

        {/* Textarea */}
        <div className="mb-4">
          <label className="block text-sm font-semibold text-slate-600 mb-2">
            What would you like to explain?
          </label>
          <textarea
            value={question}
            onChange={(e) => setQuestion(e.target.value)}
            placeholder="e.g. Why is the sky blue? What is death?"
            rows={4}
            className="w-full rounded-2xl border-2 border-slate-200 bg-white/90 px-4 py-3 text-slate-800 placeholder-slate-400 text-base font-medium resize-none focus:outline-none focus:border-violet-400 focus:bg-white transition-colors shadow-sm"
          />
        </div>

        {/* Big tap button */}
        <button
          onClick={handleExplain}
          disabled={isLoading || !question.trim()}
          className="w-full py-4 rounded-2xl bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white font-bold text-lg shadow-lg shadow-violet-200 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
        >
          {isLoading ? "Thinking..." : "Explain ✨"}
        </button>

        {/* Output */}
        <ExplanationOutput explanation={explanation} isLoading={isLoading} error={error} />

        {/* Footer */}
        <p className="text-center text-xs text-slate-400 mt-6 font-medium">
          Powered by Ollama{model ? ` · ${model}` : ""}
        </p>
      </div>
    </div>
  );
}
