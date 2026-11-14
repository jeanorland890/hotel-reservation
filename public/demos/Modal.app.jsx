import React, { useState } from 'react';
import Modal from "../components/Modal";
import Button from "../components/Button";
export default function App() {
	const [open, setOpen] = useState(false);
	return (
		<div className="p-6">
			<Button onClick={() => setOpen(true)}>Ouvrir</Button>
			<Modal
				open={open}
				onClose={() => setOpen(false)}
				title="Nouveau client"
				footer={<Button onClick={() => setOpen(false)}>Fermer</Button>}
			>
				<p className="text-sm">
					Contenu du modal. Échap ou clic dehors pour fermer.
				</p>
			</Modal>
		</div>
	);
}
