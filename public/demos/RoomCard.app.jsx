import RoomCard from "../components/RoomCard";
import Grid from "../components/Grid";
const rooms = [
  { number: 101, type: "Simple", price: 60, capacity: 1, status: "free" },
  { number: 204, type: "Double", price: 95, capacity: 2, status: "busy" },
  { number: 305, type: "Suite", price: 180, capacity: 4, status: "cleaning" },
];
export default function App() {
  return (
    <div className="p-6">
      <Grid columns={3}>
        {rooms.map((r) => (
          <RoomCard
            key={r.number}
            room={r}
            onBook={(x) => alert("Réserver " + x.number)}
          />
        ))}
      </Grid>
    </div>
  );
}
