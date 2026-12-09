import { useState } from "react";
import Modal from "../Modal";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";

const statusOptions = [
  { value: "en_sejour", label: "En séjour" },
  { value: "vip", label: "VIP" },
];

const initialForm = {
  nom_complet: "",
  email: "",
  telephone: "",
  adresse: "",
  nationalite: "",
  statut: "en_sejour",
};

export default function AddClient({ open, onClose, onSubmit, loading = false }) {
  const [form, setForm] = useState(initialForm);

  const handleChange = (field) => (val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleClose = () => {
    setForm(initialForm);
    onClose?.();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(form);
  };

  return (
    <Modal
      open={open}
      onClose={handleClose}
      title="Ajouter un client"
      footer={
        <>
          <Button variant="outline" onClick={handleClose} disabled={loading}>
            Annuler
          </Button>
          <Button type="submit" form="add-client-form" loading={loading}>
            Enregistrer
          </Button>
        </>
      }
    >
      <form id="add-client-form" onSubmit={handleSubmit} className="space-y-3">
        <Input
          label="Nom complet"
          placeholder="Nom complet"
          value={form.nom_complet}
          onChange={handleChange("nom_complet")}
          required
        />
        <Input
          label="Email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange("email")}
        />
        <Input
          label="Téléphone"
          placeholder="Téléphone"
          value={form.telephone}
          onChange={handleChange("telephone")}
        />
        <Input
          label="Adresse"
          placeholder="Adresse"
          value={form.adresse}
          onChange={handleChange("adresse")}
        />
        <Input
          label="Nationalité"
          placeholder="Nationalité"
          value={form.nationalite}
          onChange={handleChange("nationalite")}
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