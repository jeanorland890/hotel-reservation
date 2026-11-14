import { useState } from "react";

export default function Rating({ value = 0, onChange, max = 5, readOnly = false, size = "text-2xl" }) {
  const [hover, setHover] = useState(0);
  const shown = hover || value;
  return (
    <div className={`inline-flex ${size}`} onMouseLeave={() => setHover(0)}>
      {Array.from({ length: max }, (_, i) => i + 1).map((n) => (
        <button
          type="button"
          key={n}
          disabled={readOnly}
          onMouseEnter={() => !readOnly && setHover(n)}
          onClick={() => onChange?.(n === value ? 0 : n)}
          className={`${n <= shown ? "text-amber-400" : "text-slate-300"} ${readOnly ? "cursor-default" : "cursor-pointer"}`}
        >
          ★
        </button>
      ))}
    </div>
  );
}
