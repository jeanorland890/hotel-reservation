import React, { useState } from 'react';
import Stepper from "../components/Stepper";
import Button from "../components/Button";
const steps = ["Dates", "Chambre", "Client", "Paiement"];
export default function App() {
	const [s, setS] = useState(1);
	return (
		<div className="p-6 max-w-xl space-y-6">
			<Stepper steps={steps} current={s} onStepClick={setS} />
			<div className="flex gap-2">
				<Button
					variant="outline"
					disabled={s === 0}
					onClick={() => setS(s - 1)}
				>
					Précédent
				</Button>
				<Button
					disabled={s === steps.length - 1}
					onClick={() => setS(s + 1)}
				>
					Suivant
				</Button>
			</div>
		</div>
	);
}
