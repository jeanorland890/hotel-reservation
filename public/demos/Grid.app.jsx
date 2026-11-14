import Grid from "../components/Grid";
import Card from "../components/Card";
export default function App() {
  return (
    <div className="p-6">
      <Grid columns={3}>
        {[1, 2, 3, 4, 5, 6].map((n) => <Card key={n} title={`Carte ${n}`}>Contenu</Card>)}
      </Grid>
    </div>
  );
}
