import { useState } from "react";

// links: [{ id, label }]
export default function Navbar({ brand = "Hôtel", links = [], active, onNavigate, right }) {
  const [open, setOpen] = useState(false);
  const item = (l) => (
    <button
      type="button"
      key={l.id}
      onClick={() => { onNavigate?.(l.id); setOpen(false); }}
      className={`px-3 py-2 rounded-lg text-sm text-left ${active === l.id ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-100"}`}
    >
      {l.label}
    </button>
  );
  return (
    <nav className="bg-white border-b border-slate-200">
      <div className="flex items-center justify-between px-4 h-14">
        <span className="font-bold text-indigo-600">{brand}</span>
        <div className="hidden md:flex gap-1">{links.map(item)}</div>
        <div className="flex items-center gap-2">
          {right}
          <button type="button" onClick={() => setOpen(!open)} className="md:hidden w-9 h-9 rounded-lg hover:bg-slate-100">{open ? "✕" : "☰"}</button>
        </div>
      </div>
      {open && <div className="md:hidden flex flex-col gap-1 px-4 pb-3">{links.map(item)}</div>}
    </nav>
  );
}
