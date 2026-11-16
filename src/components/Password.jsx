import React, { useState } from 'react';
import { Lock, Eye, EyeOff } from "lucide-react";
import Input from "./Input";

const score = (v) => [/.{8,}/, /[A-Z]/, /[0-9]/, /[^A-Za-z0-9]/].filter((r) => r.test(v)).length;
const labels = ["", "Faible", "Moyen", "Bon", "Fort"];
const colors = ["", "bg-red-500", "bg-amber-500", "bg-lime-500", "bg-green-500"];

// Le mot de passe est masqué avec des • (pas de type="password" natif, pas d'œil du navigateur)
export default function Password({ value = "", onChange, label = "Mot de passe",placeholder="", showStrength = true }) {
  const [show, setShow] = useState(false);
  const s = score(value);
  const display = show ? value : "•".repeat(value.length);

  const handle = (v) => {
    if (show) return onChange?.(v);
    // saisie masquée : on reconstruit la valeur réelle
    if (v.length < value.length) return onChange?.(value.slice(0, v.length));
    onChange?.(value + v.slice(value.length));
  };

  return (
    <div>
      <Input
        label={label}
        icon={<Lock className="w-4 h-4" />}
        value={display}
        onChange={handle}
        placeholder={placeholder}
        right={
          <button type="button" onClick={() => setShow(!show)} className="text-indigo-600 flex items-center">
            {show ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
          </button>
        }
      />
      {showStrength && value && (
        <div className="mt-2">
          <div className="flex gap-1">{[1, 2, 3, 4].map((i) => <span key={i} className={`h-1 flex-1 rounded ${i <= s ? colors[s] : "bg-slate-200"}`} />)}</div>
          <p className="text-xs text-slate-500 mt-1">{labels[s]}</p>
        </div>
      )}
    </div>
  );
}