import Modal from "../Modal";
import Text from "../Text";
import Button from "../Button";

export default function DeleteChambre({
  open,
  onClose,
  chambre,
  onConfirm,
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Supprimer la chambre"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button
            variant="danger"
            loading={loading}
            onClick={() => onConfirm?.(chambre)}
          >
            Supprimer
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        <Text variant="body">
          Voulez-vous vraiment supprimer cette chambre ?
        </Text>
        {chambre && (
          <Text variant="muted" className="font-medium text-slate-800">
            Chambre {chambre.numero_chambre}
          </Text>
        )}
      </div>
    </Modal>
  );
}