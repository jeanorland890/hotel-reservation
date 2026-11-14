import Toast, { useToast } from "../components/Toast";
import Button from "../components/Button";
export default function App() {
  const { toasts, toast, close } = useToast();
  return (
    <div className="p-6 flex gap-2">
      <Button onClick={() => toast("Réservation enregistrée", "success")}>Succès</Button>
      <Button variant="danger" onClick={() => toast("Une erreur est survenue", "error")}>Erreur</Button>
      <Button variant="outline" onClick={() => toast("Information", "info")}>Info</Button>
      <Toast toasts={toasts} onClose={close} />
    </div>
  );
}
