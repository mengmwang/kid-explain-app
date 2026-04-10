import { useState } from "react";
import { AgeSelector } from "./components/AgeSelector";
import { LanguageSelector } from "./components/LanguageSelector";
import { ModeSelector } from "./components/ModeSelector";
import { ExplanationOutput } from "./components/ExplanationOutput";
import type { AgeGroup, Language, Mode, ExplainResponse } from "./types";

export default function App() {
  const [question, setQuestion] = useState("");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("3-5");
  const [language, setLanguage] = useState<Language>("en");
  const [mode, setMode] = useState<Mode>("ollama");

  const [explanation, setExplanation] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleExplain = async () => {
    if (!question.trim()) return;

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
    if (e.key === "Enter" && (e.metaKey || e.ctrlKey)) {
      handleExplain();
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-violet-100 via-sky-50 to-amber-50 flex items-start justify-center p-4 pt-10 font-rounded">
      <div className="w-full max-w-lg">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-6xl mb-3">🧒</div>
          <h1 className="text-4xl font-extrabold text-slate-800 tracking-tight">
            KidExplain
          </h1>
          <p className="text-slate-500 mt-2 text-base font-medium">
            Explain anything to your little one — in simple, loving words.
          </p>
        </div>

        {/* Card */}
        <div className="bg-white/80 backdrop-blur-sm rounded-3xl shadow-xl shadow-slate-200/60 p-6 border border-white">
          {/* Question Input */}
          <div className="mb-5">
            <label className="block text-sm font-700 text-slate-600 mb-2">
              What would you like to explain?
            </label>
            <textarea
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="e.g. Why is the sky blue? Where do babies come from? What is death?"
              rows={3}
              className="w-full rounded-2xl border-2 border-slate-200 bg-slate-50 px-4 py-3 text-slate-800 placeholder-slate-400 text-base font-medium resize-none focus:outline-none focus:border-violet-400 focus:bg-white transition-colors"
            />
            <p className="text-xs text-slate-400 mt-1 text-right">
              ⌘+Enter to submit
            </p>
          </div>

          {/* Age + Language row */}
          <div className="grid grid-cols-1 gap-4 mb-5">
            <AgeSelector value={ageGroup} onChange={setAgeGroup} />
            <LanguageSelector value={language} onChange={setLanguage} />
          </div>

          {/* Footer row: mode + button */}
          <div className="flex items-center justify-between gap-3">
            <ModeSelector value={mode} onChange={setMode} />
            <button
              onClick={handleExplain}
              disabled={isLoading || !question.trim()}
              className="px-6 py-2.5 rounded-2xl bg-violet-600 hover:bg-violet-700 active:bg-violet-800 text-white font-bold text-base shadow-md shadow-violet-200 transition-all duration-150 disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
            >
              {isLoading ? "Thinking..." : "Explain ✨"}
            </button>
          </div>

          {/* Output */}
          <ExplanationOutput
            explanation={explanation}
            isLoading={isLoading}
            error={error}
          />
        </div>

        <p className="text-center text-xs text-slate-400 mt-5 font-medium">
          Powered by Ollama · gemma4:e2b
        </p>
      </div>
    </div>
  );
}
