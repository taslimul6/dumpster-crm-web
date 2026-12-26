"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Field } from "@/components/field";
import { Button, buttonVariants } from "@/components/ui/button";
import { api } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { shrinkImage } from "@/lib/image";
import { date, SLOT_LABELS, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";
import { useCategories } from "@/lib/use-categories";

const STEPS = ["Categories", "Quantity", "Pickup", "Review"];

export function RequestForm() {
  const { data: session } = authClient.useSession();
  const { categories } = useCategories();
  const areas = useApiData("/areas");
  const [step, setStep] = useState(0);
  const [items, setItems] = useState({}); // slug -> { estimatedKg, description, image }
  const [info, setInfo] = useState({ address: "", area: "", phone: "", pickupDate: "", timeSlot: "morning", instructions: "" });
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [created, setCreated] = useState(null);

  const selected = categories.filter((c) => items[c.slug]);
  // The server applies the same minimum (server/src/fee.js).
  const fee = Math.max(100, selected.reduce((sum, c) => sum + Number(items[c.slug].estimatedKg || 0) * (c.pricePerKg || 0), 0));
  const details = { ...info, phone: info.phone || session?.user.phone || "", address: info.address || session?.user.address || "" };

  const toggle = (slug) => setItems((all) => {
    const next = { ...all };
    if (next[slug]) delete next[slug];
    else next[slug] = { estimatedKg: "", description: "", image: "" };
    return next;
  });
  const setItem = (slug, patch) => setItems((all) => ({ ...all, [slug]: { ...all[slug], ...patch } }));
  const set = (key) => (e) => setInfo({ ...info, [key]: e.target.value });

  async function choose(slug, file) {
    setError("");
    try {
      setItem(slug, { image: file ? await shrinkImage(file) : "" });
    } catch (err) {
      setError(err.message);
    }
  }

  function next(event) {
    event.preventDefault();
    setError("");
    if (step === 0 && !selected.length) return setError("Select at least one category.");
    if (step < 3) return setStep(step + 1);
    submit();
  }

  async function submit() {
    setBusy(true);
    try {
      const body = { ...details, items: selected.map((c) => ({ category: c.slug, ...items[c.slug] })) };
      setCreated(await api("/requests", { method: "POST", body }));
    } catch (err) {
      setError(err.message);
    }
    setBusy(false);
  }

  if (created) {
    return (
      <div role="status" className="rounded-2xl border bg-primary/5 p-8 text-center">
        <h1 className="text-2xl font-bold">Request submitted</h1>
        <p className="mt-2">Your request number is <strong>{created.requestNumber}</strong>. We will review it shortly.</p>
        <Link href={`/dashboard/requests/${created._id}`} className={buttonVariants({ className: "mt-6" })}>View request</Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Request waste collection</h1>
      <ol className="flex flex-wrap gap-2 text-sm">
        {STEPS.map((label, i) => (
          <li key={label} aria-current={i === step ? "step" : undefined}
            className={`rounded-full px-3 py-1 ${i <= step ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
            {i + 1}. {label}
          </li>
        ))}
      </ol>

      <form onSubmit={next} className="space-y-5 rounded-2xl border p-5">
        {step === 0 && (
          <fieldset className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
            <legend className="mb-3 font-semibold">Select waste categories</legend>
            {categories.map((c) => (
              <label key={c.slug} className={`flex cursor-pointer items-center gap-3 rounded-xl border p-3 text-sm ${items[c.slug] ? "border-primary bg-primary/5" : ""}`}>
                <input type="checkbox" checked={!!items[c.slug]} onChange={() => toggle(c.slug)} className="accent-primary" />
                <Image src={c.image} alt="" width={64} height={40} unoptimized className="aspect-[8/5] w-16 rounded object-cover" />
                <span>{c.name}<span className="block text-muted-foreground">{taka(c.pricePerKg)}/kg</span></span>
              </label>
            ))}
            {!categories.length && <p className="text-sm text-muted-foreground">No categories are available right now.</p>}
          </fieldset>
        )}

        {step === 1 && selected.map((c) => (
          <fieldset key={c.slug} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
            <legend className="px-1 font-semibold">{c.name}</legend>
            <Field label="Estimated weight (kg)" type="number" min="0.1" max="10000" step="0.1" required
              value={items[c.slug].estimatedKg} onChange={(e) => setItem(c.slug, { estimatedKg: e.target.value })} />
            <Field label="Waste image (optional)" type="file" accept="image/jpeg,image/png,image/webp" onChange={(e) => choose(c.slug, e.target.files[0])} />
            <Field label="Description (optional)" maxLength={300} className="sm:col-span-2"
              value={items[c.slug].description} onChange={(e) => setItem(c.slug, { description: e.target.value })} />
            {items[c.slug].image && <Image src={items[c.slug].image} alt={`${c.name} photo`} width={160} height={120} unoptimized className="rounded-lg" />}
          </fieldset>
        ))}

        {step === 2 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Pickup address" required maxLength={300} className="sm:col-span-2" value={details.address} onChange={set("address")} />
            <Field label="City or area" as="select" required value={info.area} onChange={set("area")}>
              <option value="">Choose an area</option>
              {areas.items?.map((a) => <option key={a}>{a}</option>)}
            </Field>
            <Field label="Phone" type="tel" required pattern="\+?[0-9 \-]{7,15}" title="7 to 15 digits" value={details.phone} onChange={set("phone")} />
            <Field label="Preferred pickup date" type="date" required min={new Date().toISOString().slice(0, 10)}
              value={info.pickupDate} onChange={set("pickupDate")} />
            <Field label="Preferred time slot" as="select" value={info.timeSlot} onChange={set("timeSlot")}>
              {Object.entries(SLOT_LABELS).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </Field>
            <Field label="Additional instructions (optional)" as="textarea" rows={3} maxLength={500} className="sm:col-span-2"
              value={info.instructions} onChange={set("instructions")} />
          </div>
        )}

        {step === 3 && (
          <div className="space-y-4 text-sm">
            <table className="w-full text-left">
              <thead className="bg-muted"><tr>{["Category", "Estimated kg", "Unit price", "Fee"].map((h) => <th key={h} className="p-2">{h}</th>)}</tr></thead>
              <tbody>
                {selected.map((c) => (
                  <tr key={c.slug} className="border-t">
                    <td className="p-2">{c.name}</td>
                    <td className="p-2">{items[c.slug].estimatedKg}</td>
                    <td className="p-2">{taka(c.pricePerKg)}</td>
                    <td className="p-2">{taka(items[c.slug].estimatedKg * (c.pricePerKg || 0))}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="text-lg font-bold">Estimated collection fee: {taka(fee)}</p>
            <p>{details.address}, {info.area}</p>
            <p>{date(info.pickupDate)}, {SLOT_LABELS[info.timeSlot]}</p>
            <p className="text-muted-foreground">The final fee is based on the weight the operator records. The minimum collection fee is {taka(100)}.</p>
          </div>
        )}

        {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
        <div className="flex justify-between">
          <Button type="button" variant="outline" disabled={step === 0 || busy} onClick={() => setStep(step - 1)}>Back</Button>
          <Button type="submit" disabled={busy}>{step < 3 ? "Next" : busy ? "Submitting…" : "Submit request"}</Button>
        </div>
      </form>
    </>
  );
}
