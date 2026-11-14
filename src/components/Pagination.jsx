export default function Pagination({ page, totalPages, onChange }) {
  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) pages.push(p);
    else if (pages[pages.length - 1] !== "…") pages.push("…");
  }
  const btn = "min-w-9 h-9 px-2 rounded-lg text-sm";
  return (
    <div className="flex items-center gap-1">
      <button type="button" disabled={page <= 1} onClick={() => onChange(page - 1)} className={`${btn} hover:bg-slate-100 disabled:opacity-40`}>‹</button>
      {pages.map((p, i) =>
        p === "…" ? <span key={i} className="px-1 text-slate-400">…</span> : (
          <button type="button" key={i} onClick={() => onChange(p)} className={`${btn} ${p === page ? "bg-indigo-600 text-white" : "hover:bg-slate-100"}`}>{p}</button>
        )
      )}
      <button type="button" disabled={page >= totalPages} onClick={() => onChange(page + 1)} className={`${btn} hover:bg-slate-100 disabled:opacity-40`}>›</button>
    </div>
  );
}
