import { useEffect, useMemo, useState } from "react";
import Modal from "../Modal";
import Input from "../Input";
import Select from "../Select";
import DatePicker from "../DatePicker";
import Button from "../Button";

const statusOptions = [
  { value: "en_attente", label: "En attente" },
  { value: "confirmee", label: "Confirmée" },
  { value: "annulee", label: "Annulée" },
];

function computeNights(start, end) {
  if (!start || !end) return 0;
  const d1 = new Date(start);
  const d2 = new Date(end);
  if (Number.isNaN(d1.getTime()) || Number.isNaN(d2.getTime())) return 0;
  const diff = Math.round((d2 - d1) / (1000 * 60 * 60 * 24));
  return diff > 0 ? diff : 0;
}

export default function EditReservation({
  open,
  onClose,
  reservation,
  onSubmit,
  loading = false,
  clientOptions = [],
  chambreOptions = [],
  chambres = [],
}) {
  const isLocked = reservation?.statut === "confirmee";

  const [form, setForm] = useState({
    id_client: "",
    id_chambre: "",
    date_arrivee: "",
    date_depart: "",
    statut: "en_attente",
    montant: "",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (reservation) {
      setForm({
        id_client: String(reservation.id_client ?? ""),
        id_chambre: String(reservation.id_chambre ?? ""),
        date_arrivee: reservation.date_arrivee ?? "",
        date_depart: reservation.date_depart ?? "",
        statut: reservation.statut ?? "en_attente",
        montant: String(reservation.montant ?? ""),
      });
      setErrors({});
    }
  }, [reservation]);

  const selectedRoom = useMemo(() => {
    if (reservation?.chambre && Number(reservation.chambre.id_chambre) === Number(form.id_chambre)) {
      return reservation.chambre;
    }
    return (
      chambres.find((c) => Number(c.id_chambre) === Number(form.id_chambre)) ||
      null
    );
  }, [reservation, chambres, form.id_chambre]);

  useEffect(() => {
    if (isLocked) return;
    const nights = computeNights(form.date_arrivee, form.date_depart);
    const rate = Number(selectedRoom?.montant_nuit ?? selectedRoom?.price ?? 0);
    if (nights > 0 && rate > 0) {
      setForm((prev) => ({ ...prev, montant: String(nights * rate) }));
    }
  }, [form.date_arrivee, form.date_depart, selectedRoom, isLocked]);

  const handleChange = (field) => (val) => {
    if (isLocked) return;
    setForm((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLocked) return;

    const nextErrors = {};
    const nights = computeNights(form.date_arrivee, form.date_depart);

    if (!form.id_client) {
      nextErrors.id_client = "Le client est obligatoire.";
    }
    if (!form.id_chambre) {
      nextErrors.id_chambre = "La chambre est obligatoire.";
    }
    if (!form.date_arrivee) {
      nextErrors.date_arrivee = "La date d'arrivée est obligatoire.";
    }
    if (!form.date_depart || nights <= 0) {
      nextErrors.date_depart =
        "La date de départ doit être postérieure à la date d'arrivée.";
    }
    if (!form.montant || Number(form.montant) <= 0) {
      nextErrors.montant = "Le montant calculé est obligatoire.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit?.(reservation?.id_reservation, form);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modifier la réservation"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Fermer
          </Button>
          {!isLocked && (
            <Button type="submit" form="edit-reservation-form" loading={loading}>
              Enregistrer
            </Button>
          )}
        </>
      }
    >
      {isLocked && (
        <p className="mb-3 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">
          Cette réservation est confirmée : elle ne peut plus être modifiée.
        </p>
      )}
      <form
        id="edit-reservation-form"
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <Select
          label="Client"
          options={clientOptions}
          value={form.id_client}
          onChange={handleChange("id_client")}
          placeholder="Sélectionner un client"
          className="w-full"
          disabled={isLocked}
          required
        />
        {errors.id_client && (
          <p className="text-xs text-red-600">{errors.id_client}</p>
        )}

        <Select
          label="Chambre"
          options={chambreOptions}
          value={form.id_chambre}
          onChange={handleChange("id_chambre")}
          placeholder="Sélectionner une chambre"
          className="w-full"
          disabled={isLocked}
          required
        />
        {errors.id_chambre && (
          <p className="text-xs text-red-600">{errors.id_chambre}</p>
        )}

        <DatePicker
          label="Date d'arrivée"
          value={form.date_arrivee}
          onChange={handleChange("date_arrivee")}
          disabled={isLocked}
          required
        />
        {errors.date_arrivee && (
          <p className="text-xs text-red-600">{errors.date_arrivee}</p>
        )}

        <DatePicker
          label="Date de départ"
          value={form.date_depart}
          onChange={handleChange("date_depart")}
          min={form.date_arrivee}
          disabled={isLocked}
          required
        />
        {errors.date_depart && (
          <p className="text-xs text-red-600">{errors.date_depart}</p>
        )}

        <Input
          label="Montant (calculé automatiquement)"
          type="number"
          placeholder="Montant"
          value={form.montant}
          disabled
          error={errors.montant}
          required
        />

        <Select
          label="Statut"
          options={statusOptions}
          value={form.statut}
          onChange={handleChange("statut")}
          className="w-full"
          disabled={isLocked}
        />
      </form>
    </Modal>
  );
}