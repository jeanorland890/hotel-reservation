import Card from "./Card";
import Badge from "./Badge";
import Button from "./Button";
import { Users } from "lucide-react";

const status = {
  free: ["success", "Disponible"],
  busy: ["warning", "Occupée"],
  cleaning: ["danger", "En nettoyage"],
};

// room: { number, type, price, capacity, status }
export default function RoomCard({ room, onBook }) {
  const [variant, label] = status[room.status] || status.free;
  return (
    <Card
      title={`Chambre ${room.number}`}
      subtitle={room.type}
      actions={
        <Badge variant={variant} dot>
          {label}
        </Badge>
      }
      footer={
        <div className="flex items-center justify-between">
          <span className="font-semibold">
            {room.price} XOF{" "}
            <span className="text-xs font-normal text-slate-500">/ nuit</span>
          </span>
          <Button
            size="sm"
            disabled={room.status !== "free"}
            onClick={() => onBook?.(room)}
          >
            Réserver
          </Button>
        </div>
      }
    >
      <p className="text-sm text-slate-600 flex items-center gap-1.5">
        <Users className="w-4 h-4" /> {room.capacity} personne
        {room.capacity > 1 ? "s" : ""}
      </p>
    </Card>
  );
}
