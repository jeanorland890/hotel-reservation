import { useCallback, useEffect, useMemo, useState } from "react";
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
import Modal from "../components/Modal";
import AddReservation from "../components/reservation-forms/AddReservation";
import EditReservation from "../components/reservation-forms/EditReservation";
import DeleteReservation from "../components/reservation-forms/DeleteReservation";
import Toast, { useToast } from "../components/Toast";
import {
  reservationsApi,
  clientsApi,
  chambresApi,
} from "../services/hotelService";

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
  const [reservations, setReservations] = useState([]);
  const [clients, setClients] = useState([]);
  const [chambres, setChambres] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const [searchQuery, setSearchQuery] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);
  const [deletingReservation, setDeletingReservation] = useState(null);
  const [viewingReservation, setViewingReservation] = useState(null);

  const { toasts, toast, close } = useToast();

  const fetchAllData = useCallback(async () => {
    try {
      const [resData, clientsData, chambresData] = await Promise.all([
        reservationsApi.list(),
        clientsApi.list(),
        chambresApi.list(),
      ]);
      setReservations(Array.isArray(resData) ? resData : []);
      setClients(Array.isArray(clientsData) ? clientsData : []);
      setChambres(Array.isArray(chambresData) ? chambresData : []);
    } catch (err) {
      toast(
        err.message || "Erreur lors du chargement des réservations",
        "error",
      );
    }
  }, [toast]);

  useEffect(() => {
    let active = true;
    Promise.all([
      reservationsApi.list(),
      clientsApi.list(),
      chambresApi.list(),
    ])
      .then(([resData, clientsData, chambresData]) => {
        if (!active) return;
        setReservations(Array.isArray(resData) ? resData : []);
        setClients(Array.isArray(clientsData) ? clientsData : []);
        setChambres(Array.isArray(chambresData) ? chambresData : []);
      })
      .catch((err) => {
        if (active) {
          toast(
            err.message || "Erreur lors du chargement des réservations",
            "error",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [toast]);

  const clientOptions = useMemo(
    () =>
      clients.map((c) => ({
        value: String(c.id_client),
        label: c.nom_complet || `Client #${c.id_client}`,
      })),
    [clients],
  );

  const availableChambreOptions = useMemo(
    () =>
      chambres
        .filter((ch) => ch.statut === "disponible")
        .map((ch) => ({
          value: String(ch.id_chambre),
          label: `Chambre ${ch.numero_chambre} (${ch.type})`,
        })),
    [chambres],
  );

  const chambreOptions = useMemo(
    () =>
      chambres.map((ch) => ({
        value: String(ch.id_chambre),
        label: `Chambre ${ch.numero_chambre} (${ch.type})`,
      })),
    [chambres],
  );

  const clientsById = useMemo(() => {
    const map = new Map();
    for (const c of clients) {
      map.set(Number(c.id_client), c);
    }
    return map;
  }, [clients]);

  const chambresById = useMemo(() => {
    const map = new Map();
    for (const ch of chambres) {
      map.set(Number(ch.id_chambre), ch);
    }
    return map;
  }, [chambres]);

  const filteredReservations = useMemo(() => {
    return reservations.filter((r) => {
      const q = searchQuery.trim().toLowerCase();
      const clientObj = r.client ?? clientsById.get(Number(r.id_client));
      const chambreObj = r.chambre ?? chambresById.get(Number(r.id_chambre));
      const clientName = String(clientObj?.nom_complet || "").toLowerCase();
      const chambreNum = String(chambreObj?.numero_chambre || "").toLowerCase();
      const idMatch = String(r.id_reservation || "").includes(q);

      const matchSearch =
        !q || clientName.includes(q) || chambreNum.includes(q) || idMatch;
      const matchStatus = statusFilter === "all" || r.statut === statusFilter;
      const matchStart = !startDate || String(r.date_arrivee || "") >= startDate;
      const matchEnd = !endDate || String(r.date_depart || "") <= endDate;

      return matchSearch && matchStatus && matchStart && matchEnd;
    });
  }, [
    reservations,
    searchQuery,
    statusFilter,
    startDate,
    endDate,
    clientsById,
    chambresById,
  ]);

  const stats = useMemo(() => {
    const total = reservations.length;
    const confirmees = reservations.filter(
      (r) => r.statut === "confirmee",
    ).length;
    const enAttente = reservations.filter(
      (r) => r.statut === "en_attente",
    ).length;
    const annulees = reservations.filter((r) => r.statut === "annulee").length;
    return { total, confirmees, enAttente, annulees };
  }, [reservations]);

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
          {stats.total}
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
          {stats.confirmees}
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
          {stats.enAttente}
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
          {stats.annulees}
        </Text>
      ),
    },
  ];

  const columns = [
    { key: "id_reservation", label: "ID", sortable: true },
    {
      key: "client",
      label: "Client",
      sortable: true,
      render: (row) =>
        row.client?.nom_complet ??
        clientsById.get(Number(row.id_client))?.nom_complet ??
        row.id_client,
    },
    {
      key: "chambre",
      label: "Chambre",
      sortable: true,
      render: (row) =>
        row.chambre?.numero_chambre ??
        chambresById.get(Number(row.id_chambre))?.numero_chambre ??
        row.id_chambre,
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
            onClick={() => setViewingReservation(row)}
          />
          {row.statut !== "confirmee" && (
            <>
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
            </>
          )}
        </div>
      ),
    },
  ];

  const handleAddReservation = async (data) => {
    setLoading(true);
    try {
      await reservationsApi.create({
        ...data,
        id_client: Number(data.id_client),
        id_chambre: Number(data.id_chambre),
        montant: Number(data.montant),
      });
      await fetchAllData();
      setOpenAdd(false);
      toast("Réservation créée avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la création de la réservation",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleEditReservation = async (id_reservation, data) => {
    setLoading(true);
    try {
      await reservationsApi.update(id_reservation, {
        ...data,
        id_client: Number(data.id_client),
        id_chambre: Number(data.id_chambre),
        montant: Number(data.montant),
      });
      await fetchAllData();
      setEditingReservation(null);
      toast("Réservation modifiée avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la modification de la réservation",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteReservation = async (reservation) => {
    if (!reservation?.id_reservation) return;
    setLoading(true);
    try {
      await reservationsApi.remove(reservation.id_reservation);
      await fetchAllData();
      setDeletingReservation(null);
      toast("Réservation supprimée avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la suppression de la réservation",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toast toasts={toasts} onClose={close} />

      <div className="mb-6">
        <Text variant="h2">Réservations</Text>
        <Text variant="muted">
          Gestion et suivi des réservations de l'hôtel
        </Text>
      </div>

      <Grid columns={4} className="mb-6">
        {statsItems.map((item) => (
          <Card key={item.id} title={item.titleItem}>
            {item.valueItem}
          </Card>
        ))}
      </Grid>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-4 bg-blanc p-4 rounded-xl border border-slate-200 shadow-sm">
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

        <Table
          columns={columns}
          rows={filteredReservations}
          empty="Aucune réservation trouvée"
        />
      </div>

      <AddReservation
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleAddReservation}
        loading={loading}
        clientOptions={clientOptions}
        chambreOptions={availableChambreOptions}
        chambres={chambres}
        clients={clients}
      />

      <EditReservation
        open={Boolean(editingReservation)}
        onClose={() => setEditingReservation(null)}
        reservation={editingReservation}
        onSubmit={handleEditReservation}
        loading={loading}
        clientOptions={clientOptions}
        chambreOptions={chambreOptions}
        chambres={chambres}
        clients={clients}
      />

      <DeleteReservation
        open={Boolean(deletingReservation)}
        onClose={() => setDeletingReservation(null)}
        reservation={deletingReservation}
        onConfirm={handleDeleteReservation}
        loading={loading}
      />

      <Modal
        open={Boolean(viewingReservation)}
        onClose={() => setViewingReservation(null)}
        title={`Détails de la réservation #${viewingReservation?.id_reservation ?? ""}`}
        footer={
          <Button variant="outline" onClick={() => setViewingReservation(null)}>
            Fermer
          </Button>
        }
      >
        {viewingReservation && (
          <div className="space-y-2.5 text-sm text-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-500">Client :</span>
              <span className="font-medium">
                {viewingReservation.client?.nom_complet ??
                  clientsById.get(Number(viewingReservation.id_client))
                    ?.nom_complet ??
                  `#${viewingReservation.id_client}`}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Chambre :</span>
              <span className="font-medium">
                Chambre{" "}
                {viewingReservation.chambre?.numero_chambre ??
                  chambresById.get(Number(viewingReservation.id_chambre))
                    ?.numero_chambre ??
                  viewingReservation.id_chambre}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Arrivée :</span>
              <span className="font-medium">{viewingReservation.date_arrivee}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Départ :</span>
              <span className="font-medium">{viewingReservation.date_depart}</span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Montant :</span>
              <span className="font-semibold">{viewingReservation.montant} XOF</span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Statut :</span>
              <Badge
                variant={
                  (statusBadgeMap[viewingReservation.statut] || {}).variant ||
                  "default"
                }
                dot
              >
                {(statusBadgeMap[viewingReservation.statut] || {}).label ||
                  viewingReservation.statut}
              </Badge>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}