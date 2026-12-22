"use client";

import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { RecyclingList } from "@/components/recycling-list";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useApiData } from "@/lib/use-api-data";

function EntryForm({ entry, centers, onSave }) {
  function submit(event) {
    event.preventDefault();
    onSave({ category: entry.category, ...Object.fromEntries(new FormData(event.currentTarget)) });
  }
  return (
    <form onSubmit={submit} className="grid gap-3 rounded-lg border p-3 text-sm sm:grid-cols-2">
      <div className="flex justify-between gap-2 sm:col-span-2">
        <strong>{entry.name}: collected {entry.actualKg} kg</strong><StatusBadge status={entry.status} />
      </div>
      <Field label="Recyclable weight (kg)" name="recyclableKg" type="number" min="0" max={entry.actualKg} step="0.01" required />
      <Field label="Non-recyclable weight (kg)" name="nonRecyclableKg" type="number" min="0" max={entry.actualKg} step="0.01" required />
      <Field label="Recycling center (optional)" name="centerId" as="select">
        <option value="">None</option>
        {centers.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
      </Field>
      <Field label="Processing notes" name="notes" maxLength={500} />
      <div><Button type="submit">Mark processed</Button></div>
    </form>
  );
}

export function Recycling() {
  const requests = useApiData("/operator/requests");
  const centers = useApiData("/operator/centers");
  const paid = (requests.items || []).filter((r) => r.status === "PAID");
  const done = (requests.items || []).filter((r) => r.status === "COMPLETED");
  const save = (id, body) => requests.run(`/operator/requests/${id}/recycling`, { method: "PATCH", body });

  return (
    <>
      <h1 className="text-2xl font-bold">Waste sorting and recycling</h1>
      <DataState store={requests} />
      {requests.items && !paid.length && <p className="text-sm text-muted-foreground">No paid requests are waiting to be processed.</p>}
      {paid.map((r) => (
        <section key={r._id} className="space-y-3 rounded-xl border p-4">
          <h2 className="font-semibold">{r.requestNumber} · {r.userName}</h2>
          {r.recycling.filter((e) => e.status === "PENDING").map((e) => (
            <EntryForm key={e.category} entry={e} centers={centers.items || []} onSave={(body) => save(r._id, body)} />
          ))}
          <RecyclingList entries={r.recycling.filter((e) => e.status === "PROCESSED")} />
          <Button disabled={r.recycling.some((e) => e.status !== "PROCESSED")}
            onClick={() => requests.run(`/operator/requests/${r._id}/complete`, { method: "PATCH" })}>
            Mark request completed
          </Button>
        </section>
      ))}
      {done.length > 0 && (
        <section className="space-y-3">
          <h2 className="font-semibold">Completed</h2>
          {done.map((r) => (
            <details key={r._id} className="rounded-xl border p-3">
              <summary className="cursor-pointer text-sm font-medium">{r.requestNumber} · {r.userName}</summary>
              <div className="mt-3"><RecyclingList entries={r.recycling} /></div>
            </details>
          ))}
        </section>
      )}
    </>
  );
}
