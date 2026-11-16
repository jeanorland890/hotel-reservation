import Table from "../components/Table";
import Badge from "../components/Badge";
const columns = [
  { key: "client", label: "Client", sortable: true },
  { key: "room", label: "Chambre", sortable: true },
  { key: "nights", label: "Nuits", sortable: true },
  {
    key: "status",
    label: "Statut",
    render: (r) => (
      <Badge variant={r.status === "Payée" ? "success" : "warning"}>
        {r.status}
      </Badge>
    ),
  },
];
const rows = [
  { id: 1, client: "Marie Dupont", room: 204, nights: 3, status: "Payée" },
  { id: 2, client: "Jean Paul", room: 101, nights: 1, status: "En attente" },
  { id: 3, client: "Amina K.", room: 305, nights: 5, status: "Payée" },
];
export default function App() {
  return (
    <div className="p-6">
      <Table columns={columns} rows={rows} />
    </div>
  );
}
