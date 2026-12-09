import { useEffect, useState } from "react";
import Modal from "../Modal";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";

const statusOptions = [
  { value: "en_sejour", label: "En séjour" },
  { value: "vip", label: "VIP" },
];

export default function EditClient({
  open,
  onClose,
  client,
  onSubmit,
  loading = false,
}) {
  const [form, setForm] = useState({
    nom_complet: "",
    email: "",
    telephone: "",
    adresse: "",
    nationalite: "",
    statut: "en_sejour",
  });

  useEffect(() => {
    if (client) {
      setForm({
        nom_complet: client.nom_complet ?? "",
        email: client.email ?? "",
        telephone: client.telephone ?? "",
        adresse: client.adresse ?? "",
        nationalite: client.nationalite ?? "",
        statut: client.statut ?? "en_sejour",
      });
    }
  }, [client]);

  const handleChange = (field) => (val) => {
    setForm((prev) => ({ ...prev, [field]: val }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onSubmit?.(client?.id_client, form);
  };

  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Modifier le client"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button type="submit" form="edit-client-form" loading={loading}>
            Enregistrer
          </Button>
        </>
      }
    >
      <form id="edit-client-form" onSubmit={handleSubmit} className="space-y-3">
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