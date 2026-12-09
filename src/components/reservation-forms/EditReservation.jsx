import { useEffect, useState } from "react";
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

export default function EditReservation({
  open,
  onClose,
  reservation,
  onSubmit,
  loading = false,
  clientOptions = [],
  chambreOptions = [],
}) {
  const [form, setForm] = useState({
    id_client: "",
    id_chambre: "",
    date_arrivee: "",
    date_depart: "",
    statut: "en_attente",
    montant: "",
  });

  useEffect(() => {
    if (reservation) {
      setForm({
        id_client: reservation.id_client ?? "",
        id_chambre: reservation.id_chambre ?? "",
        date_arrivee: reservation.date_arrivee ?? "",
        date_depart: reservation.date_depart ?? "",
        statut: reservation.statut ?? "en_attente",
        montant: reservation.montant ?? "",
      });
    }
  }, [reservation]);

  const handleChange = (field) => (val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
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
            Annuler
          </Button>
          <Button type="submit" form="edit-reservation-form" loading={loading}>
            Enregistrer
          </Button>
        </>
      }
    >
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
          required
        />
        <Select
          label="Chambre"
          options={chambreOptions}
          value={form.id_chambre}
          onChange={handleChange("id_chambre")}
          placeholder="Sélectionner une chambre"
          className="w-full"
          required
        />
        <DatePicker
          label="Date d'arrivée"
          value={form.date_arrivee}
          onChange={handleChange("date_arrivee")}
          required
        />
        <DatePicker
          label="Date de départ"
          value={form.date_depart}
          onChange={handleChange("date_depart")}
          min={form.date_arrivee}
          required
        />
        <Input
          label="Montant"
          type="number"
          placeholder="Montant"
          value={form.montant}
          onChange={handleChange("montant")}
          required
        />
        <Select
          label="Statut"
          options={statusOptions}
          value={form.statut}
          onChange={handleChange("statut")}
          className="w-full"
        />
      </form>
    </Modal>
  );
}