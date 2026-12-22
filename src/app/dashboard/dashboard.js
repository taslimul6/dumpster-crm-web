"use client";

import { useState } from "react";
import { Field } from "@/components/field";
import { Protected } from "@/components/protected";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useApiData } from "@/lib/use-api-data";
import { useCategories } from "@/lib/use-categories";

function Content({ user }) {
  const requests = useApiData("/requests");
  const reports = useApiData("/reports");
  const { categories, nameOf } = useCategories();
  const [busy, setBusy] = useState(false);
  const [saved, setSaved] = useState("");
  const list = requests.items || [];
  const points = list.reduce((sum, r) => sum + r.points, 0);
  const recycled = list.flatMap((r) => r.sorting).reduce((sum, s) => sum + s.recycledKg, 0);

  async function submit(event, store, path, message) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = Object.fromEntries(data);
    if (data.has("categories")) body.categories = data.getAll("categories");
    setBusy(true);
    setSaved("");
    if (await store.run(path, { method: "POST", body })) {
      form.reset();
      setSaved(message);
    }
    setBusy(false);
  }

  return (
    <div className="mx-auto max-w-6xl space-y-10 px-4 py-10">
      <div>
        <h1 className="text-2xl font-bold">Hello, {user.name}</h1>
        <p className="text-sm text-muted-foreground">Customer account</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          {[["Requests", list.length], ["Kg recycled", recycled.toFixed(1)], ["Reward points", points]].map(([label, value]) => (
            <div key={label} className="rounded-xl border p-4">
              <p className="text-2xl font-bold text-primary">{value}</p>
              <p className="text-sm text-muted-foreground">{label}</p>
            </div>
          ))}
        </div>
      </div>

      <p role="status" className="text-sm font-medium text-primary">{saved}</p>

      <section className="grid gap-8 lg:grid-cols-2">
        <form onSubmit={(e) => submit(e, requests, "/requests", "Pickup request sent.")} className="space-y-4 rounded-xl border p-5">
          <h2 className="text-lg font-semibold">Request a pickup</h2>
          <fieldset>
            <legend className="mb-2 text-sm font-medium">Waste categories</legend>
            <div className="grid grid-cols-2 gap-2 text-sm">
              {categories.map((c) => (
                <label key={c.slug} className="flex items-center gap-2">
                  <input type="checkbox" name="categories" value={c.slug} className="accent-primary" />{c.name}
                </label>
              ))}
            </div>
          </fieldset>
          <Field label="Pickup address" name="address" required maxLength={300} />
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Phone" name="phone" type="tel" defaultValue={user.phone || ""} required />
            <Field label="Estimated weight (kg)" name="estimatedKg" type="number" min="0.1" max="10000" step="0.1" required />
            <Field label="Pickup date" name="pickupDate" type="date" min={new Date().toISOString().slice(0, 10)} required />
            <Field label="Time slot" name="timeSlot" as="select" required>
              <option value="morning">Morning (8–12)</option>
              <option value="afternoon">Afternoon (12–4)</option>
              <option value="evening">Evening (4–7)</option>
            </Field>
          </div>
          <Field label="Notes (optional)" name="notes" as="textarea" rows={2} maxLength={500} />
          {requests.error && <p role="alert" className="text-sm text-destructive">{requests.error}</p>}
          <Button type="submit" disabled={busy}>Send request</Button>
        </form>

        <form onSubmit={(e) => submit(e, reports, "/reports", "Report sent. Thank you.")} className="h-fit space-y-4 rounded-xl border p-5">
          <h2 className="text-lg font-semibold">Report illegal dumping</h2>
          <Field label="Location" name="location" required maxLength={300} />
          <Field label="What did you see?" name="description" as="textarea" rows={3} required maxLength={500} />
          {reports.error && <p role="alert" className="text-sm text-destructive">{reports.error}</p>}
          <Button type="submit" variant="outline" disabled={busy}>Send report</Button>
          <ul className="space-y-2 text-sm">
            {reports.items?.map((r) => (
              <li key={r._id} className="flex justify-between gap-3 border-t pt-2">
                <span>{r.location}</span><StatusBadge status={r.status} />
              </li>
            ))}
          </ul>
        </form>
      </section>

      <section>
        <h2 className="mb-3 text-lg font-semibold">My pickup requests</h2>
        {!requests.items && !requests.error && <p className="text-muted-foreground">Loading…</p>}
        {requests.items?.length === 0 && <p className="text-muted-foreground">No requests yet.</p>}
        <ul className="space-y-3">
          {list.map((r) => (
            <li key={r._id} className="rounded-xl border p-4 text-sm">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <strong>{r.categories.map(nameOf).join(", ")}</strong>
                <StatusBadge status={r.status} />
              </div>
              <p className="mt-1 text-muted-foreground">{r.pickupDate} · {r.timeSlot} · about {r.estimatedKg} kg · {r.address}</p>
              {r.collector && <p>Operator: {r.collector}</p>}
              {r.status === "sorted" && <p className="text-primary">Earned {r.points} points</p>}
              {["pending", "scheduled"].includes(r.status) && (
                <Button variant="outline" size="sm" className="mt-2"
                  onClick={() => requests.run(`/requests/${r._id}/cancel`, { method: "PATCH" })}>
                  Cancel
                </Button>
              )}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}

export function Dashboard() {
  return <Protected role="customer">{(user) => <Content user={user} />}</Protected>;
}
