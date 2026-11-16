import { useState } from "react";
import Sidebar from "../components/Sidebar";
const items = [
  { id: "dash", label: "Tableau de bord", icon: "📊" },
  { id: "rooms", label: "Chambres", icon: "🛏️" },
  { id: "clients", label: "Clients", icon: "👥" },
  { id: "planning", label: "Planning", icon: "📅" },
];
export default function App() {
  const [a, setA] = useState("dash");
  return (
    <div className="h-screen">
      <Sidebar title="Hôtel" items={items} active={a} onSelect={setA} />
    </div>
  );
}
