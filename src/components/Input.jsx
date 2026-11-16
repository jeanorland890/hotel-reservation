import { useState } from "react";

// type "number" => saisie filtrée sans les flèches natives
export default function Input({
  label,
  value = "",
  onChange,
  onBlur,
  placeholder,
  icon,
  error,
  type = "text",
  disabled,
  right,
  className = "",
}) {
  const [focus, setFocus] = useState(false);
  const handle = (e) => {
    let v = e.target.value;
    if (type === "number") v = v.replace(/[^0-9.,-]/g, "");
    onChange?.(v);
  };
  return (
    <div className={`w-full`}>
      {label && (
        <label className="block text-sm font-medium text-slate-700 mb-1">
          {label}
        </label>
      )}
      <div
        className={`flex items-center gap-2 rounded-lg border px-3 transition ${error ? "border-red-400" : focus ? "border-indigo-500 ring-2 ring-indigo-100" : "border-slate-300"} ${disabled ? "opacity-50" : ""} ${className}`}
      >
        {icon && <span className="text-slate-400">{icon}</span>}
        <input
          type={type === "password" ? "password" : "text"}
          inputMode={type === "number" ? "decimal" : undefined}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          onChange={handle}
          onFocus={() => setFocus(true)}
          onBlur={() => {
            setFocus(false);
            onBlur?.();
          }}
          autoComplete="off"
          className="flex-1 min-w-0  bg-transparent py-2 text-sm outline-none appearance-none"
        />
        {right}
      </div>
      {error && <p className="mt-1 text-xs text-red-600">{error}</p>}
    </div>
  );
}
