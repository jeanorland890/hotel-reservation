import {
  ResponsiveContainer,
  BarChart,
  Bar,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
} from "recharts";

export default function Chart({
  data = [],
  type = "bar",
  height = 180,
  color = "#4f46e5",
}) {
  return (
    <div style={{ width: "100%", height }}>
      <ResponsiveContainer width="100%" height="100%">
        {type === "bar" ? (
          <BarChart
            data={data}
            margin={{ top: 16, right: 16, left: 16, bottom: 0 }}
          >
            <XAxis
              dataKey="label"
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b" }}
            />
            <YAxis
              dataKey="value"
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b" }}
            />
            <Tooltip
              formatter={(value) => [value, "Valeur"]}
              cursor={{ fill: "rgba(226, 232, 240, 0.3)" }}
            />
            <Bar dataKey="value" fill={color} radius={[4, 4, 0, 0]} />
          </BarChart>
        ) : (
          <LineChart
            data={data}
            margin={{ top: 16, right: 16, left: 16, bottom: 0 }}
          >
            <XAxis
              dataKey="label"
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b" }}
            />
            <YAxis
              dataKey="value"
              axisLine={{ stroke: "#e2e8f0" }}
              tickLine={false}
              tick={{ fontSize: 10, fill: "#64748b" }}
            />
            <Tooltip formatter={(value) => [value, "Valeur"]} />
            <Line
              type="monotone"
              dataKey="value"
              stroke={color}
              strokeWidth={2.5}
              dot={{ r: 4, fill: color, strokeWidth: 0 }}
              activeDot={{ r: 6, fill: color }}
            />
          </LineChart>
        )}
      </ResponsiveContainer>
    </div>
  );
}
