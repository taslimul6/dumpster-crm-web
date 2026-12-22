"use client";

import { Bar, BarChart as Chart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";

// Horizontal bars drawn with Recharts. `data` is [label, value] pairs.
export function BarChart({ title, data, unit = "" }) {
  const rows = data.map(([label, value]) => ({ label, value: Math.round(value * 10) / 10 }));
  return (
    <figure className="min-w-0 rounded-xl border p-4">
      <figcaption className="mb-3 font-semibold">{title}</figcaption>
      {!rows.length ? (
        <p className="text-sm text-muted-foreground">No data yet.</p>
      ) : (
        <ResponsiveContainer width="100%" height={rows.length * 34 + 40}>
          <Chart data={rows} layout="vertical" margin={{ left: 0, right: 12 }}>
            <CartesianGrid horizontal={false} strokeDasharray="3 3" />
            <XAxis type="number" tick={{ fontSize: 12 }} />
            <YAxis type="category" dataKey="label" width={110} tick={{ fontSize: 12 }} />
            <Tooltip formatter={(value) => [`${value}${unit}`, "Value"]} />
            <Bar dataKey="value" fill="var(--primary)" radius={[0, 4, 4, 0]} />
          </Chart>
        </ResponsiveContainer>
      )}
    </figure>
  );
}
