import { useState } from "react";
import { Plus, Users, Star, UserPlus, User, Edit, Trash2 } from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import Table from "../components/Table";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Badge from "../components/Badge";
import Select from "../components/Select";
import AddClient from "../components/clients-forms/AddClient";
import EditClient from "../components/clients-forms/EditClient";
import DeleteClient from "../components/clients-forms/DeleteClient";

const options = [
  { value: "all", label: "Tous les clients" },
  { value: "en_sejour", label: "En séjour" },
  { value: "vip", label: "VIP" },
];

export default function ClientPage() {
  const [v, setV] = useState("all");
  const [openAdd, setOpenAdd] = useState(false);
  const [editingClient, setEditingClient] = useState(null);
  const [deletingClient, setDeletingClient] = useState(null);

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
          0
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
          0
        </Text>
      ),
    },
    {
      id: 3,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-orange/10 flex items-center justify-center p-2 rounded-full">
            <User className="w-6 h-6 text-orange" />
          </span>{" "}
          <Text>Clients en séjour</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          0
        </Text>
      ),
    },
    {
      id: 4,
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
          0
        </Text>
      ),
    },
  ];

  const columns = [
    { key: "id_client", label: "ID", sortable: true },
    { key: "nom_complet", label: "Client", sortable: true },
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
    { key: "adresse", label: "Adresse", sortable: true },
    { key: "nationalite", label: "Nationalité", sortable: true },
    {
      key: "statut",
      label: "Statut",
      render: (r) => (
        <Badge variant={r.statut === "en_sejour" ? "warning" : "info"}>
          {r.statut === "vip" ? "VIP" : "En séjour"}
        </Badge>
      ),
    },
    {
      key: "actions",
      label: "Actions",
      render: (r) => (
        <div className="flex items-center gap-1">
          <Button
            variant="ghost"
            size="sm"
            icon={<Edit className="w-4 h-4 text-indigo-600" />}
            onClick={() => setEditingClient(r)}
          />
          <Button
            variant="ghost"
            size="sm"
            icon={<Trash2 className="w-4 h-4 text-red-600" />}
            onClick={() => setDeletingClient(r)}
          />
        </div>
      ),
    },
  ];

  const rows = [];

  const handleAddClient = (_data) => {
    setOpenAdd(false);
  };

  const handleEditClient = (_id_client, _data) => {
    setEditingClient(null);
  };

  const handleDeleteClient = (_client) => {
    setDeletingClient(null);
  };

  return (
    <>
      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Clients</Text>
        <Text variant="muted">Gestion de la base de données clients</Text>
      </div>
      {/* Grille des cartes de statistiques */}
      <Grid columns={4} className="mb-6">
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
                onClick={() => setOpenAdd(true)}
              >
                Ajouter un client
              </Button>
            </div>
          </div>
        </div>
        {/* Tableau */}
        <Table columns={columns} rows={rows} />
      </div>

      <AddClient
        open={openAdd}
        onClose={() => setOpenAdd(false)}
        onSubmit={handleAddClient}
      />

      <EditClient
        open={Boolean(editingClient)}
        onClose={() => setEditingClient(null)}
        client={editingClient}
        onSubmit={handleEditClient}
      />

      <DeleteClient
        open={Boolean(deletingClient)}
        onClose={() => setDeletingClient(null)}
        client={deletingClient}
        onConfirm={handleDeleteClient}
      />
    </>
  );
}