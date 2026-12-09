import { useState } from "react";
import {
  CreditCard,
  CheckCircle2,
  Clock,
  XCircle,
  Check,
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
import Confirmation from "../components/paiement-forms/Confirmation";
import DeletePaiement from "../components/paiement-forms/DeletePaiement";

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
  const [modeFilter, setModeFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [confirmingPaiement, setConfirmingPaiement] = useState(null);
  const [deletingPaiement, setDeletingPaiement] = useState(null);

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
          <Text>Payés</Text>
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
          <Text>Échoués</Text>
        </div>
      ),
      valueItem: (
        <Text variant="h2" className="text-right">
          0
        </Text>
      ),
    },
  ];

  const paiements = [];

  const columns = [
    { key: "id_paiement", label: "ID", sortable: true },
    {
      key: "reservation",
      label: "Réservation",
      sortable: true,
      render: (row) => row.id_reservation,
    },
    { key: "montant", label: "Montant", sortable: true },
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
            icon={<Check className="w-4 h-4 text-emerald-600" />}
            onClick={() => setConfirmingPaiement(row)}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 className="w-4 h-4 text-red-600" />}
            onClick={() => setDeletingPaiement(row)}
          />
        </div>
      ),
    },
  ];

  const handleConfirmPaiement = (_id_paiement, _data) => {
    setConfirmingPaiement(null);
  };

  const handleDeletePaiement = (_paiement) => {
    setDeletingPaiement(null);
  };

  return (
    <>
      {/* Section du titre et sous-titre */}
      <div className="mb-6">
        <Text variant="h2">Paiements</Text>
        <Text variant="muted">Gestion et suivi des paiements de l'hôtel</Text>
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
                placeholder="Rechercher une référence ou ID..."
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

        {/* Tableau des paiements */}
        <Table
          columns={columns}
          rows={paiements}
          empty="Aucun paiement trouvé"
        />
      </div>

      <Confirmation
        open={Boolean(confirmingPaiement)}
        onClose={() => setConfirmingPaiement(null)}
        paiement={confirmingPaiement}
        onConfirm={handleConfirmPaiement}
      />

      <DeletePaiement
        open={Boolean(deletingPaiement)}
        onClose={() => setDeletingPaiement(null)}
        paiement={deletingPaiement}
        onConfirm={handleDeletePaiement}
      />
    </>
  );
}