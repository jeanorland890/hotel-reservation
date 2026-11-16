import React, { useId } from 'react';

const Switch = ({
  label,
  checked = false,
  onChange,
  name,
  disabled = false,
  error = '',
  className = '',
  ...props
}) => {
  const id = useId();

  return (
    <div className={`flex flex-col ${className}`}>
      <label
        htmlFor={id}
        className={`inline-flex items-center justify-between select-none ${
          disabled ? 'cursor-not-allowed opacity-50' : 'cursor-pointer'
        }`}
      >
        {/* Texte du label */}
        {label && (
          <span className="text-sm font-medium text-gray-700 mr-4">
            {label}
          </span>
        )}

        <div className="relative inline-flex items-center">
          {/* Input natif masqué mais accessible pour l'accessibilité et les formulaires */}
          <input
            id={id}
            type="checkbox"
            name={name}
            checked={checked}
            onChange={onChange}
            disabled={disabled}
            className="sr-only peer"
            {...props}
          />

          {/* Piste et rond du Switch (Tailwind) */}
          <div
            className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-100 
              rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white 
              after:content-[''] after:absolute after:top-0.5 after:left-0.5 after:bg-white 
              after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all 
              peer-checked:bg-blue-600 transition-colors duration-200"
          ></div>
        </div>
      </label>

      {/* Message d'erreur éventuel */}
      {error && <span className="mt-1 text-xs text-red-500">{error}</span>}
    </div>
  );
};

export default Switch;