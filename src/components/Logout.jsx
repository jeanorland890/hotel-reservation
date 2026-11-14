import { useState } from "react";
import Button from "./Button";
import ConfirmDialog from "./ConfirmDialog";

export default function Logout({ onLogout, label = "Déconnexion" }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="outline" icon="⎋" onClick={() => setOpen(true)}>{label}</Button>
      <ConfirmDialog
        open={open}
        danger
        title="Se déconnecter ?"
        message="Vous devrez vous reconnecter pour accéder à votre compte."
        confirmLabel="Me déconnecter"
        onCancel={() => setOpen(false)}
        onConfirm={() => { setOpen(false); onLogout?.(); }}
      />
    </>
  );
}
