import { useState } from "react";
import { Plus, Users, Star, UserPlus } from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import Table from "../components/Table";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Select from "../components/Select";
const options = [
  { value: "all", label: "Tous les clients" },
  { value: "en_sejour", label: "En séjour" },
  { value: "vip", label: "VIP" },
];
export default function ClientPage() {
  const items = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <Users className="w-6 h-6 text-bleu" />
          </span>{" "}
          <Text>Total clients</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          189
        </Text>
      ),
    },
    {
      id: 2,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-vert/10 flex items-center justify-center p-2 rounded-full">
            <Star className="w-6 h-6 text-vert" />
          </span>{" "}
          <Text>Clients fidèles (VIP)</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          12
        </Text>
      ),
    },
    {
      id: 3,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-jaune/10 flex items-center justify-center p-2 rounded-full">
            <UserPlus className="w-6 h-6 text-jaune" />
          </span>{" "}
          <Text>Nouveaux ce mois</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          54
        </Text>
      ),
    },
  ];
  const columns = [
    { key: "id", label: "ID", sortable: true },
    { key: "client", label: "Client", sortable: true },
    {
      key: "email_tel",
      label: "Email & Téléphone",
      sortable: true,
      render: (r) => (
        <div className="flex flex-col">
          <span className="text-sm font-medium text-gray-900">{r.email}</span>
          <span className="text-xs text-gray-500">{r.telephone}</span>
        </div>
      ),
    },
    { key: "sejours", label: "Séjours", sortable: true },
    { key: "last_sejours", label: "Dernier Séjour", sortable: true },
    {
      key: "status",
      label: "Statut",
      render: (r) => (
        <Badge variant={r.status === "En séjour" ? "warning" : "info"}>
          {r.status}
        </Badge>
      ),
    },
  ];
  const rows = [
    {
      id: "ID001",
      client: "Marie Dupont",
      email: "marie.dupont@gmail.com",
      telephone: "+229 01 45 45 45 45",
      sejours: 3,
      last_sejours: "31 juil. 2019",
      status: "VIP",
    },
    {
      id: "ID002",
      client: "Jean Paul",
      email: "jean.paul@gmail.com",
      telephone: "+229 01 45 45 45 45",
      sejours: 1,
      last_sejours: "31 juil. 2025",
      status: "En séjour",
    },
    {
      id: "ID003",
      client: "Amina K.",
      email: "amina.k@gmail.com",
      telephone: "+229 01 45 45 45 45",
      sejours: 5,
      last_sejours: "31 juil. 2015",
      status: "VIP",
    },
    {
      id: "ID004",
      client: "Frejus K.",
      email: "frejus.k@gmail.com",
      telephone: "+229 01 45 45 45 45",
      sejours: 2,
      last_sejours: "31 juil. 2022",
      status: "En séjour",
    },
  ];
  const [v, setV] = useState("all");
  return (
    <>
      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Clients</Text>
        <Text variant="muted">Gestion de la base de données clients</Text>
      </div>
      {/* Grille des cartes de statistiques */}
      <Grid columns={3} className="mb-6">
        {items.map((item) => (
          <Card key={item.id} title={item.titleItem}>
            {item.priceItem}
          </Card>
        ))}
      </Grid>
      {/* Section du tableau et filtres */}
      <div className="flex flex-col gap-5">
        {/* Entete de section */}
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-blanc p-4 rounded-xl shadow-sm">
          {/* Partie Gauche : Titre + Icône */}
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
              <Users className="w-5 h-5" />
            </div>
            <Text variant="h3">Clients</Text>
          </div>

          {/* Partie Droite : Recherche + Filtre + Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* La barre de recherche prend l'espace disponible sur mobile/tablette et une largeur fixe sur grand écran */}
            <div className="w-full sm:w-72">
              <SearchInput placeholder="Rechercher un nom, un email ou un téléphone..." />
            </div>

            <div className="flex items-center gap-3">
              <Select
                options={options}
                value={v}
                onChange={setV}
                className="w-full sm:w-44"
              />

              <Button
                icon={<Plus className="w-4 h-4" />}
                size="md"
                className="whitespace-nowrap shrink-0"
              >
                Ajouter un client
              </Button>
            </div>
          </div>
        </div>
        {/* Tableau */}
        <Table columns={columns} rows={rows} />
      </div>
    </>
  );
}
