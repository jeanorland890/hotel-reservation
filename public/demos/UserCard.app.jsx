import UserCard from "../components/UserCard";
export default function App() {
  return (
    <div className="p-6 max-w-sm space-y-3">
      <UserCard user={{ name: "Marie Dupont", email: "marie@mail.com", role: "Admin", status: "online" }} />
      <UserCard user={{ name: "Jean Paul", email: "jean@mail.com", role: "Client" }} onClick={(u) => alert(u.name)} />
    </div>
  );
}
