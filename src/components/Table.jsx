import { useState } from "react";

// columns: [{ key, label, sortable?, render?: (row) => node }]
export default function Table({
  columns = [],
  rows = [],
  empty = "Aucune donnée",
}) {
  const [sort, setSort] = useState({ key: null, dir: 1 });
  const data = sort.key
    ? [...rows].sort(
        (a, b) =>
          (a[sort.key] > b[sort.key] ? 1 : a[sort.key] < b[sort.key] ? -1 : 0) *
          sort.dir,
      )
    : rows;
  const toggle = (k) =>
    setSort((s) => ({ key: k, dir: s.key === k ? -s.dir : 1 }));

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-left text-slate-600">
          <tr>
            {columns.map((c) => (
              <th
                key={c.key}
                onClick={() => c.sortable && toggle(c.key)}
                className={`px-4 py-3 font-medium ${c.sortable ? "cursor-pointer select-none" : ""}`}
              >
                {c.label} {sort.key === c.key && (sort.dir === 1 ? "▲" : "▼")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {data.length === 0 && (
            <tr>
              <td
                colSpan={columns.length}
                className="px-4 py-6 text-center text-slate-400"
              >
                {empty}
              </td>
            </tr>
          )}
          {data.map((r, i) => (
            <tr key={r.id ?? i} className="hover:bg-slate-50">
              {columns.map((c) => (
                <td key={c.key} className="px-4 py-3">
                  {c.render ? c.render(r) : r[c.key]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
