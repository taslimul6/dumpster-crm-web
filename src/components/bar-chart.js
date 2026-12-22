// Simple horizontal bars. `data` is [label, value] pairs.
export function BarChart({ title, data, unit = "" }) {
  const max = Math.max(...data.map(([, v]) => v), 1);
  return (
    <figure className="rounded-xl border p-4">
      <figcaption className="mb-3 font-semibold">{title}</figcaption>
      {!data.length && <p className="text-sm text-muted-foreground">No data yet.</p>}
      <ul className="space-y-2 text-sm">
        {data.map(([label, value]) => (
          <li key={label} className="grid grid-cols-[9rem_1fr_4rem] items-center gap-2">
            <span className="truncate capitalize">{label}</span>
            <span className="h-3 rounded-full bg-muted" aria-hidden>
              <span className="block h-full rounded-full bg-primary" style={{ width: `${(value / max) * 100}%` }} />
            </span>
            <span className="text-right tabular-nums">{Math.round(value * 10) / 10}{unit}</span>
          </li>
        ))}
      </ul>
    </figure>
  );
}
