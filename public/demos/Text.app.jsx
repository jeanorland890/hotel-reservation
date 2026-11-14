import Text from "../components/Text";
export default function App() {
	return (
		<div className="p-6 space-y-2">
			<Text variant="h1">Titre H1</Text>
			<Text variant="h2">Titre H2</Text>
			<Text variant="h3">Titre H3</Text>
			<Text>Texte normal</Text>
			<Text variant="muted">Texte discret</Text>
			<Text variant="label">Label</Text>
			<Text variant="error">Message d'erreur</Text>
		</div>
	);
}
