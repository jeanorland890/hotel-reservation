import { useCallback, useEffect, useMemo, useState } from "react";
import {
  Plus,
  Users,
  UserCheck,
  Crown,
  Edit,
  Trash2,
} from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Select from "../components/Select";
import Table from "../components/Table";
import Badge from "../components/Badge";
import AddClient from "../components/client-forms/AddClient";
import EditClient from "../components/client-forms/EditClient";
import DeleteClient from "../components/client-forms/DeleteClient";
import Toast, { useToast } from "../components/Toast";
import { clientsApi } from "../services/hotelService";

const statusFilterOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "en_sejour", label: "En séjour" },
  { value: "vip", label: "VIP" },
];

const statusBadgeMap = {
  en_sejour: { variant: "info", label: "En séjour" },
  vip: { variant: "warning", label: "VIP" },
};

export default function ClientPage() {
  const [clients, setClients] = useState([]);
  const [loading, setLoading] = useState(false);
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [openAdd, setOpenAdd] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [deletingClient, setDeletingClient] = useState(null);

  const { toasts, toast, close } = useToast();

  const fetchClients = useCallback(async () => {
    try {
      const data = await clientsApi.list();
      setClients(Array.isArray(data) ? data : []);
    } catch (err) {
      toast(err.message || "Erreur lors du chargement des clients", "error");
    }
  }, [toast]);

  useEffect(() => {
    let active = true;
    clientsApi
      .list()
      .then((data) => {
        if (active) {
          setClients(Array.isArray(data) ? data : []);
        }
      })
      .catch((err) => {
        if (active) {
          toast(err.message || "Erreur lors du chargement des clients", "error");
        }
      });
    return () => {
      active = false;
    };
  }, [toast]);

  const filteredClients = useMemo(() => {
    return clients.filter((c) => {
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        String(c.nom_complet || "").toLowerCase().includes(q) ||
        String(c.email || "").toLowerCase().includes(q) ||
        String(c.telephone || "").toLowerCase().includes(q) ||
        String(c.nationalite || "").toLowerCase().includes(q);
      const matchStatus = statusFilter === "all" || c.statut === statusFilter;
      return matchSearch && matchStatus;
    });
  }, [clients, searchQuery, statusFilter]);

  const stats = useMemo(() => {
    const total = clients.length;
    const enSejour = clients.filter((c) => c.statut === "en_sejour").length;
    const vip = clients.filter((c) => c.statut === "vip").length;
    return { total, enSejour, vip };
  }, [clients]);

  const statsItems = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <Users className="w-6 h-6 text-bleu" />
          </span>
          <Text>Total clients</Text>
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
            <UserCheck className="w-6 h-6 text-vert" />
          </span>
          <Text>En séjour</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          {stats.enSejour}
        </Text>
      ),
    },
    {
      id: 3,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-jaune/10 flex items-center justify-center p-2 rounded-full">
            <Crown className="w-6 h-6 text-jaune" />
          </span>
          <Text>Clients VIP</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          {stats.vip}
        </Text>
      ),
    },
  ];

  const columns = [
    { key: "id_client", label: "ID", sortable: true },
    { key: "nom_complet", label: "Nom complet", sortable: true },
    { key: "telephone", label: "Téléphone", sortable: true },
    { key: "email", label: "Email", sortable: true },
    { key: "nationalite", label: "Nationalité", sortable: true },
    { key: "adresse", label: "Adresse", sortable: true },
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
            icon={<Edit className="w-4 h-4 text-indigo-600" />}
            onClick={() => setEditingClient(row)}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 className="w-4 h-4 text-red-600" />}
            onClick={() => setDeletingClient(row)}
          />
        </div>
      ),
    },
  ];

  const handleAddClient = async (data) => {
    setLoading(true);
    try {
      await clientsApi.create(data);
      await fetchClients();
      setOpenAdd(false);
      toast("Client ajouté avec succès", "success");
    } catch (err) {
      toast(err.message || "Erreur lors de l'ajout du client", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleEditClient = async (id_client, data) => {
    setLoading(true);
    try {
      await clientsApi.update(id_client, data);
      await fetchClients();
      setEditingClient(null);
      toast("Client modifié avec succès", "success");
    } catch (err) {
      toast(err.message || "Erreur lors de la modification du client", "error");
    } finally {
      setLoading(false);
    }
  };

  const handleDeleteClient = async (client) => {
    if (!client?.id_client) return;
    setLoading(true);
    try {
      await clientsApi.remove(client.id_client);
      await fetchClients();
      setDeletingClient(null);
      toast("Client supprimé avec succès", "success");
    } catch (err) {
      toast(err.message || "Erreur lors de la suppression du client", "error");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Toast toasts={toasts} onClose={close} />

      <div className="mb-6">
        <Text variant="h2">Clients</Text>
        <Text variant="muted">Gestion et suivi des clients de l'hôtel</Text>
      </div>

      <Grid columns={3} className="mb-6">
        {statsItems.map((item) => (
          <Card key={item.id} title={item.titleItem}>
            {item.valueItem}
          </Card>
        ))}
      </Grid>

      <div className="flex flex-col gap-5">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-blanc p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
              <Users className="w-5 h-5" />
            </div>
            <Text variant="h3">Liste des clients</Text>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="w-full sm:w-64">
              <SearchInput
                onSearch={setSearchQuery}
                placeholder="Rechercher nom, email, tél..."
              />
            </div>

            <Select
              options={statusFilterOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full sm:w-44"
            />

            <Button
              icon={<Plus className="w-4 h-4" />}
              size="md"
              className="whitespace-nowrap shrink-0"
              onClick={() => setOpenAdd(true)}
            >
              Ajouter un client
            </Button>
          </div>
        </div>

        <Table
          columns={columns}
          rows={filteredClients}
          empty="Aucun client trouvé"
        />
      </div>

      <AddClient
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleAddClient}
        loading={loading}
      />

      <EditClient
        open={Boolean(editingClient)}
        onClose={() => setEditingClient(null)}
        client={editingClient}
        onSubmit={handleEditClient}
        loading={loading}
      />

      <DeleteClient
        open={Boolean(deletingClient)}
        onClose={() => setDeletingClient(null)}
        client={deletingClient}
        onConfirm={handleDeleteClient}
        loading={loading}
      />
    </>
  );
}