import { useCallback, useEffect, useMemo, useState } from "react";
import {
  ChevronLeft,
  ChevronRight,
  Plus,
  CheckCircle2,
  Clock,
  Wrench,
} from "lucide-react";
import Text from "../components/Text";
import Button from "../components/Button";
import Select from "../components/Select";
import Toast, { useToast } from "../components/Toast";
import AddReservation from "../components/reservation-forms/AddReservation";
import EditReservation from "../components/reservation-forms/EditReservation";
import {
  chambresApi,
  clientsApi,
  reservationsApi,
} from "../services/hotelService";

const viewOptions = [
  { value: "jour", label: "Jour" },
  { value: "semaine", label: "Semaine" },
  { value: "mois", label: "Mois" },
];

const SHORT_DAYS = ["Dim", "Lun", "Mar", "Mer", "Jeu", "Ven", "Sam"];
const SHORT_MONTHS = [
  "Janv.",
  "Févr.",
  "Mars",
  "Avr.",
  "Mai",
  "Juin",
  "Juil.",
  "Août",
  "Sept.",
  "Oct.",
  "Nov.",
  "Déc.",
];
const FULL_MONTHS = [
  "Janvier",
  "Février",
  "Mars",
  "Avril",
  "Mai",
  "Juin",
  "Juillet",
  "Août",
  "Septembre",
  "Octobre",
  "Novembre",
  "Décembre",
];

