import { useState } from "react";
import Select from "../components/Select";
const options = [{ value: "simple", label: "Chambre simple" }, { value: "double", label: "Chambre double" }, { value: "suite", label: "Suite" }];
export default function App() {
  const [v, setV] = useState();
  return <div className="p-6"><Select label="Type de chambre" options={options} value={v} onChange={setV} /></div>;
}
