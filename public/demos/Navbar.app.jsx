import { useState } from "react";
import Navbar from "../components/Navbar";
import Avatar from "../components/Avatar";
const links = [
	{ id: "home", label: "Accueil" },
	{ id: "rooms", label: "Chambres" },
	{ id: "bookings", label: "Réservations" }
];
export default function App() {
	const [active, setActive] = useState("home");
	return (
		<Navbar
			brand="Hôtel Atlas"
			links={links}
			active={active}
			onNavigate={setActive}
			right={<Avatar name="Admin" size="sm" />}
		/>
	);
}
