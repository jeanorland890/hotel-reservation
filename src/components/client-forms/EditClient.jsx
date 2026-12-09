import { useEffect, useState } from "react";
import Modal from "../Modal";
import Input from "../Input";
import Select from "../Select";
import Button from "../Button";

const statusOptions = [
  { value: "en_sejour", label: "En séjour" },
  { value: "vip", label: "VIP" },
];

function formatPhoneBenin(raw) {
  const digits = String(raw || "").replace(/\D/g, "");
  let local = digits;
  if (local.startsWith("229")) {
    local = local.slice(3);
  }
  if (!local.startsWith("01")) {
    local = local ? `01${local.replace(/^0+/, "")}` : "01";
  }
  const rest = local.slice(2, 10);
  return rest ? `+229 01 ${rest}` : "+229 01 ";
}

function validateClientForm(form) {
  const errors = {};
  if (!form.nom_complet.trim()) {
    errors.nom_complet = "Le nom complet est obligatoire.";
  }
  if (!/^[a-zA-Z0-9._%+-]+@gmail\.com$/.test(form.email.trim())) {
    errors.email = "L'email doit respecter le format xxxx@gmail.com.";
  }
  if (!/^\+229 01 \d{8}$/.test(form.telephone.trim())) {
    errors.telephone = "Le téléphone doit être au format +229 01 xxxxxxxx.";
  }
  const addressParts = form.adresse
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
  if (addressParts.length < 3) {
    errors.adresse = "Indiquez le pays, la ville et la rue (ex: Bénin, Cotonou, Rue X).";
  }
  if (!form.nationalite.trim()) {
    errors.nationalite = "La nationalité est obligatoire.";
  }
  return errors;
}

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
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (client) {
      setForm({
        nom_complet: client.nom_complet ?? "",
        email: client.email ?? "",
        telephone: client.telephone ? formatPhoneBenin(client.telephone) : "",
        adresse: client.adresse ?? "",
        nationalite: String(client.nationalite ?? "").toUpperCase(),
        statut: client.statut ?? "en_sejour",
      });
      setErrors({});
    }
  }, [client]);

  const handleChange = (field) => (val) => {
    let nextVal = val;
    if (field === "telephone") {
      nextVal = formatPhoneBenin(val);
    } else if (field === "nationalite") {
      nextVal = String(val || "").toUpperCase();
    }
    setForm((prev) => ({ ...prev, [field]: nextVal }));
    setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const normalized = {
      ...form,
      nom_complet: form.nom_complet.trim(),
      email: form.email.trim().toLowerCase(),
      telephone: formatPhoneBenin(form.telephone).trim(),
      adresse: form.adresse.trim(),
      nationalite: form.nationalite.trim().toUpperCase(),
    };
    const nextErrors = validateClientForm(normalized);
    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }
    onSubmit?.(client?.id_client, normalized);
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
          error={errors.nom_complet}
          required
        />
        <Input
          label="Email"
          type="email"
          placeholder="exemple@gmail.com"
          value={form.email}
          onChange={handleChange("email")}
          error={errors.email}
          required
        />
        <Input
          label="Téléphone"
          placeholder="+229 01 xxxxxxxx"
          value={form.telephone}
          onChange={handleChange("telephone")}
          error={errors.telephone}
          required
        />
        <Input
          label="Adresse"
          placeholder="Pays, Ville, Rue"
          value={form.adresse}
          onChange={handleChange("adresse")}
          error={errors.adresse}
          required
        />
        <Input
          label="Nationalité"
          placeholder="EX: BÉNINOISE"
          value={form.nationalite}
          onChange={handleChange("nationalite")}
          error={errors.nationalite}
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