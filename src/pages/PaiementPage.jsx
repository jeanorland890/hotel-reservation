import { useCallback, useEffect, useMemo, useState } from "react";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  Check,
  Trash2,
  Eye,
} from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Select from "../components/Select";
import Table from "../components/Table";
import Badge from "../components/Badge";
import Modal from "../components/Modal";
import Confirmation from "../components/paiement-forms/Confirmation";
import DeletePaiement from "../components/paiement-forms/DeletePaiement";
import Toast, { useToast } from "../components/Toast";
import { paiementsApi } from "../services/hotelService";

const modeFilterOptions = [
  { value: "all", label: "Tous les modes" },
  { value: "mobile_money", label: "Mobile Money" },
  { value: "carte_bancaire", label: "Carte bancaire" },
  { value: "espece", label: "Espèce" },
];

const statusFilterOptions = [
  { value: "all", label: "Tous les statuts" },
  { value: "paye", label: "Payé" },
  { value: "en_attente", label: "En attente" },
  { value: "echoue", label: "Échoué" },
];

const modeLabelMap = {
  mobile_money: "Mobile Money",
  carte_bancaire: "Carte bancaire",
  espece: "Espèce",
};

const statusBadgeMap = {
  paye: { variant: "success", label: "Payé" },
  en_attente: { variant: "warning", label: "En attente" },
  echoue: { variant: "danger", label: "Échoué" },
};

