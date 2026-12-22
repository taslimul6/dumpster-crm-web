"use client";

import { useEffect, useState } from "react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

// Live totals from the API. Renders nothing if the API is unavailable.
export function ImpactStats() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    fetch(`${API_URL}/api/stats`)
      .then((res) => (res.ok ? res.json() : null))
      .then(setStats)
      .catch(() => {});
  }, []);

  if (!stats) return <p className="text-center text-muted-foreground">Totals are not available right now.</p>;
  const sum = (key) => Math.round(stats.byCategory.reduce((total, c) => total + c[key], 0));
  const items = [
    ["Pickup requests", stats.totalRequests],
    ["Kg recycled", sum("recycledKg")],
    ["Kg safely disposed", sum("disposedKg")],
  ];
  return (
    <section className="grid gap-4 text-center sm:grid-cols-3">
      {items.map(([label, value]) => (
        <div key={label}>
          <p className="text-3xl font-bold text-primary">{value.toLocaleString("en-US")}</p>
          <p className="text-sm text-muted-foreground">{label}</p>
        </div>
      ))}
    </section>
  );
}
