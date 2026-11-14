import Chart from "../components/Chart";
const data = [
  { label: "Lun", value: 12 }, { label: "Mar", value: 18 }, { label: "Mer", value: 9 },
  { label: "Jeu", value: 22 }, { label: "Ven", value: 30 }, { label: "Sam", value: 26 },
];
export default function App() {
  return (
    <div className="p-6 max-w-lg space-y-6">
      <Chart data={data} type="bar" />
      <Chart data={data} type="line" color="#16a34a" />
    </div>
  );
}
