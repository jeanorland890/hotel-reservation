import { useState } from "react";
import EmailInput from "../components/EmailInput";
export default function App() {
  const [v, setV] = useState("");
  return <div className="p-6 max-w-sm"><EmailInput value={v} onChange={setV} /></div>;
}
