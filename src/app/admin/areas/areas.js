"use client";

import { usePages } from "@/components/use-pages";
import { confirmAction } from "@/lib/confirm";
import { useState } from "react";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Message, useCrud } from "@/components/use-crud";

export function Areas() {
  const store = useCrud("/admin/areas");
  const [editing, setEditing] = useState(null);
  const values = (a) => ({ name: a.name, city: a.city, description: a.description, active: a.active });

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    const body = { ...Object.fromEntries(data), active: data.has("active") };
    const ok = editing
      ? await store.send(`/admin/areas/${editing._id}`, "PATCH", body, "Area updated.")
      : await store.send("/admin/areas", "POST", body, "Area created.");
    if (ok) {
      form.reset();
      setEditing(null);
    }
  }

  const paged = usePages(store.items, (a) => `${a.name} ${a.city}`);

  return (
    <>
      <h1 className="text-2xl font-bold">Collection areas</h1>
      <form key={editing?._id || "new"} onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
        <Field label="Area name" name="name" required maxLength={80} defaultValue={editing?.name} />
        <Field label="City or district" name="city" required maxLength={80} defaultValue={editing?.city} />
        <Field label="Short description" name="description" maxLength={300} defaultValue={editing?.description} className="sm:col-span-2" />
        <label className="flex items-center gap-2 text-sm font-medium">
          <input type="checkbox" name="active" defaultChecked={editing ? editing.active : true} className="accent-primary" />Active
        </label>
        <div className="flex gap-2 sm:col-span-2">
          <Button type="submit">{editing ? "Save changes" : "Create area"}</Button>
          {editing && <Button type="button" variant="outline" onClick={() => setEditing(null)}>Cancel</Button>}
        </div>
      </form>
      <Message message={store.message} />
      {paged.search}
      <DataState store={store} />
      <ul className="space-y-2">
        {paged.rows.map((a) => (
          <li key={a._id} className="flex flex-wrap items-center gap-3 rounded-xl border p-3 text-sm">
            <div className="flex-1">
              <p className="font-semibold">{a.name}, {a.city}</p>
              <p className="text-muted-foreground">{a.description}</p>
            </div>
            <StatusBadge status={a.active ? "ACTIVE" : "INACTIVE"} />
            <Button size="sm" variant="outline" onClick={() => store.send(`/admin/areas/${a._id}`, "PATCH", { ...values(a), active: !a.active }, "Area updated.")}>
              {a.active ? "Deactivate" : "Activate"}
            </Button>
            <Button size="sm" variant="outline" onClick={() => setEditing(a)}>Edit</Button>
            <Button size="sm" variant="ghost" className="text-destructive" onClick={async () => {
              if (await confirmAction(`Delete ${a.name}?`, "Delete")) store.send(`/admin/areas/${a._id}`, "DELETE");
            }}>Delete</Button>
          </li>
        ))}
      </ul>
      {paged.pager}
    </>
  );
}
