import { useState } from "react";
import Pagination from "../components/Pagination";
export default function App() {
  const [p, setP] = useState(1);
  return <div className="p-6"><Pagination page={p} totalPages={12} onChange={setP} /></div>;
}
