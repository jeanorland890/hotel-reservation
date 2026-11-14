import React, { useEffect, useRef, useState } from 'react';
import Calendar from "./Calendar";
import {CalendarDays} from "lucide-react";

const fmt = (v) => (v ? v.split("-").reverse().join("/") : "");

export default function DatePicker({ label, value, onChange, min, placeholder = "jj/mm/aaaa" }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
    document.addEventListener("mousedown", close);
    return () => document.removeEventListener("mousedown", close);
  }, []);

  return (
    <div className="relative w-64" ref={ref}>
      {label && <label className="block text-sm font-medium text-slate-700 mb-1">{label}</label>}
      <button type="button" onClick={() => setOpen(!open)} className="w-full flex items-center justify-between rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-left outline-none focus-visible:ring-2 focus-visible:ring-indigo-400">
        <span className={value ? "text-slate-900" : "text-slate-400"}>{fmt(value) || placeholder}</span>
        <span><CalendarDays /></span>
      </button>
      {open && (
        <div className="absolute z-20 mt-1 shadow-lg">
          <Calendar value={value} min={min} onChange={(v) => { onChange?.(v); setOpen(false); }} />
        </div>
      )}
    </div>
  );
}
