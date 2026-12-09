import { useEffect, useState } from "react";
import Modal from "../Modal";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";

const typeOptions = [
  { value: "simple", label: "Simple" },
  { value: "double", label: "Double" },
  { value: "familiale", label: "Familiale" },
  { value: "suite", label: "Suite" },
];

const statusOptions = [
  { value: "disponible", label: "Disponible" },
  { value: "occupee", label: "Occupée" },
  { value: "en_nettoyage", label: "En nettoyage" },
];

export default function EditChambre({
  open,
  onClose,
  chambre,
  onSubmit,
  loading = false,
}) {
  const [form, setForm] = useState({
    numero_chambre: "",
    type: "simple",
    capacite: "",
    montant_nuit: "",
    statut: "disponible",
  });

  useEffect(() => {
    if (chambre) {
      setForm({
        numero_chambre: chambre.numero_chambre ?? "",
        type: chambre.type ?? "simple",
        capacite: chambre.capacite ?? "",
        montant_nuit: chambre.montant_nuit ?? "",
        statut: chambre.statut ?? "disponible",
      });
    }
  }, [chambre]);

  const handleChange = (field) => (val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(chambre?.id_chambre, form);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modifier la chambre"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button type="submit" form="edit-chambre-form" loading={loading}>
            Enregistrer
          </Button>
        </>
      }
    >
      <form id="edit-chambre-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="Numéro de chambre"
          placeholder="Ex: 101"
          value={form.numero_chambre}
          onChange={handleChange("numero_chambre")}
          required
        />
        <Select
          label="Type"
          options={typeOptions}
          value={form.type}
          onChange={handleChange("type")}
          className="w-full"
        />
        <Input
          label="Capacité"
          type="number"
          placeholder="Capacité"
          value={form.capacite}
          onChange={handleChange("capacite")}
          required
        />
        <Input
          label="Montant par nuit"
          type="number"
          placeholder="Montant par nuit"
          value={form.montant_nuit}
          onChange={handleChange("montant_nuit")}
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