interface ExplanationOutputProps {
  explanation: string | null;
  isLoading: boolean;
  error: string | null;
}

export function ExplanationOutput({
  explanation,
  isLoading,
  error,
}: ExplanationOutputProps) {
  if (isLoading) {
    return (
      <div className="mt-6 p-6 rounded-3xl bg-amber-50 border-2 border-amber-200 min-h-[120px] flex items-center justify-center">
        <div className="flex items-center gap-3 text-amber-600">
          <span className="text-3xl animate-bounce">🤔</span>
          <div>
            <p className="font-bold text-base">Thinking...</p>
            <p className="text-sm opacity-70">Finding the right words</p>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="mt-6 p-5 rounded-3xl bg-red-50 border-2 border-red-200 min-h-[80px] flex items-start gap-3">
        <span className="text-2xl mt-0.5">😕</span>
        <div>
          <p className="font-bold text-red-700 text-sm">Something went wrong</p>
          <p className="text-red-600 text-sm mt-1">{error}</p>
        </div>
      </div>
    );
  }

  if (!explanation) {
    return (
      <div className="mt-6 p-6 rounded-3xl bg-slate-50 border-2 border-dashed border-slate-200 min-h-[120px] flex flex-col items-center justify-center text-slate-400 gap-2">
        <span className="text-4xl">💬</span>
        <p className="text-sm font-semibold">The explanation will appear here</p>
      </div>
    );
  }

  return (
    <div className="mt-6 p-6 rounded-3xl bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
      <div className="flex items-center gap-2 mb-3">
        <span className="text-xl">✨</span>
        <span className="text-sm font-bold text-green-700 uppercase tracking-wide">
          Here's the explanation
        </span>
      </div>
      <p className="text-slate-800 text-lg leading-relaxed font-medium whitespace-pre-wrap">
        {explanation}
      </p>
    </div>
  );
}
