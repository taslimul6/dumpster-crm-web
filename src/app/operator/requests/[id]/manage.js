"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { shrinkImage } from "@/lib/image";
import { date, SLOT_LABELS, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

const today = () => new Date().toLocaleDateString("en-CA"); // local yyyy-mm-dd

function ScheduleForm({ request, onSave }) {
  function submit(event) {
    event.preventDefault();
    onSave(Object.fromEntries(new FormData(event.currentTarget)));
  }
  return (
    <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
      <h2 className="font-semibold sm:col-span-2">Confirm pickup schedule</h2>
      <Field label="Pickup date" name="date" type="date" required min={today()} defaultValue={request.scheduledDate || request.pickupDate} />
      <Field label="Time slot" name="timeSlot" as="select" defaultValue={request.scheduledSlot || request.timeSlot}>
        {Object.entries(SLOT_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
      </Field>
      <div><Button type="submit">Save schedule</Button></div>
    </form>
  );
}

function CollectForm({ request, onSave }) {
  const [proofImage, setProofImage] = useState("");
  const [problem, setProblem] = useState("");

  async function choose(file) {
    setProblem("");
    try {
      setProofImage(file ? await shrinkImage(file) : "");
    } catch (err) {
      setProblem(err.message);
    }
  }
  function submit(event) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const weights = Object.fromEntries(request.items.map((i) => [i.category, data.get(`kg-${i.category}`)]));
    onSave({ weights, notes: data.get("notes"), collectedDate: data.get("collectedDate"), proofImage });
  }

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
      <h2 className="font-semibold sm:col-span-2">Record waste collection</h2>
      {request.items.map((i) => (
        <Field key={i.category} label={`${i.name}: actual weight (kg)`} name={`kg-${i.category}`} type="number" min="0" step="0.01" required />
      ))}
      <Field label="Collection date" name="collectedDate" type="date" required max={today()} defaultValue={today()} />
      <Field label="Proof image (optional)" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => choose(e.target.files[0])} />
      <Field label="Collection notes (optional)" name="notes" as="textarea" rows={2} maxLength={500} className="sm:col-span-2" />
      {problem && <p role="alert" className="text-sm text-destructive sm:col-span-2">{problem}</p>}
      <div><Button type="submit">Save collection</Button></div>
    </form>
  );
}

export function Manage() {
  const { id } = useParams();
  const path = `/operator/requests/${encodeURIComponent(id)}`;
  const store = useApiData(path);
  const r = store.items;
  if (!r) return <DataState store={store} />;
  const patch = (action, body) => store.run(`${path}/${action}`, { method: "PATCH", body });

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{r.requestNumber}</h1>
        <StatusBadge status={r.status} />
      </div>
      {store.error && <p role="alert" className="text-sm text-destructive">{store.error}</p>}

      <section className="grid gap-4 rounded-xl border p-4 text-sm sm:grid-cols-2">
        <div>
          <h2 className="font-semibold">Customer</h2>
          <p>{r.userName}</p>
          <p>{r.phone}</p>
          <p className="break-all">{r.userEmail}</p>
        </div>
        <div>
          <h2 className="font-semibold">Pickup</h2>
          <p>{r.address}, {r.area}</p>
          <p>Preferred: {date(r.pickupDate)}, {SLOT_LABELS[r.timeSlot]}</p>
          {r.scheduledDate && <p>Scheduled: {date(r.scheduledDate)}, {SLOT_LABELS[r.scheduledSlot]}</p>}
          <p>Instructions: {r.instructions || "—"}</p>
        </div>
      </section>

      <table className="stack w-full text-left text-sm">
        <thead className="bg-muted"><tr>{["Category", "Estimated kg", "Actual kg", "Saved price", "Amount"].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
        <tbody>
          {r.items.map((i) => (
            <tr key={i.category} className="border-t align-top">
              <td data-label="Category" className="p-2">
                {i.name}
                {i.description && <p className="text-muted-foreground">{i.description}</p>}
                {i.image && <Image src={i.image} alt={`${i.name} photo`} width={120} height={90} unoptimized className="mt-1 rounded" />}
              </td>
              <td data-label="Estimated kg" className="p-2">{i.estimatedKg}</td>
              <td data-label="Actual kg" className="p-2">{i.actualKg ?? "—"}</td>
              <td data-label="Saved price" className="p-2">{taka(i.unitPrice)}</td>
              <td data-label="Amount" className="p-2">{i.actualKg != null ? taka(i.actualKg * i.unitPrice) : "—"}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {["APPROVED", "SCHEDULED"].includes(r.status) && <ScheduleForm request={r} onSave={(body) => patch("schedule", body)} />}
      {r.status === "SCHEDULED" && <CollectForm request={r} onSave={(body) => patch("collect", body)} />}
      {r.finalFee != null && (
        <section className="space-y-2 rounded-xl border p-4 text-sm">
          <p className="text-lg font-bold">Final fee: {taka(r.finalFee)}</p>
          <p className="text-muted-foreground">Collected on {date(r.collectedDate)}. Calculated from actual weight and saved prices, with a minimum of {taka(100)}.</p>
          {r.collectionNotes && <p>Notes: {r.collectionNotes}</p>}
          {r.proofImage && <Image src={r.proofImage} alt="Collection proof" width={240} height={180} unoptimized className="rounded-lg" />}
          {r.status === "COLLECTED" && <Button onClick={() => patch("confirm-fee")}>Confirm final amount</Button>}
          {r.status === "AWAITING_PAYMENT" && <p>Waiting for the customer to pay.</p>}
          {["PAID", "COMPLETED"].includes(r.status) && (
            <Link href="/operator/recycling" className={buttonVariants({ variant: "outline" })}>Go to recycling</Link>
          )}
        </section>
      )}
    </>
  );
}
