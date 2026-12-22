export function Skeleton({ rows = 4 }) {
  return (
    <div role="status" className="w-full animate-pulse space-y-3">
      <span className="sr-only">Loading…</span>
      {Array.from({ length: rows }, (_, i) => <div key={i} className="h-10 rounded-lg bg-muted" />)}
    </div>
  );
}
