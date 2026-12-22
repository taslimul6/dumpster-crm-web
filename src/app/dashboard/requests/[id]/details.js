"use client";

import { useState } from "react";
import Image from "next/image";
import { useParams } from "next/navigation";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { CANCELLABLE, date, SLOT_LABELS, statusLabel, STATUSES, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";
import { useCategories } from "@/lib/use-categories";

const FLOW = STATUSES.filter((s) => s !== "CANCELLED");

function Timeline({ request }) {
  const reached = new Map(request.history.map((h) => [h.status, h.at]));
  const steps = request.status === "CANCELLED" ? [...FLOW.filter((s) => reached.has(s)), "CANCELLED"] : FLOW;
  return (
    <ol className="space-y-0 border-l-2 pl-4">
      {steps.map((s) => (
        <li key={s} className="relative pb-4 last:pb-0">
          <span className={`absolute -left-[23px] top-1 size-3 rounded-full ${reached.has(s) ? "bg-primary" : "bg-border"}`} />
          <p className={`capitalize ${reached.has(s) ? "font-medium" : "text-muted-foreground"}`}>{statusLabel(s)}</p>
          {reached.has(s) && <p className="text-xs text-muted-foreground">{new Date(reached.get(s)).toLocaleString("en-GB")}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Details() {
  const { id } = useParams();
  const store = useApiData(`/requests/${encodeURIComponent(id)}`);
  const { nameOf } = useCategories();
  const [method, setMethod] = useState("Cash");
  const r = store.items;
  if (!r) return <DataState store={store} />;

  const rows = [
    ["Request number", r.requestNumber],
    ["Pickup address", `${r.address}, ${r.area}`],
    [r.collector ? "Scheduled pickup date" : "Preferred pickup date", `${date(r.pickupDate)}, ${SLOT_LABELS[r.timeSlot]}`],
    ["Assigned operator", r.collector ? `${r.collector}${r.collectorPhone ? ` (${r.collectorPhone})` : ""}` : "Not assigned yet"],
    ["Estimated weight", `${r.estimatedKg} kg`],
    ["Actual collected weight", r.actualKg != null ? `${r.actualKg} kg` : "Not collected yet"],
    ["Estimated collection fee", taka(r.estimatedFee)],
    ["Final collection fee", r.finalFee != null ? taka(r.finalFee) : "After collection"],
    ["Collection notes", r.collectionNotes || "—"],
  ];

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{r.requestNumber}</h1>
        <span className="text-sm">Collection: <StatusBadge status={r.status} /></span>
        <span className="text-sm">Payment: <StatusBadge status={r.paymentStatus} /></span>
      </div>
      {store.error && <p role="alert" className="text-sm text-destructive">{store.error}</p>}
      <div className="grid gap-6 xl:grid-cols-[1fr_220px]">
        <div className="space-y-6">
          <dl className="grid gap-3 rounded-xl border p-4 text-sm sm:grid-cols-2">
            {rows.map(([k, v]) => <div key={k}><dt className="text-muted-foreground">{k}</dt><dd className="font-medium">{v}</dd></div>)}
          </dl>
          <section className="space-y-2">
            <h2 className="font-semibold">Waste categories</h2>
            {r.items.map((i) => (
              <div key={i.category} className="rounded-xl border p-3 text-sm">
                <p className="font-medium">{i.name} · {taka(i.unitPrice)}/kg</p>
                <p className="text-muted-foreground">Estimated {i.estimatedKg} kg{i.actualKg != null && `, actual ${i.actualKg} kg`}</p>
                {i.description && <p>{i.description}</p>}
                {i.image && <Image src={i.image} alt={`${i.name} photo`} width={200} height={150} unoptimized className="mt-2 rounded-lg" />}
              </div>
            ))}
          </section>
          <section>
            <h2 className="mb-2 font-semibold">Recycling summary</h2>
            {r.sorting.length ? (
              <ul className="space-y-1 text-sm">
                {r.sorting.map((s) => <li key={s.category}>{nameOf(s.category)}: {s.recycledKg} kg recycled, {s.disposedKg} kg disposed</li>)}
                <li className="font-medium text-primary">You earned {r.points} points.</li>
              </ul>
            ) : <p className="text-sm text-muted-foreground">Available after your waste is sorted.</p>}
          </section>
          {r.finalFee != null && r.paymentStatus === "UNPAID" && (
            <section className="space-y-3 rounded-xl border p-4">
              <h2 className="font-semibold">Pay {taka(r.finalFee)}</h2>
              <p className="text-sm text-muted-foreground">Demo payment: no real money is charged.</p>
              <Field label="Payment method" as="select" value={method} onChange={(e) => setMethod(e.target.value)}>
                {["Cash", "bKash (demo)", "Card (demo)"].map((m) => <option key={m}>{m}</option>)}
              </Field>
              <Button onClick={() => store.run("/payments", { method: "POST", body: { requestId: r._id, method } })}>Pay now</Button>
            </section>
          )}
          {CANCELLABLE.includes(r.status) && (
            <Button variant="outline" onClick={() => {
              if (window.confirm("Cancel this request?")) store.run(`/requests/${r._id}/cancel`, { method: "PATCH" });
            }}>Cancel request</Button>
          )}
        </div>
        <section>
          <h2 className="mb-3 font-semibold">Status timeline</h2>
          <Timeline request={r} />
        </section>
      </div>
    </>
  );
}
