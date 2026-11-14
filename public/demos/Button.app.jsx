import { useState } from "react";
import Button from "../components/Button";
export default function App() {
  const [loading, setLoading] = useState(false);
  const run = () => { setLoading(true); setTimeout(() => setLoading(false), 1500); };
  return (
    <div className="p-6 flex flex-wrap gap-3">
      <Button onClick={run} loading={loading}>Enregistrer</Button>
      <Button variant="secondary">Secondaire</Button>
      <Button variant="outline" icon="➕">Ajouter</Button>
      <Button variant="danger" size="sm">Supprimer</Button>
      <Button variant="ghost" size="lg">Ghost</Button>
      <Button disabled>Désactivé</Button>
    </div>
  );
}
