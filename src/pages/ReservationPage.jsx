import { useState } from "react";
import {
  Plus,
  CalendarDays,
  CheckCircle2,
  Clock,
  XCircle,
  Eye,
  Edit,
  Trash2,
} from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Select from "../components/Select";
import DatePicker from "../components/DatePicker";
import Table from "../components/Table";
import Badge from "../components/Badge";
import AddReservation from "../components/reservation-forms/AddReservation";
import EditReservation from "../components/reservation-forms/EditReservation";
import DeleteReservation from "../components/reservation-forms/DeleteReservation";

const statusOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "confirmee", label: "Confirmée" },
  { value: "en_attente", label: "En attente" },
  { value: "annulee", label: "Annulée" },
];

const statusBadgeMap = {
  confirmee: { variant: "success", label: "Confirmée" },
  en_attente: { variant: "warning", label: "En attente" },
  annulee: { variant: "danger", label: "Annulée" },
};

export default function ReservationPage() {
  const [statusFilter, setStatusFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [deletingReservation, setDeletingReservation] = useState(null);

  const statsItems = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <CalendarDays className="w-6 h-6 text-bleu" />
          </span>
          <Text>Total réservations</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          0
        </Text>
      ),
    },
    {
      id: 2,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-vert/10 flex items-center justify-center p-2 rounded-full">
            <CheckCircle2 className="w-6 h-6 text-vert" />
          </span>
          <Text>Confirmées</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          0
        </Text>
      ),
    },
    {
      id: 3,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-jaune/10 flex items-center justify-center p-2 rounded-full">
            <Clock className="w-6 h-6 text-jaune" />
          </span>
          <Text>En attente</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          0
        </Text>
      ),
    },
    {
      id: 4,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-rouge/10 flex items-center justify-center p-2 rounded-full">
            <XCircle className="w-6 h-6 text-rouge" />
          </span>
          <Text>Annulées</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          0
        </Text>
      ),
    },
  ];

  const reservations = [];

  const columns = [
    { key: "id_reservation", label: "ID", sortable: true },
    {
      key: "client",
      label: "Client",
      sortable: true,
      render: (row) => row.client?.nom_complet ?? row.id_client,
    },
    {
      key: "chambre",
      label: "Chambre",
      sortable: true,
      render: (row) => row.chambre?.numero_chambre ?? row.id_chambre,
    },
    { key: "date_arrivee", label: "Arrivée", sortable: true },
    { key: "date_depart", label: "Départ", sortable: true },
    { key: "montant", label: "Montant", sortable: true },
    {
      key: "statut",
      label: "Statut",
      render: (row) => {
        const badge = statusBadgeMap[row.statut] || {
          variant: "default",
          label: row.statut,
        };
        return (
          <Badge variant={badge.variant} dot>
            {badge.label}
          </Badge>
        );
      },
    },
    {
      key: "actions",
      label: "Actions",
      render: (row) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            icon={<Eye className="w-4 h-4 text-slate-600" />}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={<Edit className="w-4 h-4 text-indigo-600" />}
            onClick={() => setEditingReservation(row)}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 className="w-4 h-4 text-red-600" />}
            onClick={() => setDeletingReservation(row)}
          />
        </div>
      ),
    },
  ];

  const handleAddReservation = (_data) => {
    setOpenAdd(false);
  };

  const handleEditReservation = (_id_reservation, _data) => {
    setEditingReservation(null);
  };

  const handleDeleteReservation = (_reservation) => {
    setDeletingReservation(null);
  };

  return (
    <>
      {/* Section du titre et sous-titre */}
      <div className="mb-6">
        <Text variant="h2">Réservations</Text>
        <Text variant="muted">
          Gestion et suivi des réservations de l'hôtel
        </Text>
      </div>

      {/* Grille des cartes de statistiques */}
      <Grid columns={4} className="mb-6">
        {statsItems.map((item) => (
          <Card key={item.id} title={item.titleItem}>
            {item.valueItem}
          </Card>
        ))}
      </Grid>

      {/* Section du tableau et filtres */}
      <div className="flex flex-col gap-5">
        {/* Entête de section */}
        <div className="flex flex-col gap-4 bg-blanc p-4 rounded-xl border border-slate-200 shadow-sm">
          {/* Ligne haute : Titre + bouton principal */}
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
                <CalendarDays className="w-5 h-5" />
              </div>
              <Text variant="h3">Liste des réservations</Text>
            </div>

            <Button
              icon={<Plus className="w-4 h-4" />}
              size="md"
              className="whitespace-nowrap shrink-0 self-start sm:self-auto"
              onClick={() => setOpenAdd(true)}
            >
              Nouvelle réservation
            </Button>
          </div>

          {/* Ligne basse : Recherche + Filtres */}
          <div className="flex items-center gap-3 pt-3 border-t border-slate-100">
            <div className="w-full sm:w-64">
              <SearchInput
                onSearch={setSearchQuery}
                placeholder="Rechercher un client ou ID..."
              />
            </div>

            <Select
              options={statusOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full sm:w-48"
            />

            <DatePicker
              value={startDate}
              onChange={setStartDate}
              placeholder="Date d'arrivée"
            />

            <DatePicker
              value={endDate}
              onChange={setEndDate}
              min={startDate}
              placeholder="Date de départ"
            />
          </div>
        </div>

        {/* Tableau des réservations */}
        <Table
          columns={columns}
          rows={reservations}
          empty="Aucune réservation trouvée"
        />
      </div>

      <AddReservation
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleAddReservation}
      />

      <EditReservation
        open={Boolean(editingReservation)}
        onClose={() => setEditingReservation(null)}
        reservation={editingReservation}
        onSubmit={handleEditReservation}
      />

      <DeleteReservation
        open={Boolean(deletingReservation)}
        onClose={() => setDeletingReservation(null)}
        reservation={deletingReservation}
        onConfirm={handleDeleteReservation}
      />
    </>
  );
}