import { useState } from "react";
import { Plus, BedDouble, Package, Toolbox } from "lucide-react";
import Grid from "../components/Grid";
import Text from "../components/Text";
import Card from "../components/Card";
import SearchInput from "../components/SearchInput";
import Button from "../components/Button";
import Select from "../components/Select";
import RoomCard from "../components/RoomCard";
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
  const items = [
    {
      id: 1,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-bleu/10 flex items-center justify-center p-2 rounded-full">
            <BedDouble className="w-6 h-6 text-bleu" />
          </span>{" "}
          <Text>Total chambres</Text>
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
            <Package className="w-6 h-6 text-vert" />
          </span>{" "}
          <Text>Disponibles</Text>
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
            <BedDouble className="w-6 h-6 text-jaune" />
          </span>{" "}
          <Text>Occupées</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          54
        </Text>
      ),
    },
    {
      id: 4,
      titleItem: (
        <div className="flex gap-3 items-center">
          <span className="bg-rouge/10 flex items-center justify-center p-2 rounded-full">
            <Toolbox className="w-6 h-6 text-rouge" />
          </span>{" "}
          <Text>En nettoyage / Maintenance</Text>
        </div>
      ),
      priceItem: (
        <Text variant="h2" className="text-right">
          5
        </Text>
      ),
    },
  ];
  const rooms = [
    { number: 101, type: "Simple", price: 6000, capacity: 1, status: "free" },
    { number: 204, type: "Double", price: 9500, capacity: 2, status: "busy" },
    {
      number: 305,
      type: "Suite",
      price: 18000,
      capacity: 4,
      status: "cleaning",
    },
  ];
  const [vT, setVT] = useState("all");
  const [vS, setVS] = useState("all");
  return (
    <>
      {/* Section du titre et sous titre */}
      <div className="mb-6">
        <Text variant="h2">Chambres</Text>
        <Text variant="muted">Gestion et état des chambres de l'hôtel</Text>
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
              <BedDouble className="w-5 h-5" />
            </div>
            <Text variant="h3">Chambres</Text>
          </div>

          {/* Partie Droite : Recherche + Filtre + Action */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full lg:w-auto">
            {/* La barre de recherche prend l'espace disponible sur mobile/tablette et une largeur fixe sur grand écran */}
            <div className="w-full sm:w-72">
              <SearchInput placeholder="Rechercher une chambre par son numéro..." />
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
              >
                Ajouter une chambre
              </Button>
            </div>
          </div>
        </div>
        {/* Grille des chambres */}
        <Grid columns={3}>
          {rooms.map((r) => (
            <RoomCard key={r.number} room={r} />
          ))}
        </Grid>
      </div>
    </>
  );
}
