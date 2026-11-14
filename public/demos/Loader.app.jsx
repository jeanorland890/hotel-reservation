import Loader from "../components/Loader";
export default function App() {
  return (
    <div className="p-6 flex items-center gap-8">
      <Loader size="sm" /><Loader /><Loader size="lg" label="Chargement…" />
    </div>
  );
}
