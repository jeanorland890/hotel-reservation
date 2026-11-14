import { useEffect, useRef, useState } from "react";

// options: [{ value, label }]
export default function Select({ label, options = [], value, onChange, placeholder = "Choisir…", className = "w-64" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);
  const current = options.find((o) => o.value === value);

  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className={`relative ${className}`} ref={ref}>
      {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        onKeyDown={(e) => e.key === "Escape" && setOpen(false)}
        className="w-full flex items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
      >
        <span className={current ? "text-slate-900" : "text-slate-400"}>{current?.label || placeholder}</span>
        <span className={`text-xs transition ${open ? "rotate-180" : ""}`}>▼</span>
      </button>
      {open && (
        <ul className="absolute z-20 mt-1 w-full max-h-56 overflow-auto rounded-lg border border-slate-200 bg-white shadow-lg py-1">
          {options.map((o) => (
            <li
              key={o.value}
              onClick={() => { onChange?.(o.value); setOpen(false); }}
              className={`px-3 py-2 text-sm cursor-pointer hover:bg-indigo-50 ${o.value === value ? "bg-indigo-50 text-indigo-700 font-medium" : ""}`}
            >
              {o.label}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
