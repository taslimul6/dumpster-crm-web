export function StatCard({ label, value, icon: Icon, tone = "bg-primary/10 text-primary" }) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border bg-card p-4 shadow-sm">
      <div>
        <p className="text-sm text-muted-foreground">{label}</p>
        <p className="mt-1 text-2xl font-bold">{value}</p>
      </div>
      {Icon && (
        <span className={`grid size-11 shrink-0 place-items-center rounded-lg ${tone}`}>
          <Icon className="size-5" aria-hidden />
        </span>
      )}
    </div>
  );
}
