import Modal from "../Modal";
import Text from "../Text";
import Button from "../Button";

export default function DeleteReservation({
  open,
  onClose,
  reservation,
  onConfirm,
  loading = false,
}) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title="Supprimer la réservation"
      footer={
        <>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Annuler
          </Button>
          <Button
            variant="danger"
            loading={loading}
            onClick={() => onConfirm?.(reservation)}
          >
            Supprimer
          </Button>
        </>
      }
    >
      <div className="space-y-2">
        <Text variant="body">
          Voulez-vous vraiment supprimer cette réservation ?
        </Text>
        {reservation && (
          <Text variant="muted" className="font-medium text-slate-800">
            Réservation #{reservation.id_reservation}
          </Text>
        )}
      </div>
    </Modal>
  );
}