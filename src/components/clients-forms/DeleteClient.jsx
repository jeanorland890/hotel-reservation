import Modal from "../Modal";
import Text from "../Text";
import Button from "../Button";

export default function DeleteClient({
  open,
  onClose,
  client,
  onConfirm,
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Supprimer le client"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button
            variant="danger"
            loading={loading}
            onClick={() => onConfirm?.(client)}
          >
            Supprimer
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        <Text variant="body">
          Voulez-vous vraiment supprimer ce client ?
        </Text>
        {client && (
          <Text variant="muted" className="font-medium text-slate-800">
            {client.nom_complet}
          </Text>
        )}
      </div>
    </Modal>
  );
}