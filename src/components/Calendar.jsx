
import { useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function Calendar({
  value,
  onChange,
  className = "",
}) {
  const [view, setView] = useState(
    value ? new Date(value) : new Date()
  );

  const year = view.getFullYear();
  const month = view.getMonth();

  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const offset = (firstDay + 6) % 7;

  const selected = value
    ? new Date(`${value}T00:00:00`).toDateString()
    : "";

  const weekDays = [
    "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam", "Dim"
  ];

  const selectDate = (day) => {
    const date = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    onChange?.(date);
  };

  return (
    <div className={`w-full max-w-sm rounded-xl border border-gray-200 bg-white p-4 shadow-sm ${className}`}>

      <div className="mb-4 flex items-center justify-between">
        <button
          type="button"
          onClick={() => setView(new Date(year, month - 1, 1))}
          className="rounded-lg p-2 hover:bg-gray-100"
        >
          <ChevronLeft size={18} />
        </button>

        <h3 className="font-semibold capitalize text-gray-900">
          {view.toLocaleDateString("fr-FR", {
            month: "long",
            year: "numeric",
          })}
        </h3>

        <button
          type="button"
          onClick={() => setView(new Date(year, month + 1, 1))}
          className="rounded-lg p-2 hover:bg-gray-100"
        >
          <ChevronRight size={18} />
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 text-center text-xs text-gray-500">
        {weekDays.map((day) => (
          <span key={day} className="py-2">
            {day}
          </span>
        ))}
      </div>

      <div className="grid grid-cols-7 gap-1">
        {Array.from({ length: offset }, (_, i) => (
          <span key={`empty-${i}`} />
        ))}

        {Array.from({ length: daysInMonth }, (_, i) => {
          const day = i + 1;
          const date = new Date(year, month, day);
          const isSelected = date.toDateString() === selected;

          return (
            <button
              key={day}
              type="button"
              onClick={() => selectDate(day)}
              className={`aspect-square rounded-lg text-sm transition
                ${
                  isSelected
                    ? "bg-blue-600 text-white"
                    : "text-gray-700 hover:bg-blue-50"
                }`}
            >
              {day}
            </button>
          );
        })}
      </div>
    </div>
  );
}
