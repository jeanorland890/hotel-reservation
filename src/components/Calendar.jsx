import { useState } from "react";

const MOIS = ["Janvier","Février","Mars","Avril","Mai","Juin","Juillet","Août","Septembre","Octobre","Novembre","Décembre"];
const JOURS = ["L","M","M","J","V","S","D"];
export const toKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

// value: "YYYY-MM-DD" | null ; marked: ["YYYY-MM-DD", ...] ; min: "YYYY-MM-DD"
export default function Calendar({ value, onChange, marked = [], min }) {
  const start = value ? new Date(value + "T00:00:00") : new Date();
  const [view, setView] = useState({ y: start.getFullYear(), m: start.getMonth() });

  const first = (new Date(view.y, view.m, 1).getDay() + 6) % 7;
  const days = new Date(view.y, view.m + 1, 0).getDate();
  const cells = [...Array(first).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)];
  const go = (n) => setView(({ y, m }) => { const d = new Date(y, m + n, 1); return { y: d.getFullYear(), m: d.getMonth() }; });
  const today = toKey(new Date());

  return (
    <div className="w-72 bg-white rounded-xl border border-slate-200 p-3 select-none">
      <div className="flex items-center justify-between mb-2">
        <button type="button" onClick={() => go(-1)} className="w-8 h-8 rounded-lg hover:bg-slate-100">‹</button>
        <span className="text-sm font-semibold">{MOIS[view.m]} {view.y}</span>
        <button type="button" onClick={() => go(1)} className="w-8 h-8 rounded-lg hover:bg-slate-100">›</button>
      </div>
      <div className="grid grid-cols-7 text-center text-xs text-slate-400 mb-1">{JOURS.map((j, i) => <span key={i}>{j}</span>)}</div>
      <div className="grid grid-cols-7 gap-1">
        {cells.map((d, i) => {
          if (!d) return <span key={i} />;
          const key = toKey(new Date(view.y, view.m, d));
          const disabled = min && key < min;
          const active = key === value;
          return (
            <button
              type="button"
              key={i}
              disabled={disabled}
              onClick={() => onChange?.(key)}
              className={`relative h-8 rounded-lg text-sm ${active ? "bg-indigo-600 text-white" : "hover:bg-indigo-50"} ${key === today && !active ? "ring-1 ring-indigo-300" : ""} ${disabled ? "text-slate-300 cursor-not-allowed hover:bg-transparent" : ""}`}
            >
              {d}
              {marked.includes(key) && <span className={`absolute bottom-0.5 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full ${active ? "bg-white" : "bg-indigo-500"}`} />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
