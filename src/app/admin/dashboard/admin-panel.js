"use client";

import { useState } from "react";
import { Field } from "@/components/field";
import { Protected } from "@/components/protected";
import { SortingForm } from "@/components/sorting-form";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { CANCELLABLE, STATUSES, statusLabel } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";
import { useCategories } from "@/lib/use-categories";
import { Operators } from "./operators";

function ScheduleForm({ request, operators, run }) {
  if (!operators.length) return <p className="text-muted-foreground">Create an operator below to assign this request.</p>;
  return (
    <form className="flex flex-wrap items-end gap-2" onSubmit={(e) => {
      e.preventDefault();
      const operatorId = new FormData(e.currentTarget).get("operatorId");
      run(`/admin/requests/${request._id}`, { method: "PATCH", body: { status: "SCHEDULED", operatorId } });
    }}>
      <Field label="Operator" name="operatorId" as="select" required>
        {operators.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
      </Field>
      <Button type="submit">Assign and schedule</Button>
    </form>
  );
}

function Content() {
  const requests = useApiData("/admin/requests");
  const reports = useApiData("/admin/reports");
  const { nameOf } = useCategories();
  const operators = useApiData("/admin/operators");
  const [filter, setFilter] = useState("");
  const list = requests.items || [];
  const shown = list.filter((r) => !filter || r.status === filter);
  const totals = {};
  for (const s of list.flatMap((r) => r.sorting)) {
    totals[s.category] ??= { recycled: 0, disposed: 0 };
    totals[s.category].recycled += s.recycledKg;
    totals[s.category].disposed += s.disposedKg;
  }
  const count = (status) => list.filter((r) => r.status === status).length;

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <h1 className="text-2xl font-bold">Admin panel</h1>
      {(requests.error || reports.error) && <p role="alert" className="text-destructive">{requests.error || reports.error}</p>}

      <div className="grid gap-4 sm:grid-cols-4">
        {["REQUESTED", "SCHEDULED", "COLLECTED", "SORTED"].map((s) => (
          <div key={s} className="rounded-xl border p-4">
            <p className="text-2xl font-bold text-primary">{count(s)}</p>
            <p className="text-sm capitalize text-muted-foreground">{statusLabel(s)}</p>
          </div>
        ))}
      </div>

      <section>
        <div className="mb-3 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-lg font-semibold">Collection requests</h2>
          <Field label="Status" as="select" value={filter} onChange={(e) => setFilter(e.target.value)}>
            <option value="">all</option>
            {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
          </Field>
        </div>
        {requests.items && !shown.length && <p className="text-muted-foreground">Nothing here.</p>}
        <ul className="space-y-3">
          {shown.map((r) => {
            const update = (status) => requests.run(`/admin/requests/${r._id}`, { method: "PATCH", body: { status } });
            return (
              <li key={r._id} className="space-y-2 rounded-xl border p-4 text-sm">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <strong>{r.requestNumber} · {r.userName}</strong>
                  <StatusBadge status={r.status} />
                </div>
                <p>{r.categories.map(nameOf).join(", ")} · about {r.estimatedKg} kg</p>
                <p className="text-muted-foreground">{r.pickupDate} · {r.timeSlot} · {r.address}, {r.area} · {r.phone}</p>
                {r.instructions && <p className="text-muted-foreground">Note: {r.instructions}</p>}
                {r.collector && <p>Operator: {r.collector}</p>}
                {r.status === "REQUESTED" && <Button onClick={() => update("APPROVED")}>Approve</Button>}
                {r.status === "APPROVED" && <ScheduleForm request={r} operators={operators.items || []} run={requests.run} />}
                {r.status === "COLLECTED" && <SortingForm request={r}
                    onSave={(items) => requests.run(`/admin/requests/${r._id}/sorting`, { method: "POST", body: { items } })} />}
                {CANCELLABLE.includes(r.status) && (
                  <Button variant="outline" size="sm" onClick={() => update("CANCELLED")}>Cancel request</Button>
                )}
              </li>
            );
          })}
        </ul>
      </section>

      <Operators store={operators} />

      <section>
        <h2 className="mb-3 text-lg font-semibold">Recycling summary</h2>
        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-left text-sm">
            <thead className="bg-muted"><tr><th className="p-3">Category</th><th className="p-3">Recycled kg</th><th className="p-3">Disposed kg</th></tr></thead>
            <tbody>
              {Object.entries(totals).map(([slug, t]) => (
                <tr key={slug} className="border-t">
                  <td className="p-3">{nameOf(slug)}</td><td className="p-3">{t.recycled.toFixed(1)}</td><td className="p-3">{t.disposed.toFixed(1)}</td>
                </tr>
              ))}
              {!Object.keys(totals).length && <tr><td className="p-3 text-muted-foreground" colSpan={3}>No sorted waste yet.</td></tr>}
            </tbody>
          </table>
        </div>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Dumping reports</h2>
        {reports.items?.length === 0 && <p className="text-muted-foreground">No reports.</p>}
        <ul className="space-y-3">
          {reports.items?.map((r) => (
            <li key={r._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-4 text-sm">
              <div><strong>{r.location}</strong><p className="text-muted-foreground">{r.description} (by {r.userName})</p></div>
              {r.status === "open"
                ? <Button variant="outline" onClick={() => reports.run(`/admin/reports/${r._id}`, { method: "PATCH" })}>Mark resolved</Button>
                : <StatusBadge status={r.status} />}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function AdminPanel() {
  return <Protected role="admin">{() => <Content />}</Protected>;
}
