import { useState } from "react";
import Calendar from "./components/Calendar";

export default function App() {
  const [selectedDate, setSelectedDate] = useState("");

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <h1 className="mb-6 text-2xl font-bold">Sélectionner une date</h1>

      <Calendar value={selectedDate} onChange={setSelectedDate} />

      <p className="mt-4 text-gray-700">
        Date sélectionnée : <strong>{selectedDate || "Aucune date"}</strong>
      </p>
    </div>
  );
}