function toDateStr(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseUtcDate(str) {
  return new Date(`${String(str).slice(0, 10)}T00:00:00Z`);
}

function addDays(date, days) {
  const next = new Date(date);
  next.setDate(next.getDate() + days);
  return next;
}

function getMonday(date) {
  const d = new Date(date);
  const day = d.getDay();
  const diff = day === 0 ? -6 : 1 - day;
  d.setDate(d.getDate() + diff);
  return d;
}

function renderEventIcon(statut) {
  if (statut === "confirmee") {
    return <CheckCircle2 className="w-3.5 h-3.5 shrink-0" />;
  }
  return <Clock className="w-3.5 h-3.5 shrink-0" />;
}

export default function PlanningPage() {
  const [currentDate, setCurrentDate] = useState(() => new Date());
  const [viewMode, setViewMode] = useState("semaine");
  const [selectedRoom, setSelectedRoom] = useState("all");
  const [chambres, setChambres] = useState([]);
  const [clients, setClients] = useState([]);
  const [reservations, setReservations] = useState([]);
  const [loading, setLoading] = useState(false);
  const [openAddReservation, setOpenAddReservation] = useState(false);
  const [editingReservation, setEditingReservation] = useState(null);

  const { toasts, toast, close } = useToast();

  const fetchAllData = useCallback(async () => {
    try {
      const [chambresData, clientsData, resData] = await Promise.all([
        chambresApi.list(),
        clientsApi.list(),
        reservationsApi.list(),
      ]);
      setChambres(Array.isArray(chambresData) ? chambresData : []);
      setClients(Array.isArray(clientsData) ? clientsData : []);
      setReservations(Array.isArray(resData) ? resData : []);
    } catch (err) {
      toast(err.message || "Erreur lors du chargement du planning", "error");
    }
  }, [toast]);

  useEffect(() => {
    let active = true;
    Promise.all([
      chambresApi.list(),
      clientsApi.list(),
      reservationsApi.list(),
    ])
      .then(([chambresData, clientsData, resData]) => {
        if (!active) return;
        setChambres(Array.isArray(chambresData) ? chambresData : []);
        setClients(Array.isArray(clientsData) ? clientsData : []);
        setReservations(Array.isArray(resData) ? resData : []);
      })
      .catch((err) => {
        if (active) {
          toast(
            err.message || "Erreur lors du chargement du planning",
            "error",
          );
        }
      });
    return () => {
      active = false;
    };
  }, [toast]);

  const days = useMemo(() => {
    if (viewMode === "jour") {
      return [
        {
          key: toDateStr(currentDate),
          label: SHORT_DAYS[currentDate.getDay()],
          date: String(currentDate.getDate()),
          dateStr: toDateStr(currentDate),
        },
      ];
    }

    if (viewMode === "mois") {
      const year = currentDate.getFullYear();
      const month = currentDate.getMonth();
      const totalDays = new Date(year, month + 1, 0).getDate();
      return Array.from({ length: totalDays }, (_, idx) => {
        const d = new Date(year, month, idx + 1);
        return {
          key: toDateStr(d),
          label: SHORT_DAYS[d.getDay()].slice(0, 1),
          date: String(idx + 1),
          dateStr: toDateStr(d),
        };
      });
    }

    const monday = getMonday(currentDate);
    return Array.from({ length: 7 }, (_, idx) => {
      const d = addDays(monday, idx);
      return {
        key: toDateStr(d),
        label: SHORT_DAYS[d.getDay()],
        date: `${d.getDate()} ${SHORT_MONTHS[d.getMonth()]}`,
        dateStr: toDateStr(d),
      };
    });
  }, [currentDate, viewMode]);

  const periodLabel = useMemo(() => {
    if (viewMode === "jour") {
      return `${currentDate.getDate()} ${FULL_MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
    if (viewMode === "mois") {
      return `${FULL_MONTHS[currentDate.getMonth()]} ${currentDate.getFullYear()}`;
    }
    const first = days[0];
    const last = days[days.length - 1];
    if (!first || !last) return "";
    const d1 = parseUtcDate(first.dateStr);
    const d2 = parseUtcDate(last.dateStr);
    if (d1.getUTCMonth() === d2.getUTCMonth()) {
      return `${d1.getUTCDate()} – ${d2.getUTCDate()} ${FULL_MONTHS[d2.getUTCMonth()]} ${d2.getUTCFullYear()}`;
    }
    return `${d1.getUTCDate()} ${SHORT_MONTHS[d1.getUTCMonth()]} – ${d2.getUTCDate()} ${SHORT_MONTHS[d2.getUTCMonth()]} ${d2.getUTCFullYear()}`;
  }, [currentDate, viewMode, days]);

  const handleNavigate = (dir) => {
    setCurrentDate((prev) => {
      const next = new Date(prev);
      if (viewMode === "jour") {
        next.setDate(next.getDate() + dir);
      } else if (viewMode === "mois") {
        next.setMonth(next.getMonth() + dir);
      } else {
        next.setDate(next.getDate() + dir * 7);
      }
      return next;
    });
  };

  const roomFilterOptions = useMemo(
    () => [
      { value: "all", label: "Toutes les chambres" },
      ...chambres.map((ch) => ({
        value: String(ch.id_chambre),
        label: `Chambre ${ch.numero_chambre}`,
      })),
    ],
    [chambres],
  );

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

  const visibleRooms = useMemo(() => {
    const list =
      selectedRoom === "all"
        ? chambres
        : chambres.filter((ch) => String(ch.id_chambre) === selectedRoom);

    const periodStart = days[0]?.dateStr;
    const periodEnd = days[days.length - 1]?.dateStr;
    if (!periodStart || !periodEnd) return [];

    const periodStartMs = parseUtcDate(periodStart).getTime();
    const periodEndNextMs = parseUtcDate(periodEnd).getTime() + 86400000;

    return list.map((ch) => {
      const roomReservations = reservations.filter(
        (r) =>
          Number(r.id_chambre) === Number(ch.id_chambre) &&
          r.statut !== "annulee",
      );

      const events = [];
      for (const r of roomReservations) {
        const rStartStr = String(r.date_arrivee).slice(0, 10);
        const rEndStr = String(r.date_depart).slice(0, 10);
        const rStartMs = parseUtcDate(rStartStr).getTime();
        const rEndMs = parseUtcDate(rEndStr).getTime();

        if (rEndMs <= periodStartMs || rStartMs >= periodEndNextMs) {
          continue;
        }

        const clampedStartMs = Math.max(rStartMs, periodStartMs);
        const clampedEndMs = Math.min(rEndMs, periodEndNextMs);
        const startIdx = Math.floor((clampedStartMs - periodStartMs) / 86400000);
        const spanCols = Math.max(
          1,
          Math.ceil((clampedEndMs - clampedStartMs) / 86400000),
        );

        const clientName =
          r.client?.nom_complet ??
          clientsById.get(Number(r.id_client))?.nom_complet ??
          `Client #${r.id_client}`;

        events.push({
          id: r.id_reservation,
          reservation: r,
          startCol: startIdx + 1,
          spanCols: Math.min(spanCols, days.length - startIdx),
          title: clientName,
          statusLabel: r.statut === "confirmee" ? "Confirmée" : "En attente",
          tone:
            r.statut === "confirmee"
              ? "bg-emerald-600 text-white"
              : "bg-amber-500 text-white",
        });
      }

      return {
        ...ch,
        events,
      };
    });
  }, [chambres, reservations, selectedRoom, days, clientsById]);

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
      setOpenAddReservation(false);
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
      toast("Réservation mise à jour avec succès", "success");
    } catch (err) {
      toast(
        err.message || "Erreur lors de la modification de la réservation",
        "error",
      );
    } finally {
      setLoading(false);
    }
  };

  const todayStr = toDateStr(new Date());

  return (
    <>
      <Toast toasts={toasts} onClose={close} />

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
              onClick={() => handleNavigate(-1)}
              icon={<ChevronLeft className="w-4 h-4 text-slate-700" />}
            />
            <Text variant="h3" className="px-1">
              {periodLabel}
            </Text>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => handleNavigate(1)}
              icon={<ChevronRight className="w-4 h-4 text-slate-700" />}
            />

            <Button
              variant="outline"
              size="sm"
              className="ml-1"
              onClick={() => setCurrentDate(new Date())}
            >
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
            <div
              className="grid border-b border-slate-200 pb-3"
              style={{
                gridTemplateColumns: `170px repeat(${days.length}, minmax(0, 1fr))`,
              }}
            >
              <div />
              {days.map((day) => {
                const isToday = day.dateStr === todayStr;
                return (
                  <div
                    key={day.key}
                    className="flex flex-col items-center justify-center text-center"
                  >
                    <Text
                      variant="muted"
                      className={`text-xs font-medium ${isToday ? "text-bleu" : ""}`}
                    >
                      {day.label}
                    </Text>
                    <Text
                      variant="body"
                      className={`text-sm font-semibold ${isToday ? "text-bleu" : "text-slate-800"}`}
                    >
                      {day.date}
                    </Text>
                  </div>
                );
              })}
            </div>

            {/* Lignes des chambres */}
            <div className="divide-y divide-slate-200">
              {visibleRooms.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  Aucune chambre à afficher
                </div>
              ) : (
                visibleRooms.map((room) => (
                  <div
                    key={room.id_chambre}
                    className="grid items-center min-h-[68px]"
                    style={{
                      gridTemplateColumns: `170px repeat(${days.length}, minmax(0, 1fr))`,
                    }}
                  >
                    {/* Nom de la chambre */}
                    <div className="pr-3 py-3">
                      <Text
                        variant="body"
                        className="text-sm font-semibold text-slate-800"
                      >
                        Chambre {room.numero_chambre}
                      </Text>
                      <div className="flex items-center gap-1 text-xs text-slate-500">
                        <span className="capitalize">{room.type}</span>
                        {room.statut === "en_nettoyage" && (
                          <span className="inline-flex items-center gap-0.5 text-rose-600 ml-1">
                            <Wrench className="w-3 h-3" /> Nettoyage
                          </span>
                        )}
                      </div>
                    </div>

                    {/* Colonnes des jours + barres d'événements */}
                    <div
                      className="grid relative h-full items-center py-2.5"
                      style={{
                        gridColumn: `span ${days.length} / span ${days.length}`,
                        gridTemplateColumns: `repeat(${days.length}, minmax(0, 1fr))`,
                      }}
                    >
                      {days.map((day, idx) => (
                        <div
                          key={day.key}
                          className={`h-full min-h-[44px] ${
                            idx < days.length - 1
                              ? "border-r border-slate-100"
                              : ""
                          }`}
                        />
                      ))}

                      {room.events.map((ev) => (
                        <button
                          type="button"
                          key={ev.id}
                          onClick={() => setEditingReservation(ev.reservation)}
                          title={`${ev.title} (${ev.reservation.date_arrivee} → ${ev.reservation.date_depart})`}
                          style={{
                            gridColumn: `${ev.startCol} / span ${ev.spanCols}`,
                          }}
                          className={`row-start-1 z-10 mx-1 px-2.5 py-2 rounded-lg flex items-center gap-1.5 shadow-sm truncate text-left cursor-pointer hover:opacity-95 ${ev.tone}`}
                        >
                          {renderEventIcon(ev.reservation.statut)}
                          <span className="text-xs font-medium text-white truncate">
                            {viewMode === "mois"
                              ? ev.title
                              : `${ev.title} • ${ev.statusLabel}`}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <AddReservation
        open={openAddReservation}
        onClose={() => setOpenAddReservation(false)}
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
    </>
  );
}
