import { StatusBadge } from "@/components/status-badge";

export function RecyclingList({ entries }) {
  return (
    <ul className="space-y-2 text-sm">
      {entries.map((e) => (
        <li key={e.category} className="rounded-lg border p-3">
          <div className="flex justify-between gap-2"><strong>{e.name}</strong><StatusBadge status={e.status} /></div>
          <p className="text-muted-foreground">
            Collected {e.actualKg} kg
            {e.status === "PROCESSED" && ` · recyclable ${e.recyclableKg} kg · non-recyclable ${e.nonRecyclableKg} kg`}
          </p>
          {e.centerName && <p>Center: {e.centerName}</p>}
          {e.notes && <p>Notes: {e.notes}</p>}
        </li>
      ))}
    </ul>
  );
}
