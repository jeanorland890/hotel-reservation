import Card from "../components/Card";
import Button from "../components/Button";
export default function App() {
  return (
    <div className="p-6 max-w-sm">
      <Card title="Réservation #102" subtitle="Hôtel Atlas" actions={<span>⋯</span>} footer={<Button size="sm">Voir détails</Button>}>
        <p className="text-sm text-slate-600">2 nuits · Chambre 204 · 2 personnes</p>
      </Card>
    </div>
  );
}
