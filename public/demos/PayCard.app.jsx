import { useState } from "react";
import PayCard from "../components/PayCard";
const cards = [
  { brand: "visa", number: "4111111111111111", holder: "Marie Dupont", expiry: "08/28" },
  { brand: "mastercard", number: "5500000000000004", holder: "Marie Dupont", expiry: "01/27" },
];
export default function App() {
  const [sel, setSel] = useState(cards[0]);
  return <div className="p-6 flex flex-wrap gap-4">{cards.map((c) => <PayCard key={c.number} card={c} selected={sel === c} onSelect={setSel} />)}</div>;
}