export default function PaiementPage() {
  const [paiements, setPaiements] = useState([]);
  const [loading, setLoading] = useState(false);
  const [modeFilter, setModeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [viewingPaiement, setViewingPaiement] = useState(null);
  const [confirmingPaiement, setConfirmingPaiement] = useState(null);
  const [deletingPaiement, setDeletingPaiement] = useState(null);

  const { toasts, toast, close } = useToast();

  const fetchPaiements = useCallback(async () => {
    try {
      const data = await paiementsApi.list();
      setPaiements(Array.isArray(data) ? data : []);
    } catch (err) {
      toast(err.message || "Erreur lors du chargement des paiements", "error");
    }
  }, [toast]);

  useEffect(() => {
    let active = true;
    paiementsApi
      .list()
      .then((data) => {
        if (active) {
          setPaiements(Array.isArray(data) ? data : []);
        }
      })
      .catch((err) => {
        if (active) {
          toast(
            err.message || "Erreur lors du chargement des paiements",
            "error",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [toast]);

  const filteredPaiements = useMemo(() => {
    return paiements.filter((p) => {
      const q = searchQuery.trim().toLowerCase();
      const clientName = String(
        p.reservation?.client?.nom_complet || "",
      ).toLowerCase();
      const chambreNum = String(
        p.reservation?.chambre?.numero_chambre || "",
      ).toLowerCase();
      const matchSearch =
        !q ||
        String(p.reference || "").toLowerCase().includes(q) ||
        String(p.id_paiement || "").includes(q) ||
        String(p.id_reservation || "").includes(q) ||
        clientName.includes(q) ||
        chambreNum.includes(q);
      const matchMode = modeFilter === "all" || p.mode === modeFilter;
      const matchStatus = statusFilter === "all" || p.statut === statusFilter;
      return matchSearch && matchMode && matchStatus;
    });
  }, [paiements, searchQuery, modeFilter, statusFilter]);

  const stats = useMemo(() => {
    const total = paiements.length;
    const payes = paiements.filter((p) => p.statut === "paye").length;
    const enAttente = paiements.filter((p) => p.statut === "en_attente").length;
    const echoues = paiements.filter((p) => p.statut === "echoue").length;
    return { total, payes, enAttente, echoues };
  }, [paiements]);

  const statsItems = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <CreditCard className="w-6 h-6 text-bleu" />
          </span>
          <Text>Total paiements</Text>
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
          <Text>Payés</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          {stats.payes}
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
          <Text>Échoués</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          {stats.echoues}
        </Text>
      ),
    },
  ];

  const columns = [
    { key: "id_paiement", label: "ID", sortable: true },
    {
      key: "reservation",
      label: "Réservation",
      sortable: true,
      render: (row) => {
        const client = row.reservation?.client?.nom_complet;
        const chambre = row.reservation?.chambre?.numero_chambre;
        if (client || chambre) {
          return `#${row.id_reservation} • ${client || "Client"}${chambre ? ` (Ch. ${chambre})` : ""}`;
        }
        return `#${row.id_reservation}`;
      },
    },
    {
      key: "montant",
      label: "Montant",
      sortable: true,
      render: (row) => `${Number(row.montant || 0).toLocaleString("fr-FR")} XOF`,
    },
    {
      key: "mode",
      label: "Mode",
      sortable: true,
      render: (row) => modeLabelMap[row.mode] || row.mode,
    },
    { key: "reference", label: "Référence", sortable: true },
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
            onClick={() => setViewingPaiement(row)}
          />
          {row.statut !== "paye" && (
            <>
              <Button
                variant="ghost"
                size="sm"
                icon={<Check className="w-4 h-4 text-emerald-600" />}
                onClick={() => setConfirmingPaiement(row)}
              />
              <Button
                variant="ghost"
                size="sm"
                icon={<Trash2 className="w-4 h-4 text-red-600" />}
                onClick={() => setDeletingPaiement(row)}
              />
            </>
          )}
        </div>
      ),
    },
  ];

  const handleConfirmPaiement = async (id_paiement, data) => {
    if (!id_paiement) return;
    setLoading(true);
    try {
      await paiementsApi.update(id_paiement, {
        ...data,
        montant: Number(data.montant),
      });
      await fetchPaiements();
      setConfirmingPaiement(null);
      toast("Paiement mis à jour avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la mise à jour du paiement",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDeletePaiement = async (paiement) => {
    if (!paiement?.id_paiement) return;
    setLoading(true);
    try {
      await paiementsApi.remove(paiement.id_paiement);
      await fetchPaiements();
      setDeletingPaiement(null);
      toast("Paiement supprimé avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la suppression du paiement",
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
        <Text variant="h2">Paiements</Text>
        <Text variant="muted">
          Gestion et suivi des paiements de l&apos;hôtel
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
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-4 bg-blanc p-4 rounded-xl border border-slate-200 shadow-sm">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-gray-100 rounded-lg text-gray-700">
              <CreditCard className="w-5 h-5" />
            </div>
            <Text variant="h3">Liste des paiements</Text>
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            <div className="w-full sm:w-64">
              <SearchInput
                onSearch={setSearchQuery}
                placeholder="Rechercher référence, client, chambre..."
              />
            </div>

            <Select
              options={modeFilterOptions}
              value={modeFilter}
              onChange={setModeFilter}
              className="w-full sm:w-44"
            />

            <Select
              options={statusFilterOptions}
              value={statusFilter}
              onChange={setStatusFilter}
              className="w-full sm:w-44"
            />
          </div>
        </div>

        <Table
          columns={columns}
          rows={filteredPaiements}
          empty="Aucun paiement trouvé"
        />
      </div>

      <Confirmation
        open={Boolean(confirmingPaiement)}
        onClose={() => setConfirmingPaiement(null)}
        paiement={confirmingPaiement}
        onConfirm={handleConfirmPaiement}
        loading={loading}
      />

      <DeletePaiement
        open={Boolean(deletingPaiement)}
        onClose={() => setDeletingPaiement(null)}
        paiement={deletingPaiement}
        onConfirm={handleDeletePaiement}
        loading={loading}
      />

      <Modal
        open={Boolean(viewingPaiement)}
        onClose={() => setViewingPaiement(null)}
        title={`Détails du paiement #${viewingPaiement?.id_paiement ?? ""}`}
        footer={
          <Button variant="outline" onClick={() => setViewingPaiement(null)}>
            Fermer
          </Button>
        }
      >
        {viewingPaiement && (
          <div className="space-y-2.5 text-sm text-slate-700">
            <div className="flex justify-between">
              <span className="text-slate-500">Réservation :</span>
              <span className="font-medium">
                #{viewingPaiement.id_reservation}
              </span>
            </div>
            {viewingPaiement.reservation?.client?.nom_complet && (
              <div className="flex justify-between">
                <span className="text-slate-500">Client :</span>
                <span className="font-medium">
                  {viewingPaiement.reservation.client.nom_complet}
                </span>
              </div>
            )}
            {viewingPaiement.reservation?.chambre?.numero_chambre && (
              <div className="flex justify-between">
                <span className="text-slate-500">Chambre :</span>
                <span className="font-medium">
                  Chambre {viewingPaiement.reservation.chambre.numero_chambre}
                </span>
              </div>
            )}
            <div className="flex justify-between">
              <span className="text-slate-500">Montant :</span>
              <span className="font-semibold">
                {Number(viewingPaiement.montant || 0).toLocaleString("fr-FR")} XOF
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Mode :</span>
              <span className="font-medium">
                {modeLabelMap[viewingPaiement.mode] || viewingPaiement.mode}
              </span>
            </div>
            <div className="flex justify-between">
              <span className="text-slate-500">Référence :</span>
              <span className="font-medium">
                {viewingPaiement.reference || "—"}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-slate-500">Statut :</span>
              <Badge
                variant={
                  (statusBadgeMap[viewingPaiement.statut] || {}).variant ||
                  "default"
                }
                dot
              >
                {(statusBadgeMap[viewingPaiement.statut] || {}).label ||
                  viewingPaiement.statut}
              </Badge>
            </div>
          </div>
        )}
      </Modal>
    </>
  );
}
