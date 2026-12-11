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
  { value: "en_nettoyage", label: "En nettoyage" },
];

const allStatusOptions = [
  { value: "disponible", label: "Disponible" },
  { value: "occupee", label: "Occupée" },
  { value: "en_nettoyage", label: "En nettoyage" },
];

const capacityByType = {
  simple: 1,
  double: 2,
  familiale: 4,
  suite: 2,
};

function formatRoomNumber(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  if (!digits) return "";
  return digits.padStart(3, "0");
}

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
    capacite: "1",
    montant_nuit: "",
    statut: "disponible",
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (chambre) {
      const typeVal = chambre.type ?? "simple";
      setForm({
        numero_chambre: String(chambre.numero_chambre ?? "").replace(/\D/g, ""),
        type: typeVal,
        capacite: String(chambre.capacite ?? capacityByType[typeVal] ?? 1),
        montant_nuit: String(chambre.montant_nuit ?? ""),
        statut: chambre.statut ?? "disponible",
      });
      setErrors({});
    }
  }, [chambre]);

  const handleChange = (field) => (val) => {
    if (field === "type") {
      const defaultCap = capacityByType[val] ?? 1;
      setForm((prev) => ({
        ...prev,
        type: val,
        capacite: String(defaultCap),
      }));
      setErrors((prev) => ({ ...prev, capacite: undefined }));
      return;
    }

    if (field === "numero_chambre") {
      const digits = String(val || "").replace(/\D/g, "");
      setForm((prev) => ({ ...prev, numero_chambre: digits }));
      setErrors((prev) => ({ ...prev, numero_chambre: undefined }));
      return;
    }

    setForm((prev) => ({ ...prev, [field]: val }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const nextErrors = {};
    const formattedNumero = formatRoomNumber(form.numero_chambre);
    const minCap = capacityByType[form.type] ?? 1;
    const capNum = Number(form.capacite);
    const rateNum = Number(form.montant_nuit);

    if (!formattedNumero) {
      nextErrors.numero_chambre = "Le numéro de chambre est obligatoire.";
    }
    if (!capNum || capNum < minCap) {
      nextErrors.capacite = `La capacité minimale pour une chambre ${form.type} est de ${minCap} personne(s).`;
    }
    if (!rateNum || rateNum <= 0) {
      nextErrors.montant_nuit = "Le montant par nuit est obligatoire.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    onSubmit?.(chambre?.id_chambre, {
      ...form,
      numero_chambre: formattedNumero,
      capacite: String(capNum),
      montant_nuit: String(rateNum),
    });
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
          placeholder="Ex: 5 -> 005 ou 101"
          value={form.numero_chambre}
          onChange={handleChange("numero_chambre")}
          error={errors.numero_chambre}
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
          error={errors.capacite}
          required
        />
        <Input
          label="Montant par nuit"
          type="number"
          placeholder="Montant par nuit"
          value={form.montant_nuit}
          onChange={handleChange("montant_nuit")}
          error={errors.montant_nuit}
          required
        />
        <Select
          label="Statut"
          options={
            chambre?.statut === "occupee" ? allStatusOptions : statusOptions
          }
          value={form.statut}
          onChange={handleChange("statut")}
          disabled={chambre?.statut === "occupee"}
          className="w-full"
        />
      </form>
    </Modal>
  );
}