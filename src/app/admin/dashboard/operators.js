"use client";

import { useState } from "react";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";

export function Operators({ store }) {
  const [message, setMessage] = useState({ text: "", ok: false });
  const [busy, setBusy] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    setMessage({ text: "", ok: false });
    try {
      const res = await fetch("/api/operators", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(new FormData(form))),
      });
      const result = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(result.error || "Could not create the operator.");
      form.reset();
      setMessage({ text: "Operator account created.", ok: true });
      await store.reload();
    } catch (err) {
      setMessage({ text: err.message, ok: false });
    }
    setBusy(false);
  }

  return (
    <section>
      <h2 className="mb-3 text-lg font-semibold">Operators</h2>
      <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required />
        <Field label="Email address" name="email" type="email" required />
        <Field label="Phone number" name="phone" type="tel" required />
        <Field label="Temporary password" name="password" type="password" minLength={8} required autoComplete="new-password" />
        <div className="space-y-2 sm:col-span-2">
          {message.text && (
            <p role="status" className={`text-sm ${message.ok ? "text-primary" : "text-destructive"}`}>{message.text}</p>
          )}
          <Button type="submit" disabled={busy}>Create operator</Button>
        </div>
      </form>
      <ul className="mt-3 space-y-1 text-sm text-muted-foreground">
        {store.items?.map((o) => <li key={o.id}>{o.name} · {o.email} · {o.phone}</li>)}
      </ul>
    </section>
  );
}
