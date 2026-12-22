"use client";

import { confirmAction } from "@/lib/confirm";
import Image from "next/image";
import { useParams, useRouter } from "next/navigation";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { RecyclingList } from "@/components/recycling-list";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { CANCELLABLE as OPEN, date, SLOT_LABELS, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

export function RequestDetails() {
  const { id } = useParams();
  const router = useRouter();
  const path = `/admin/requests/${encodeURIComponent(id)}`;
  const store = useApiData(path);
  const operators = useApiData("/admin/operators");
  const r = store.items;
  if (!r) return <DataState store={store} />;
  const active = (operators.items || []).filter((o) => o.active);

  function send(event, action) {
    event.preventDefault();
    store.run(`${path}/${action}`, { method: "PATCH", body: Object.fromEntries(new FormData(event.currentTarget)) });
  }
  async function remove() {
    if (!(await confirmAction("Delete this request permanently?", "Delete"))) return;
    try {
      await api(path, { method: "DELETE" });
      router.push("/admin/requests");
    } catch (err) {
      window.alert(err.message);
    }
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{r.requestNumber}</h1>
        <StatusBadge status={r.status} />
        <StatusBadge status={r.paymentStatus} />
      </div>
      {store.error && <p role="alert" className="text-sm text-destructive">{store.error}</p>}
      <section className="grid gap-4 rounded-xl border p-4 text-sm sm:grid-cols-2">
        <div>
          <h2 className="font-semibold">Customer</h2>
          <p>{r.userName}</p><p>{r.phone}</p><p className="break-all">{r.userEmail}</p>
        </div>
        <div>
          <h2 className="font-semibold">Pickup</h2>
          <p>{r.address}, {r.area}</p>
          <p>Preferred: {date(r.pickupDate)}, {SLOT_LABELS[r.timeSlot]}</p>
          {r.scheduledDate && <p>Scheduled: {date(r.scheduledDate)}, {SLOT_LABELS[r.scheduledSlot]}</p>}
          <p>Operator: {r.collector || "Not assigned"}</p>
          <p>Instructions: {r.instructions || "—"}</p>
        </div>
      </section>
      <ul className="space-y-2 text-sm">
        {r.items.map((i) => (
          <li key={i.category} className="rounded-lg border p-3">
            <strong>{i.name}</strong> · estimated {i.estimatedKg} kg{i.actualKg != null && `, actual ${i.actualKg} kg`} · {taka(i.unitPrice)}/kg
            {i.description && <p className="text-muted-foreground">{i.description}</p>}
            {i.image && <Image src={i.image} alt={`${i.name} photo`} width={160} height={120} unoptimized className="mt-1 rounded" />}
          </li>
        ))}
      </ul>
      <p className="text-sm font-medium">Estimated fee {taka(r.estimatedFee)}{r.finalFee != null && ` · final fee ${taka(r.finalFee)}`}</p>
      {r.rejectionReason && <p className="text-sm text-destructive">Rejected: {r.rejectionReason}</p>}
      {r.proofImage && <Image src={r.proofImage} alt="Collection proof" width={240} height={180} unoptimized className="rounded-lg" />}
      {r.recycling?.length > 0 && <RecyclingList entries={r.recycling} />}

      {OPEN.includes(r.status) && (
        <div className="grid gap-4 md:grid-cols-2">
          <form onSubmit={(e) => send(e, "approve")} className="space-y-3 rounded-xl border p-4">
            <h2 className="font-semibold">{r.status === "REQUESTED" ? "Approve and assign operator" : "Reassign operator"}</h2>
            <Field label="Operator" name="operatorId" as="select" required>
              <option value="">Select an operator</option>
              {active.map((o) => <option key={o.id} value={o.id}>{o.name}</option>)}
            </Field>
            <Button type="submit">{r.status === "REQUESTED" ? "Approve" : "Reassign"}</Button>
          </form>
          <form onSubmit={(e) => send(e, "reject")} className="space-y-3 rounded-xl border p-4">
            <h2 className="font-semibold">Reject request</h2>
            <Field label="Reason" name="reason" required maxLength={500} />
            <Button type="submit" variant="outline">Reject</Button>
          </form>
        </div>
      )}
      {OPEN.includes(r.status) && (
        <Button variant="outline" onClick={async () => {
          if (await confirmAction("Cancel this request?", "Cancel request")) store.run(`${path}/cancel`, { method: "PATCH" });
        }}>Cancel request</Button>
      )}
      {r.finalFee == null && r.paymentStatus !== "PAID" && (
        <Button variant="ghost" className="text-destructive" onClick={remove}>Delete request</Button>
      )}
    </>
  );
}
