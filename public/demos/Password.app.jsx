import { useState } from "react";
import Password from "../components/Password";
export default function App() {
  const [v, setV] = useState("");
  return <div className="p-6 max-w-sm"><Password value={v} onChange={setV} /></div>;
}
