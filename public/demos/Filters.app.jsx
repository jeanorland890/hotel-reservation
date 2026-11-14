import React, { useState } from 'react';
import Filters from "../components/Filters";
const filters = [
	{
		key: "type",
		label: "Type",
		options: [
			{ value: "simple", label: "Simple" },
			{ value: "double", label: "Double" },
			{ value: "suite", label: "Suite" }
		]
	},
	{
		key: "status",
		label: "Statut",
		options: [
			{ value: "free", label: "Disponible" },
			{ value: "busy", label: "Occupée" }
		]
	}
];
export default function App() {
	const [values, setValues] = useState({});
	return (
		<div className="p-6">
			<Filters
				filters={filters}
				values={values}
				onChange={setValues}
				onReset={() => setValues({})}
			/>
		</div>
	);
}
