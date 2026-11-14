import { useState } from "react";
import ConfirmDialog from "../components/ConfirmDialog";
import Button from "../components/Button";
export default function App() {
  const [open, setOpen] = useState(false);
  return (
    <div className="p-6">
      <Button variant="danger" onClick={() => setOpen(true)}>Annuler la réservation</Button>
      <ConfirmDialog open={open} danger message="Cette action est irréversible." confirmLabel="Oui, annuler" onCancel={() => setOpen(false)} onConfirm={() => setOpen(false)} />
    </div>
  );
}
