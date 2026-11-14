import Modal from "./Modal";
import Button from "./Button";

export default function ConfirmDialog({
	open,
	title = "Confirmation",
	message,
	confirmLabel = "Confirmer",
	cancelLabel = "Annuler",
	danger = false,
	onConfirm,
	onCancel
}) {
	return (
		<Modal
			open={open}
			onClose={onCancel}
			title={title}
			footer={
				<>
					<Button variant="outline" onClick={onCancel}>
						{cancelLabel}
					</Button>
					<Button
						variant={danger ? "danger" : "primary"}
						onClick={onConfirm}
					>
						{confirmLabel}
					</Button>
				</>
			}
		>
			<p className="text-sm text-slate-600">{message}</p>
		</Modal>
	);
}
