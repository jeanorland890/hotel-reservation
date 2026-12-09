import { useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CheckCircle2,
  Clock,
  LogIn,
  Wrench,
} from "lucide-react";
import Text from "../components/Text";
import Button from "../components/Button";
import Select from "../components/Select";
import AddReservation from "../components/reservation-forms/AddReservation";

const roomFilterOptions = [{ value: "all", label: "Toutes les chambres" }];

const viewOptions = [
  { value: "jour", label: "Jour" },
  { value: "semaine", label: "Semaine" },
  { value: "mois", label: "Mois" },
];

const daysOfWeek = [
  { key: "lun", label: "Lun", date: "" },
  { key: "mar", label: "Mar", date: "" },
  { key: "mer", label: "Mer", date: "" },
  { key: "jeu", label: "Jeu", date: "" },
  { key: "ven", label: "Ven", date: "" },
  { key: "sam", label: "Sam", date: "" },
  { key: "dim", label: "Dim", date: "" },
];

const roomsData = [];

function renderEventIcon(type) {
  switch (type) {
    case "confirmed":
      return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
    case "progress":
      return <Clock className="w-3.5 h-3.5 shrink-0" />;
    case "maintenance":
      return <Wrench className="w-3.5 h-3.5 shrink-0" />;
    case "arrival":
    default:
      return <LogIn className="w-3.5 h-3.5 shrink-0" />;
  }
}

export default function PlanningPage() {
  const [periodLabel, setPeriodLabel] = useState("");
  const [viewMode, setViewMode] = useState("semaine");
  const [selectedRoom, setSelectedRoom] = useState("all");
  const [openAddReservation, setOpenAddReservation] = useState(false);

  const visibleRooms =
    selectedRoom === "all"
      ? roomsData
      : roomsData.filter((room) => room.id === selectedRoom);

  const handleAddReservation = (_data) => {
    setOpenAddReservation(false);
  };

  return (
    <>
      {/* Titre et sous-titre */}
      <div className="mb-6">
        <Text variant="h2">Planning</Text>
        <Text variant="muted">
          Calendrier et planification des séjours et opérations
        </Text>
      </div>

      {/* Conteneur principal du planning */}
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-4 sm:p-5">
        {/* Barre de navigation et contrôles */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-slate-100">
          <div className="flex flex-wrap items-center gap-2">
            <Button
              variant="ghost"
              size="sm"
              icon={<ChevronLeft className="w-4 h-4 text-slate-700" />}
            />
            <Text variant="h3" className="px-1">
              {periodLabel}
            </Text>
            <Button
              variant="ghost"
              size="sm"
              icon={<ChevronRight className="w-4 h-4 text-slate-700" />}
            />

            <Button variant="outline" size="sm" className="ml-1">
              Aujourd&apos;hui
            </Button>

            <div className="inline-flex items-center rounded-lg border border-slate-200 bg-slate-50 p-0.5 ml-1">
              {viewOptions.map((opt) => {
                const active = viewMode === opt.value;
                return (
                  <Button
                    key={opt.value}
                    variant={active ? "primary" : "ghost"}
                    size="sm"
                    onClick={() => setViewMode(opt.value)}
                    className={active ? "" : "text-slate-600"}
                  >
                    {opt.label}
                  </Button>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Select
              options={roomFilterOptions}
              value={selectedRoom}
              onChange={setSelectedRoom}
              className="w-48"
            />

            <Button
              variant="primary"
              size="md"
              icon={<Plus className="w-4 h-4" />}
              className="whitespace-nowrap shrink-0"
              onClick={() => setOpenAddReservation(true)}
            >
              Nouvelle réservation
            </Button>
          </div>
        </div>

        {/* Grille du calendrier */}
        <div className="overflow-x-auto pt-4">
          <div className="min-w-[780px]">
            {/* En-tête des jours */}
            <div className="grid grid-cols-[170px_repeat(7,minmax(0,1fr))] border-b border-slate-200 pb-3">
              <div />
              {daysOfWeek.map((day) => (
                <div
                  key={day.key}
                  className="flex flex-col items-center justify-center text-center"
                >
                  <Text variant="muted" className="text-xs font-medium">
                    {day.label}
                  </Text>
                  <Text
                    variant="body"
                    className="text-sm font-semibold text-slate-800"
                  >
                    {day.date}
                  </Text>
                </div>
              ))}
            </div>

            {/* Lignes des chambres */}
            <div className="divide-y divide-slate-200">
              {visibleRooms.map((room) => (
                <div
                  key={room.id}
                  className="grid grid-cols-[170px_repeat(7,minmax(0,1fr))] items-center min-h-[68px]"
                >
                  {/* Nom de la chambre */}
                  <div className="pr-3 py-3">
                    <Text
                      variant="body"
                      className="text-sm font-semibold text-slate-800"
                    >
                      {room.label}
                    </Text>
                  </div>

                  {/* Colonnes des jours + barres d'événements */}
                  <div className="col-span-7 grid grid-cols-7 relative h-full items-center py-2.5">
                    {daysOfWeek.map((day, idx) => (
                      <div
                        key={day.key}
                        className={`h-full min-h-[44px] ${
                          idx < daysOfWeek.length - 1
                            ? "border-r border-slate-100"
                            : ""
                        }`}
                      />
                    ))}

                    {room.events.map((ev) => (
                      <div
                        key={ev.id}
                        style={{
                          gridColumn: `${ev.startCol} / span ${ev.spanCols}`,
                        }}
                        className={`row-start-1 z-10 mx-1 px-3 py-2 rounded-lg flex items-center gap-2 shadow-sm truncate ${ev.tone}`}
                      >
                        {renderEventIcon(ev.icon)}
                        <Text
                          variant="body"
                          className="text-xs font-medium text-white truncate"
                        >
                          {ev.statusLabel
                            ? `${ev.title} • ${ev.statusLabel}`
                            : ev.title}
                        </Text>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <AddReservation
        open={openAddReservation}
        onClose={() => setOpenAddReservation(false)}
        onSubmit={handleAddReservation}
      />
    </>
  );
}