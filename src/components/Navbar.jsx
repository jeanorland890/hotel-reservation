// links: [{ id, label }]
export default function Navbar({
  brand = "",
  links = [],
  active,
  onNavigate,
  right,
  className = "",
}) {
  const item = (l) => (
    <button
      type="button"
      key={l.id}
      onClick={() => {
        onNavigate?.(l.id);
      }}
      className={`px-3 py-2 rounded-lg text-sm text-left ${active === l.id ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-100"}`}
    >
      {l.label}
    </button>
  );
  return (
    <nav className={`${className}`}>
      <div className="flex items-center justify-between px-4 h-14">
        <span className="font-bold text-indigo-600">{brand}</span>
        <div className="hidden md:flex gap-1">{links.map(item)}</div>
        <div className="flex items-center gap-2">{right}</div>
      </div>
    </nav>
  );
}
