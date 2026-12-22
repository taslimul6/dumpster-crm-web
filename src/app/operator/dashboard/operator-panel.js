"use client";

import { Protected } from "@/components/protected";
import { SortingForm } from "@/components/sorting-form";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useApiData } from "@/lib/use-api-data";
import { useCategories } from "@/lib/use-categories";

function Content({ user }) {
  const requests = useApiData("/operator/requests");
  const { nameOf } = useCategories();

  return (
    <div className="mx-auto max-w-4xl space-y-4 px-4 py-10">
      <h1 className="text-2xl font-bold">Operator dashboard</h1>
      <p className="text-sm text-muted-foreground">{user.name}, these are the collections assigned to you.</p>
      {requests.error && <p role="alert" className="text-destructive">{requests.error}</p>}
      {!requests.items && !requests.error && <p className="text-muted-foreground">Loading…</p>}
      {requests.items?.length === 0 && <p className="text-muted-foreground">Nothing is assigned to you yet.</p>}
      <ul className="space-y-3">
        {requests.items?.map((r) => (
          <li key={r._id} className="space-y-2 rounded-xl border p-4 text-sm">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <strong>{r.userName}</strong>
              <StatusBadge status={r.status} />
            </div>
            <p>{r.categories.map(nameOf).join(", ")} · about {r.estimatedKg} kg</p>
            <p className="text-muted-foreground">{r.pickupDate} · {r.timeSlot} · {r.address} · {r.phone}</p>
            {r.notes && <p className="text-muted-foreground">Note: {r.notes}</p>}
            {r.status === "scheduled" && (
              <Button onClick={() => requests.run(`/operator/requests/${r._id}/collect`, { method: "PATCH" })}>
                Mark collected
              </Button>
            )}
            {r.status === "collected" && (
              <SortingForm request={r}
                onSave={(items) => requests.run(`/operator/requests/${r._id}/sorting`, { method: "POST", body: { items } })} />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function OperatorPanel() {
  return <Protected role="operator">{(user) => <Content user={user} />}</Protected>;
}
