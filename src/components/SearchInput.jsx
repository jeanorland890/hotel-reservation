import { useEffect, useState } from "react";
import { Search, X } from "lucide-react";
import Input from "./Input";

// onSearch est appelé après `delay` ms sans frappe
export default function SearchInput({
  onSearch,
  placeholder = "Rechercher…",
  delay = 300,
  className = "",
}) {
  const [q, setQ] = useState("");
  useEffect(() => {
    const t = setTimeout(() => onSearch?.(q), delay);
    return () => clearTimeout(t);
  }, [delay, onSearch, q]);
  return (
    <Input
      className={` ${className}`}
      icon={<Search className="w-4 h-4" />}
      value={q}
      onChange={setQ}
      placeholder={placeholder}
      right={
        q && (
          <button
            type="button"
            onClick={() => setQ("")}
            className="text-slate-400 hover:text-slate-600 flex items-center"
          >
            <X className="w-4 h-4" />
          </button>
        )
      }
    />
  );
}
