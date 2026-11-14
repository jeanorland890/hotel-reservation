import Avatar from "../components/Avatar";
export default function App() {
  return (
    <div className="p-6 flex items-center gap-4">
      <Avatar name="Marie Dupont" status="online" />
      <Avatar name="Jean Paul" size="lg" status="busy" />
      <Avatar name="Sam" size="sm" src="lien-casse.png" />
    </div>
  );
}
