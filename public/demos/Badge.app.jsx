import Badge from "../components/Badge";
export default function App() {
  return (
    <div className="p-6 flex gap-2">
      <Badge>Défaut</Badge><Badge variant="success" dot>Payée</Badge>
      <Badge variant="warning">En attente</Badge><Badge variant="danger">Annulée</Badge><Badge variant="info">Info</Badge>
    </div>
  );
}
