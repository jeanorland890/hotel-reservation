import { useState } from "react";

// items: [{ id, label, icon }]
export default function Sidebar({ items = [], active, onSelect, title = "Menu" }) {
  const [collapsed, setCollapsed] = useState(false);
  return (
    <aside className={`h-full bg-white border-r border-slate-200 transition-all ${collapsed ? "w-16" : "w-56"}`}>
      <div className="flex items-center justify-between p-3">
        {!collapsed && <span className="font-bold text-indigo-600">{title}</span>}
        <button type="button" onClick={() => setCollapsed(!collapsed)} className="w-8 h-8 rounded-lg hover:bg-slate-100">{collapsed ? "»" : "«"}</button>
      </div>
      <ul className="px-2 space-y-1">
        {items.map((it) => (
          <li key={it.id}>
            <button
              type="button"
              title={it.label}
              onClick={() => onSelect?.(it.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${active === it.id ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <span>{it.icon}</span>
              {!collapsed && <span>{it.label}</span>}
            </button>
          </li>
        ))}
      </ul>
    </aside>
  );
}
