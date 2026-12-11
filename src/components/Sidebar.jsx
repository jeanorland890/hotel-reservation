import { ChevronsRight, ChevronsLeft, LogOut } from "lucide-react";
import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

// items: [{ id, label, icon, path }]
export default function Sidebar({
  items = [],
  active,
  onSelect,
  title = "Menu",
  logoutName = "Déconnexion",
  logoutIcon = <LogOut className="w-5 h-5" />,
  onLogout,
  className = "",
}) {
  const [collapsed, setCollapsed] = useState(false);
  // Gestion automatique du collapse selon la taille de l'écran
  useEffect(() => {
    const handleResize = () => {
      // Si la largeur descend en dessous de 1024px (tablette/mobile), on ferme la sidebar
      if (window.innerWidth < 1024) {
        setCollapsed(true);
      } else {
        setCollapsed(false);
      }
    };

    // Vérifier au chargement initial de la page
    handleResize();

    // Écouter les changements de taille de la fenêtre
    window.addEventListener("resize", handleResize);

    // Nettoyer l'écouteur lors du démontage du composant
    return () => window.removeEventListener("resize", handleResize);
  }, []);
  return (
    <aside
      className={`min-h-screen transition-all flex flex-col ${collapsed ? "w-16" : "w-56"}  ${className}`}
    >
      <div className="flex items-center justify-between p-3 mb-5">
        {!collapsed && (
          <span className="font-bold text-indigo-600">{title}</span>
        )}
        <button
          type="button"
          onClick={() => setCollapsed(!collapsed)}
          className="p-1 rounded-lg hover:bg-slate-100 flex justify-center items-center"
        >
          {collapsed ? <ChevronsRight /> : <ChevronsLeft />}
        </button>
      </div>
      <ul className="px-2 space-y-3 mb-10">
        {items.map((it) => (
          <li key={it.id}>
            <Link
              to={it.path}
              title={it.label}
              onClick={() => onSelect?.(it.id)}
              className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm ${active === it.id ? "bg-indigo-50 text-indigo-700 font-medium" : "text-slate-600 hover:bg-slate-100"}`}
            >
              <span>{it.icon}</span>
              {!collapsed && <span>{it.label}</span>}
            </Link>
          </li>
        ))}
      </ul>
      {onLogout && (
        <div className="px-2">
          <button
            type="button"
            onClick={onLogout}
            title={logoutName}
            className="w-full flex items-center justify-center gap-3 px-3 py-2 rounded-lg text-sm bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            <span>{logoutIcon}</span>
            {!collapsed && <span>{logoutName}</span>}
          </button>
        </div>
      )}
    </aside>
  );
}
