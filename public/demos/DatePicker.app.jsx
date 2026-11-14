import { useState } from "react";
import DatePicker from "../components/DatePicker";
export default function App() {
  const [arrivee, setArrivee] = useState(null);
  const [depart, setDepart] = useState(null);
  return (
    <div className="p-6 flex gap-4">
      <DatePicker label="Arrivée" value={arrivee} onChange={setArrivee} />
      <DatePicker label="Départ" value={depart} onChange={setDepart} min={arrivee || undefined} />
    </div>
  );
}
