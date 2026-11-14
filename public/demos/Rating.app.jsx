import { useState } from "react";
import Rating from "../components/Rating";
export default function App() {
  const [v, setV] = useState(3);
  return (
    <div className="p-6 space-y-3">
      <Rating value={v} onChange={setV} />
      <Rating value={4} readOnly size="text-lg" />
    </div>
  );
}
