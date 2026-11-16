export default function Card({
  title,
  subtitle,
  footer,
  actions,
  children,
  className = "",
}) {
  return (
    <div
      className={`bg-white rounded-xl border border-slate-200 shadow-sm overflow-hidden ${className}`}
    >
      {(title || actions) && (
        <div className="flex items-start justify-between gap-3 px-5 pt-4">
          <div>
            {title && <h3 className="font-semibold text-slate-900">{title}</h3>}
            {subtitle && <p className="text-sm text-slate-500">{subtitle}</p>}
          </div>
          {actions}
        </div>
      )}
      <div className="px-5 py-4">{children}</div>
      {footer && (
        <div className="px-5 py-3 bg-slate-50 border-t border-slate-200">
          {footer}
        </div>
      )}
    </div>
  );
}
