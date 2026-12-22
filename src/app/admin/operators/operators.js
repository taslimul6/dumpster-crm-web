"use client";

import { usePages } from "@/components/use-pages";
import { confirmAction } from "@/lib/confirm";
import { useState } from "react";
import Link from "next/link";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Message, useCrud } from "@/components/use-crud";

export function Operators() {
  const store = useCrud("/admin/operators");
  const [created, setCreated] = useState({ text: "", ok: true });
  const [busy, setBusy] = useState(false);

  // Accounts are created by the web app so Better Auth stores the password securely.
  async function create(event) {
    event.preventDefault();
    const form = event.currentTarget;
    setBusy(true);
    const res = await fetch("/api/operators", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(new FormData(form))),
    }).catch(() => null);
    const result = await res?.json().catch(() => ({}));
    if (res?.ok) {
      form.reset();
      setCreated({ text: "Operator account created.", ok: true });
      await store.reload();
    } else {
      setCreated({ text: result?.error || "Could not create the operator.", ok: false });
    }
    setBusy(false);
  }

  const paged = usePages(store.items, (o) => `${o.name} ${o.email} ${o.phone}`);

  return (
    <>
      <h1 className="text-2xl font-bold">Operators</h1>
      <form onSubmit={create} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
        <h2 className="font-semibold sm:col-span-2">New operator</h2>
        <Field label="Full name" name="name" required />
        <Field label="Email" name="email" type="email" required autoComplete="off" />
        <Field label="Phone number" name="phone" type="tel" required />
        <Field label="Temporary password" name="password" type="password" minLength={8} required autoComplete="new-password" />
        <div className="space-y-2 sm:col-span-2">
          <Message message={created} />
          <Button type="submit" disabled={busy}>Create operator</Button>
        </div>
      </form>
      <Message message={store.message} />
      {paged.search}
      <DataState store={store} />
      <ul className="space-y-2">
        {paged.rows.map((o) => (
          <li key={o.id} className="flex flex-wrap items-center gap-3 rounded-xl border p-3 text-sm">
            <div className="flex-1">
              <Link href={`/admin/operators/${o.id}`} className="font-semibold text-primary underline">{o.name}</Link>
              <p className="text-muted-foreground">{o.email} · {o.phone}</p>
            </div>
            <StatusBadge status={o.active ? "ACTIVE" : "INACTIVE"} />
            <Button size="sm" variant="outline" onClick={() => store.send(`/admin/operators/${o.id}`, "PATCH", { active: !o.active }, "Operator updated.")}>
              {o.active ? "Deactivate" : "Activate"}
            </Button>
            <Button size="sm" variant="ghost" className="text-destructive" onClick={async () => {
              if (await confirmAction(`Delete ${o.name}? An operator with records will only be deactivated.`, "Delete")) store.send(`/admin/operators/${o.id}`, "DELETE");
            }}>Delete</Button>
          </li>
        ))}
      </ul>
      {paged.pager}
    </>
  );
}
