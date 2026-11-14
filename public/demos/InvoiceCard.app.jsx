import InvoiceCard from "../components/InvoiceCard";
const invoice = {
	number: "F-2026-014",
	client: "Marie Dupont",
	date: "13/11/2026",
	status: "late",
	items: [
		{ label: "Chambre 204", qty: 0, price: 95 },
		{ label: "Petit-déjeuner", qty: 6, price: 12 }
	]
};
export default function App() {
	return (
		<div className="p-6 max-w-md">
			<InvoiceCard invoice={invoice} />
		</div>
	);
}
