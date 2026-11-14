import { useState } from "react";
import Logout from "../components/Logout";
export default function App() {
  const [out, setOut] = useState(false);
  return (
    <div className="p-6">
      {out ? <p>Déconnecté ✅</p> : <Logout onLogout={() => setOut(true)} />}
    </div>
  );
}
