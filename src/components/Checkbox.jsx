import React, { useId } from "react";

const Checkbox = ({
  label,
  checked = false,
  onChange,
  name,
  disabled = false,
  error = "",
  className = "",
  ...props
}) => {
  // Génère un ID unique pour lier correctement le label et l'input (accessibilité)
  const id = useId();

  return (
    <div className={`flex flex-col ${className}`}>
      <label
        htmlFor={id}
        className={`inline-flex items-center select-none group ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <div className="relative flex items-center justify-center">
          {/* Input natif masqué visuellement mais toujours accessible au clavier et lecteurs d'écran */}
          <input
            id={id}
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            className="peer sr-only"
            {...props}
          />

          {/* Boîte personnalisée */}
          <div
            className={`w-5 h-5 rounded border transition-all duration-200 flex items-center justify-center
              ${
                error
                  ? "border-red-500 peer-focus-visible:ring-red-200"
                  : "border-gray-300 group-hover:border-blue-500 peer-focus-visible:ring-blue-200"
              }
              peer-checked:bg-blue-600 peer-checked:border-blue-600
              peer-focus-visible:ring-4
            `}
          >
            {/* Icône coche (SVG) */}
            <svg
              className={`w-3.5 h-3.5 text-white transition-transform duration-200 pointer-events-none ${
                checked ? "scale-100 opacity-100" : "scale-50 opacity-0"
              }`}
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
        </div>

        {/* Texte du label */}
        {label && (
          <span className="ml-2.5 text-sm font-medium text-gray-700">
            {label}
          </span>
        )}
      </label>

      {/* Message d'erreur éventuel */}
      {error && <span className="mt-1 text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default Checkbox;
