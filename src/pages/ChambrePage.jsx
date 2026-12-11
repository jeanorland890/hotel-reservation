import { useCallback, useEffect, useMemo, useState } from "react";
import { Plus, BedDouble, Package, Toolbox } from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Select from "../components/Select";
import RoomCard from "../components/RoomCard";
import AddChambre from "../components/chambre-forms/AddChambre";
import EditChambre from "../components/chambre-forms/EditChambre";
import DeleteChambre from "../components/chambre-forms/DeleteChambre";
import AddReservation from "../components/reservation-forms/AddReservation";
import Toast, { useToast } from "../components/Toast";
import {
  chambresApi,
  clientsApi,
  reservationsApi,
} from "../services/hotelService";

const roomTypeOptions = [
  { value: "all", label: "Toutes les types" },
  { value: "simple", label: "Simple" },
  { value: "double", label: "Double" },
  { value: "familiale", label: "Familiale" },
  { value: "suite", label: "Suite" },
];

const roomStatusOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "disponible", label: "Disponible" },
  { value: "occupee", label: "Occupée" },
  { value: "en_nettoyage", label: "En nettoyage" },
];

export default function ChambrePage() {
  const [rooms, setRooms] = useState([]);
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [vT, setVT] = useState("all");
  const [vS, setVS] = useState("all");
  const [openAdd, setOpenAdd] = useState(false);
  const [editingChambre, setEditingChambre] = useState(null);
  const [deletingChambre, setDeletingChambre] = useState(null);
  const [bookingChambre, setBookingChambre] = useState(null);

  const { toasts, toast, close } = useToast();

  const fetchRooms = useCallback(async () => {
    try {
      const data = await chambresApi.list();
      setRooms(Array.isArray(data) ? data : []);
    } catch (err) {
      toast(err.message || "Erreur lors du chargement des chambres", "error");
    }
  }, [toast]);

  useEffect(() => {
    let active = true;
    Promise.all([chambresApi.list(), clientsApi.list()])
      .then(([roomsData, clientsData]) => {
        if (!active) return;
        setRooms(Array.isArray(roomsData) ? roomsData : []);
        setClients(Array.isArray(clientsData) ? clientsData : []);
      })
      .catch((err) => {
        if (active) {
          toast(
            err.message || "Erreur lors du chargement des données",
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

  const filteredRooms = useMemo(() => {
    return rooms.filter((r) => {
      const matchSearch =
        !searchQuery.trim() ||
        String(r.numero_chambre || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase());
      const matchType = vT === "all" || r.type === vT;
      const matchStatus = vS === "all" || r.statut === vS;
      return matchSearch && matchType && matchStatus;
    });
  }, [rooms, searchQuery, vT, vS]);

  const stats = useMemo(() => {
    const total = rooms.length;
    const disponibles = rooms.filter((r) => r.statut === "disponible").length;
    const occupees = rooms.filter((r) => r.statut === "occupee").length;
    const nettoyage = rooms.filter((r) => r.statut === "en_nettoyage").length;
    return { total, disponibles, occupees, nettoyage };
  }, [rooms]);

  const items = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <BedDouble className="w-6 h-6 text-bleu" />
          </span>
          <Text>Total chambres</Text>
        </div>
      ),
      priceItem: (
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
            <Package className="w-6 h-6 text-vert" />
          </span>
          <Text>Disponibles</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          {stats.disponibles}
        </Text>
      ),
    },
    {
      id: 3,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-jaune/10 flex items-center justify-center p-2 rounded-full">
            <BedDouble className="w-6 h-6 text-jaune" />
          </span>
          <Text>Occupées</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          {stats.occupees}
        </Text>
      ),
    },
    {
      id: 4,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-rouge/10 flex items-center justify-center p-2 rounded-full">
            <Toolbox className="w-6 h-6 text-rouge" />
          </span>
          <Text>En nettoyage / Maintenance</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          {stats.nettoyage}
        </Text>
      ),
    },
  ];

  const handleAddChambre = async (data) => {
    setLoading(true);
    try {
      await chambresApi.create({
        ...data,
        capacite: Number(data.capacite),
        montant_nuit: Number(data.montant_nuit),
      });
      await fetchRooms();
      setOpenAdd(false);
      toast("Chambre ajoutée avec succès", "success");
    } catch (err) {
      toast(err.message || "Erreur lors de l'ajout de la chambre", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleEditChambre = async (id_chambre, data) => {
    setLoading(true);
    try {
      await chambresApi.update(id_chambre, {
        ...data,
        capacite: Number(data.capacite),
        montant_nuit: Number(data.montant_nuit),
      });
      await fetchRooms();
      setEditingChambre(null);
      toast("Chambre modifiée avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la modification de la chambre",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteChambre = async (chambre) => {
    if (!chambre?.id_chambre) return;
    setLoading(true);
    try {
      await chambresApi.remove(chambre.id_chambre);
      await fetchRooms();
      setDeletingChambre(null);
      toast("Chambre supprimée avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la suppression de la chambre",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleBookReservation = async (data) => {
    setLoading(true);
    try {
      await reservationsApi.create({
        ...data,
        id_client: Number(data.id_client),
        id_chambre: Number(data.id_chambre ?? bookingChambre?.id_chambre),
        montant: Number(data.montant),
      });
      await fetchRooms();
      setBookingChambre(null);
      toast("Réservation enregistrée avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la création de la réservation",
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
        <Text variant="h2">Chambres</Text>
        <Text variant="muted">Gestion et état des chambres de l'hôtel</Text>
      </div>

      <Grid columns={4} className="mb-6">
        {items.map((item) => (
          <Card key={item.id} title={item.titleItem}>
            {item.priceItem}
          </Card>
        ))}
      </Grid>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-blanc p-4 rounded-xl shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
              <BedDouble className="w-5 h-5" />
            </div>
            <Text variant="h3">Chambres</Text>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="w-full sm:w-72">
              <SearchInput
                onSearch={setSearchQuery}
                placeholder="Rechercher une chambre par son numéro..."
              />
            </div>

            <div className="flex items-center gap-3">
              <Select
                options={roomTypeOptions}
                value={vT}
                onChange={setVT}
                className="w-full sm:w-44"
              />

              <Select
                options={roomStatusOptions}
                value={vS}
                onChange={setVS}
                className="w-full sm:w-44"
              />

              <Button
                icon={<Plus className="w-4 h-4" />}
                size="md"
                className="whitespace-nowrap shrink-0"
                onClick={() => setOpenAdd(true)}
              >
                Ajouter une chambre
              </Button>
            </div>
          </div>
        </div>

        <Grid columns={3}>
          {filteredRooms.map((r) => (
            <RoomCard
              key={r.id_chambre ?? r.numero_chambre}
              room={r}
              onBook={(room) => setBookingChambre(room)}
              onEdit={() => setEditingChambre(r)}
              onDelete={() => setDeletingChambre(r)}
            />
          ))}
        </Grid>
      </div>

      <AddChambre
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleAddChambre}
        loading={loading}
      />

      <EditChambre
        open={Boolean(editingChambre)}
        onClose={() => setEditingChambre(null)}
        chambre={editingChambre}
        onSubmit={handleEditChambre}
        loading={loading}
      />

      <DeleteChambre
        open={Boolean(deletingChambre)}
        onClose={() => setDeletingChambre(null)}
        chambre={deletingChambre}
        onConfirm={handleDeleteChambre}
        loading={loading}
      />

      <AddReservation
        open={Boolean(bookingChambre)}
        onClose={() => setBookingChambre(null)}
        chambre={bookingChambre}
        clientOptions={clientOptions}
        clients={clients}
        onSubmit={handleBookReservation}
        loading={loading}
      />
    </>
  );
}