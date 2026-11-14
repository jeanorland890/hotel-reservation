const brands = { visa: "VISA", mastercard: "MC", amex: "AMEX" };

// card: { brand, number, holder, expiry }
export default function PayCard({ card, selected = false, onSelect }) {
  const last4 = card.number.slice(-4);
  return (
    <button
      type="button"
      onClick={() => onSelect?.(card)}
      className={`w-72 text-left rounded-xl p-5 text-white bg-gradient-to-br from-indigo-600 to-slate-800 shadow-lg transition ${selected ? "ring-4 ring-indigo-300" : "hover:scale-[1.02]"}`}
    >
      <div className="flex justify-between items-center">
        <span className="text-xl">💳</span>
        <span className="text-xs font-bold tracking-widest">{brands[card.brand] || "CARTE"}</span>
      </div>
      <p className="mt-6 text-lg tracking-widest">•••• •••• •••• {last4}</p>
      <div className="mt-4 flex justify-between text-xs">
        <span className="uppercase">{card.holder}</span>
        <span>{card.expiry}</span>
      </div>
    </button>
  );
}
