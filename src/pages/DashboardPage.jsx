import { useEffect, useMemo, useState } from "react";
import {
  Calendar,
  PiggyBank,
  CircleArrowUpRightExit,
  Bed,
  TrendingUp,
} from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import Table from "../components/Table";
import SearchInput from "../components/SearchInput";
import Badge from "../components/Badge";
import Chart from "../components/Chart";
import Select from "../components/Select";
import Toast, { useToast } from "../components/Toast";
import {
  chambresApi,
  clientsApi,
  paiementsApi,
  reservationsApi,
} from "../services/hotelService";

const options = [
  { value: "revenus", label: "Revenus" },
  { value: "reservations", label: "Réservations" },
  { value: "clients", label: "Clients" },
];

const SHORT_DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];

const statusBadgeMap = {
  confirmee: { variant: "success", label: "Confirmée" },
  en_attente: { variant: "warning", label: "En attente" },
  annulee: { variant: "danger", label: "Annulée" },
};

function toDateStr(date) {
  const d = new Date(date);
  if (Number.isNaN(d.getTime())) return "";
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${y}-${m}-${day}`;
}

export default function DashboardPage() {
  const [reservations, setReservations] = useState([]);
  const [chambres, setChambres] = useState([]);
  const [clients, setClients] = useState([]);
  const [paiements, setPaiements] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [v, setV] = useState("revenus");

  const { toasts, toast, close } = useToast();

  useEffect(() => {
    let active = true;
    Promise.all([
      reservationsApi.list(),
      chambresApi.list(),
      clientsApi.list(),
      paiementsApi.list(),
    ])
      .then(([resData, chambresData, clientsData, paiementsData]) => {
        if (!active) return;
        setReservations(Array.isArray(resData) ? resData : []);
        setChambres(Array.isArray(chambresData) ? chambresData : []);
        setClients(Array.isArray(clientsData) ? clientsData : []);
        setPaiements(Array.isArray(paiementsData) ? paiementsData : []);
      })
      .catch((err) => {
        if (active) {
          toast(
            err.message || "Erreur lors du chargement du tableau de bord",
            "error",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [toast]);

  const todayStr = toDateStr(new Date());

  const stats = useMemo(() => {
    const arrivees = reservations.filter(
      (r) =>
        r.statut !== "annulee" &&
        String(r.date_arrivee).slice(0, 10) === todayStr,
    ).length;

    const departs = reservations.filter(
      (r) =>
        r.statut !== "annulee" &&
        String(r.date_depart).slice(0, 10) === todayStr,
    ).length;

    const chambresOccupees = chambres.filter(
      (c) => c.statut === "occupee",
    ).length;

    const revenusAujourdhui = paiements
      .filter(
        (p) => p.statut === "paye" && toDateStr(p.created_at) === todayStr,
      )
      .reduce((sum, p) => sum + Number(p.montant || 0), 0);

    const reservationsJour = reservations.filter(
      (r) => toDateStr(r.created_at) === todayStr,
    ).length;

    const clientsJour = clients.filter(
      (c) => toDateStr(c.created_at) === todayStr,
    ).length;

    return {
      arrivees,
      departs,
      chambresOccupees,
      revenusAujourdhui,
      reservationsJour,
      clientsJour,
    };
  }, [reservations, chambres, paiements, clients, todayStr]);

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
          {stats.arrivees}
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
          {stats.departs}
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
          {stats.chambresOccupees}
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
          <Text>Revenus aujourd&apos;hui</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          {stats.revenusAujourdhui.toLocaleString("fr-FR")} XOF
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
      render: (r) => {
        const badge = statusBadgeMap[r.rawStatut] || {
          variant: "default",
          label: r.status,
        };
        return (
          <Badge variant={badge.variant} dot>
            {badge.label}
          </Badge>
        );
      },
    },
  ];

  const rows = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return reservations
      .map((r) => {
        const badge = statusBadgeMap[r.statut] || { label: r.statut };
        return {
          id: r.id_reservation,
          client: r.client?.nom_complet || `Client #${r.id_client}`,
          room: r.chambre?.numero_chambre
            ? `Chambre ${r.chambre.numero_chambre}`
            : `#${r.id_chambre}`,
          arrival: r.date_arrivee,
          status: badge.label,
          rawStatut: r.statut,
        };
      })
      .filter((row) => {
        if (!q) return true;
        return (
          row.client.toLowerCase().includes(q) ||
          row.room.toLowerCase().includes(q) ||
          row.status.toLowerCase().includes(q) ||
          String(row.id).includes(q)
        );
      })
      .slice(0, 8);
  }, [reservations, searchQuery]);

  const weeklyData = useMemo(() => {
    const result = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const d = new Date(today);
      d.setDate(today.getDate() - i);
      const dayStr = toDateStr(d);
      const label = SHORT_DAYS[d.getDay()];

      let value;
      if (v === "revenus") {
        value = paiements
          .filter(
            (p) => p.statut === "paye" && toDateStr(p.created_at) === dayStr,
          )
          .reduce((sum, p) => sum + Number(p.montant || 0), 0);
      } else if (v === "reservations") {
        value = reservations.filter(
          (r) => toDateStr(r.created_at) === dayStr,
        ).length;
      } else {
        value = clients.filter(
          (c) => toDateStr(c.created_at) === dayStr,
        ).length;
      }

      result.push({ label, value });
    }
    return result;
  }, [v, paiements, reservations, clients]);

  return (
    <>
      <Toast toasts={toasts} onClose={close} />

      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Tableau de bord</Text>
        <Text variant="muted">Vue d&apos;ensemble de votre hôtel</Text>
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
      <div className="flex flex-col xl:flex-row gap-5">
        {/* Section gauche (tableau et filtres) */}
        <div className="flex flex-col gap-5 flex-1">
          {/* Entete de section */}
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-blanc p-4 rounded-xl shadow-sm">
            <div className="flex items-center gap-4">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                <Calendar className="w-5 h-5" />
              </div>
              <Text variant="h3">Réservations récentes</Text>
            </div>

            <SearchInput
              onSearch={setSearchQuery}
              placeholder="Rechercher un nom, une chambre ou un statut"
            />
          </div>
          {/* Tableau */}
          <Table
            columns={columns}
            rows={rows}
            empty="Aucune réservation trouvée"
          />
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
                  {stats.reservationsJour}
                </span>
                <Text className="">Réservations</Text>
              </div>
              <div className="flex flex-col items-center gap-3">
                <span className="bg-vert/10 p-3 rounded-full w-15 h-15 flex items-center justify-center font-bold text-xl text-vert">
                  {stats.clientsJour}
                </span>
                <Text className="">Clients</Text>
              </div>
              <div className="flex flex-col items-center gap-3">
                <span className="bg-gris-charbon/10 p-3 rounded-full min-w-15 h-15 px-3 flex items-center justify-center font-bold text-base text-gris-charbon">
                  {stats.revenusAujourdhui.toLocaleString("fr-FR")}
                </span>
                <Text className="">Revenus (XOF)</Text>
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
            <Chart data={weeklyData} type="bar" />
          </div>
        </div>
      </div>
    </>
  );
}
