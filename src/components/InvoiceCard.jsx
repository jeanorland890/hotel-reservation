import Card from "./Card";
import Badge from "./Badge";

const status = { paid: ["success", "Payée"], pending: ["warning", "En attente"], late: ["danger", "En retard"] };
const money = (n) => n.toLocaleString("fr-FR", { style: "currency", currency: "XOF" });

// invoice: { number, client, date, status, items: [{ label, qty, price }] }
export default function InvoiceCard({ invoice }) {
  const { number, client, date, items = [], status: st = "pending" } = invoice;
  const total = items.reduce((s, i) => s + i.qty * i.price, 0);
  return (
    <Card title={`Facture ${number}`} subtitle={`${client} · ${date}`} actions={<Badge variant={status[st][0]} dot>{status[st][1]}</Badge>}>
      <ul className="divide-y divide-slate-100 text-sm">
        {items.map((i, k) => (
          <li key={k} className="flex justify-between py-2">
            <span>{i.label} <span className="text-slate-400">× {i.qty}</span></span>
            <span>{money(i.qty * i.price)}</span>
          </li>
        ))}
      </ul>
      <div className="flex justify-between pt-3 mt-1 border-t border-slate-200 font-semibold">
        <span>Total</span><span>{money(total)}</span>
      </div>
    </Card>
  );
}
