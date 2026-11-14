export default function Stepper({ steps = [], current = 0, onStepClick }) {
  return (
    <ol className="flex items-center w-full">
      {steps.map((s, i) => {
        const done = i < current, now = i === current;
        return (
          <li key={i} className={`flex items-center ${i < steps.length - 1 ? "flex-1" : ""}`}>
            <button type="button" onClick={() => done && onStepClick?.(i)} className="flex flex-col items-center gap-1">
              <span className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-semibold ${done ? "bg-indigo-600 text-white" : now ? "border-2 border-indigo-600 text-indigo-600" : "bg-slate-200 text-slate-500"}`}>
                {done ? "✓" : i + 1}
              </span>
              <span className={`text-xs ${now ? "text-indigo-700 font-medium" : "text-slate-500"}`}>{s}</span>
            </button>
            {i < steps.length - 1 && <span className={`flex-1 h-0.5 mx-2 mb-5 ${done ? "bg-indigo-600" : "bg-slate-200"}`} />}
          </li>
        );
      })}
    </ol>
  );
}
