const sizes = { sm: "w-4 h-4 border-2", md: "w-8 h-8 border-4", lg: "w-12 h-12 border-4" };

export default function Loader({ size = "md", label, fullscreen = false }) {
  const spinner = (
    <div className="flex flex-col items-center gap-2">
      <span className={`${sizes[size]} rounded-full border-indigo-200 border-t-indigo-600 animate-spin`} />
      {label && <span className="text-sm text-slate-500">{label}</span>}
    </div>
  );
  return fullscreen ? <div className="fixed inset-0 z-50 bg-white/70 flex items-center justify-center">{spinner}</div> : spinner;
}
