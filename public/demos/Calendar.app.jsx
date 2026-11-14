import { useState } from "react";
import Calendar from "../components/Calendar";
export default function App() {
  const [d, setD] = useState(null);
  return (
    <div className="p-6">
      <Calendar value={d} onChange={setD} marked={["2026-11-15", "2026-11-20"]} min="2026-11-10" />
      <p className="mt-3 text-sm">Date choisie : {d || "aucune"}</p>
    </div>
  );
}
