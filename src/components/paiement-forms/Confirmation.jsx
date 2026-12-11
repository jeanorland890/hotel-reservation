import { useEffect, useState } from "react";
import Modal from "../Modal";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";

const modeOptions = [
  { value: "mobile_money", label: "Mobile Money" },
  { value: "carte_bancaire", label: "Carte bancaire" },
  { value: "espece", label: "Espèce" },
];

const statusOptions = [
  { value: "paye", label: "Payé" },
  { value: "en_attente", label: "En attente" },
  { value: "echoue", label: "Échoué" },
];

export default function Confirmation({
  open,
  onClose,
  paiement,
  onConfirm,
  loading = false,
}) {
  const isLocked = paiement?.statut === "paye";

  const [form, setForm] = useState({
    montant: "",
    mode: "mobile_money",
    statut: "paye",
    reference: "",
  });

  useEffect(() => {
    if (paiement) {
      setForm({
        montant: paiement.montant ?? "",
        mode: paiement.mode ?? "mobile_money",
        statut: paiement.statut === "paye" ? "paye" : "paye",
        reference: paiement.reference ?? "",
      });
    }
  }, [paiement]);

  const handleChange = (field) => (val) => {
    if (isLocked) return;
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLocked) return;
    onConfirm?.(paiement?.id_paiement, form);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Confirmer le paiement"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Fermer
          </Button>
          {!isLocked && (
            <Button type="submit" form="confirmation-paiement-form" loading={loading}>
              Confirmer
            </Button>
          )}
        </>
      }
    >
      {isLocked && (
        <p className="mb-3 rounded-lg bg-amber-50 p-2.5 text-xs text-amber-800">
          Ce paiement est déjà confirmé : il ne peut plus être modifié.
        </p>
      )}
      <form
        id="confirmation-paiement-form"
        onSubmit={handleSubmit}
        className="space-y-3"
      >
        <Input
          label="Montant"
          type="number"
          placeholder="Montant"
          value={form.montant}
          onChange={handleChange("montant")}
          disabled={isLocked}
          required
        />
        <Select
          label="Mode de paiement"
          options={modeOptions}
          value={form.mode}
          onChange={handleChange("mode")}
          className="w-full"
          disabled={isLocked}
        />
        <Select
          label="Statut"
          options={statusOptions}
          value={form.statut}
          onChange={handleChange("statut")}
          className="w-full"
          disabled={isLocked}
        />
        <Input
          label="Référence"
          placeholder="Référence de transaction"
          value={form.reference}
          onChange={handleChange("reference")}
          disabled={isLocked}
        />
      </form>
    </Modal>
  );
}
