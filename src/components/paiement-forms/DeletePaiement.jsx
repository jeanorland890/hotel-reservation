import Modal from "../Modal";
import Text from "../Text";
import Button from "../Button";

export default function DeletePaiement({
  open,
  onClose,
  paiement,
  onConfirm,
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Supprimer le paiement"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button
            variant="danger"
            loading={loading}
            onClick={() => onConfirm?.(paiement)}
          >
            Supprimer
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        <Text variant="body">
          Voulez-vous vraiment supprimer ce paiement ?
        </Text>
        {paiement && (
          <Text variant="muted" className="font-medium text-slate-800">
            Paiement #{paiement.id_paiement}
          </Text>
        )}
      </div>
    </Modal>
  );
}