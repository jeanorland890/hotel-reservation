import { useState } from "react";
import {
  Calendar,
  PiggyBank,
  CircleArrowUpRightExit,
  Bed,
  Plus,
  TrendingUp,
} from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import Table from "../components/Table";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Chart from "../components/Chart";
import Select from "../components/Select";
const options = [
  { value: "revenus", label: "Revenus" },
  { value: "reservations", label: "Réservations" },
  { value: "clients", label: "Clients" },
];
export default function DashboardPage() {
  const items = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <Calendar className="w-6 h-6 text-bleu" />
          </span>{" "}
          <Text>Arrivées</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          54
        </Text>
      ),
    },
    {
      id: 2,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-vert/10 flex items-center justify-center p-2 rounded-full">
            <CircleArrowUpRightExit className="w-6 h-6 text-vert" />
          </span>{" "}
          <Text>Départs</Text>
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
          <span className="bg-gris-charbon/10 flex items-center justify-center p-2 rounded-full">
            <Bed className="w-6 h-6 text-gris-charbon" />
          </span>{" "}
          <Text>Chambres occupées</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          50 sur 80
        </Text>
      ),
    },
    {
      id: 4,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-jaune/10 flex items-center justify-center p-2 rounded-full">
            <PiggyBank className="w-6 h-6 text-jaune" />
          </span>{" "}
          <Text>Revenus aujourd'hui</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          20000 XOF
        </Text>
      ),
    },
  ];
  const columns = [
    { key: "id", label: "ID", sortable: true },
    { key: "client", label: "Client", sortable: true },
    { key: "room", label: "Chambre", sortable: true },
    { key: "arrival", label: "Date d'arrivée", sortable: true },
    {
      key: "status",
      label: "Statut",
      render: (r) => (
        <Badge
          variant={
            r.status === "Arrivée"
              ? "success"
              : r.status === "Réservée"
                ? "info"
                : r.status === "En cours"
                  ? "warning"
                  : "error"
          }
        >
          {r.status}
        </Badge>
      ),
    },
  ];
  const rows = [
    {
      id: "ID001",
      client: "Marie Dupont",
      room: 204,
      arrival: "31 juil.2019",
      status: "Arrivée",
    },
    {
      id: "ID002",
      client: "Jean Paul",
      room: 101,
      arrival: "31 juil.2025",
      status: "En cours",
    },
    {
      id: "ID003",
      client: "Amina K.",
      room: 305,
      arrival: "31 juil.2015",
      status: "Arrivée",
    },
    {
      id: "ID004",
      client: "Frejus K.",
      room: 204,
      arrival: "31 juil.2022",
      status: "Réservée",
    },
  ];
  const data = [
    { label: "Lun", value: 12000 },
    { label: "Mar", value: 18000 },
    { label: "Mer", value: 9000 },
    { label: "Jeu", value: 22000 },
    { label: "Ven", value: 3000 },
    { label: "Sam", value: 26000 },
    { label: "Dim", value: 5000 },
  ];
  const [v, setV] = useState("revenus");
  return (
    <>
      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Tableau de bord</Text>
        <Text variant="muted">Vue d'ensemble de votre hôtel</Text>
      </div>
      {/* Grille des cartes de statistiques */}
      <Grid columns={4} className="mb-6">
        {items.map((item) => (
          <Card key={item.id} title={item.titleItem}>
            {item.priceItem}
          </Card>
        ))}
      </Grid>
      {/* Section du tableau , des activités du jour et stats hebdos */}
      <div className="flex gap-5">
        {/* Section gauche (tableau et filtres) */}
        <div className="flex flex-col gap-5 flex-1">
          {/* Entete de section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-blanc p-4 rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                <Calendar className="w-5 h-5" />
              </div>
              <Text variant="h3">Réservations</Text>
            </div>
            <div className="flex items-center gap-4">
              <SearchInput placeholder="Rechercher un nom, une chambre..." />
              <Button
                icon={<Plus className="w-4 h-4" />}
                size="md"
                className="whitespace-nowrap shrink-0"
              >
                Ajouter
              </Button>
            </div>
          </div>
          {/* Tableau */}
          <Table columns={columns} rows={rows} />
        </div>
        {/* Section droite (activites du jour et stats hebdos) */}
        <div className="flex flex-col gap-3">
          {/* Carte activites du jour */}
          <div className="flex flex-col gap-5 min-w-90 rounded-xl bg-blanc p-5">
            <div className="flex gap-3 items-center">
              <TrendingUp className="text-bleu" />
              <Text variant="muted" className="font-semibold">
                Activités du jour
              </Text>
            </div>
            <div className="flex items-center justify-around">
              <div className="flex flex-col items-center gap-3">
                <span className="bg-bleu/10 p-3 rounded-full w-15 h-15 flex items-center justify-center font-bold text-xl text-bleu">
                  5
                </span>
                <Text className="">Réservations</Text>
              </div>
              <div className="flex flex-col items-center gap-3">
                <span className="bg-vert/10 p-3 rounded-full w-15 h-15 flex items-center justify-center font-bold text-xl text-vert">
                  22
                </span>
                <Text className="">Clients</Text>
              </div>
              <div className="flex flex-col items-center gap-3">
                <span className="bg-gris-charbon/10 p-3 rounded-full w-15 h-15 flex items-center justify-center font-bold text-xl text-gris-charbon">
                  20K
                </span>
                <Text className="">Revenus</Text>
              </div>
            </div>
          </div>
          {/* Carte de ChartBar */}
          <div className="min-w-90 rounded-xl bg-blanc p-5 flex flex-col gap-5">
            <div className="flex items-center justify-between">
              <Text variant="muted" className="font-semibold">
                Statistiques hebdomadaires
              </Text>
              <Select
                className="min-w-30"
                options={options}
                value={v}
                onChange={setV}
              />
            </div>
            <Chart data={data} type="bar" />
          </div>
        </div>
      </div>
    </>
  );
}
