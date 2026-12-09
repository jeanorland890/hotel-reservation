import Card from "./Card";
import Badge from "./Badge";
import Button from "./Button";
import { Edit, Trash2, Users } from "lucide-react";

const statusMap = {
  disponible: { badge: ["success", "Disponible"], isFree: true },
  free: { badge: ["success", "Disponible"], isFree: true },
  occupee: { badge: ["warning", "Occupée"], isFree: false },
  busy: { badge: ["warning", "Occupée"], isFree: false },
  en_nettoyage: { badge: ["danger", "En nettoyage"], isFree: false },
  cleaning: { badge: ["danger", "En nettoyage"], isFree: false },
};

export default function RoomCard({ room, onBook, onEdit, onDelete }) {
  const rawStatus = room?.statut ?? room?.status ?? "disponible";
  const currentStatus = statusMap[rawStatus] || statusMap.disponible;
  const [variant, label] = currentStatus.badge;

  const numero = room?.numero_chambre ?? room?.number ?? "";
  const type = room?.type ?? "";
  const capacity = room?.capacite ?? room?.capacity ?? 0;
  const price = room?.montant_nuit ?? room?.price ?? 0;

  return (
    <Card
      title={`Chambre ${numero}`}
      subtitle={type}
      actions={
        <div className="flex items-center gap-1">
          <Badge variant={variant} dot>
            {label}
          </Badge>
          {onEdit && (
            <Button
              variant="ghost"
              size="sm"
              icon={<Edit className="w-4 h-4 text-indigo-600" />}
              onClick={() => onEdit(room)}
            />
          )}
          {onDelete && (
            <Button
              variant="ghost"
              size="sm"
              icon={<Trash2 className="w-4 h-4 text-red-600" />}
              onClick={() => onDelete(room)}
            />
          )}
        </div>
      }
      footer={
        <div className="flex items-center justify-between">
          <span className="font-semibold">
            {price} XOF{" "}
            <span className="text-xs font-normal text-slate-500">/ nuit</span>
          </span>
          <Button
            size="sm"
            disabled={!currentStatus.isFree}
            onClick={() => onBook?.(room)}
          >
            Réserver
          </Button>
        </div>
      }
    >
      <p className="text-sm text-slate-600 flex items-center gap-1.5">
        <Users className="w-4 h-4" /> {capacity} personne
        {Number(capacity) > 1 ? "s" : ""}
      </p>
    </Card>
  );
}