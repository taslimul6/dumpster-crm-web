"use client";

import { usePages } from "@/components/use-pages";
import { confirmAction } from "@/lib/confirm";
import { useState } from "react";
import Image from "next/image";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Message, useCrud } from "@/components/use-crud";
import { shrinkImage } from "@/lib/image";
import { taka } from "@/lib/status";

function CategoryForm({ category, onSave, onCancel }) {
  const [image, setImage] = useState("");
  const [problem, setProblem] = useState("");

  async function choose(file) {
    setProblem("");
    try {
      setImage(file ? await shrinkImage(file) : "");
    } catch (err) {
      setProblem(err.message);
    }
  }
  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    if (await onSave({ ...Object.fromEntries(data), active: data.has("active"), image })) {
      form.reset();
      setImage("");
    }
  }

  return (
    <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
      <h2 className="font-semibold sm:col-span-2">{category ? `Edit ${category.name}` : "New category"}</h2>
      <Field label="Category name" name="name" required maxLength={60} defaultValue={category?.name} />
      <Field label="Price per kg (৳)" name="pricePerKg" type="number" min="0" step="0.01" required defaultValue={category?.pricePerKg} />
      <Field label="Description" name="description" required maxLength={300} defaultValue={category?.description} className="sm:col-span-2" />
      <Field label="Accepted examples (comma separated)" name="examples" defaultValue={category?.examples?.join(", ")} />
      <Field label="Reward points per recycled kg" name="points" type="number" min="0" defaultValue={category?.points ?? 0} />
      <Field label={category ? "New image (optional)" : "Category image"} type="file" accept="image/jpeg,image/png,image/webp" required={!category && !image}
        onChange={(e) => choose(e.target.files[0])} />
      <label className="flex items-center gap-2 text-sm font-medium">
        <input type="checkbox" name="active" defaultChecked={category ? category.active : true} className="accent-primary" />Active
      </label>
      {problem && <p role="alert" className="text-sm text-destructive sm:col-span-2">{problem}</p>}
      <div className="flex gap-2 sm:col-span-2">
        <Button type="submit">{category ? "Save changes" : "Create category"}</Button>
        {category && <Button type="button" variant="outline" onClick={onCancel}>Cancel</Button>}
      </div>
    </form>
  );
}

export function Categories() {
  const store = useCrud("/admin/categories");
  const [editing, setEditing] = useState(null);

  async function save(body) {
    const ok = editing
      ? await store.send(`/admin/categories/${editing._id}`, "PATCH", body, "Category updated.")
      : await store.send("/admin/categories", "POST", body, "Category created.");
    if (ok) setEditing(null);
    return ok;
  }

  const paged = usePages(store.items, (c) => c.name);

  return (
    <>
      <h1 className="text-2xl font-bold">Waste categories</h1>
      <CategoryForm key={editing?._id || "new"} category={editing} onSave={save} onCancel={() => setEditing(null)} />
      <Message message={store.message} />
      {paged.search}
      <DataState store={store} />
      <ul className="space-y-2">
        {paged.rows.map((c) => (
          <li key={c._id} className="rounded-xl border p-3 text-sm">
            <div className="flex flex-wrap items-center gap-3">
              <Image src={c.image} alt="" width={80} height={50} unoptimized className="aspect-[8/5] w-20 rounded object-cover" />
              <div className="flex-1">
                <p className="font-semibold">{c.name} · {taka(c.pricePerKg)}/kg</p>
              </div>
              <StatusBadge status={c.active ? "ACTIVE" : "INACTIVE"} />
              <Button size="sm" variant="outline" onClick={() => { setEditing(c); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Edit</Button>
              <Button size="sm" variant="ghost" className="text-destructive" onClick={async () => {
                if (await confirmAction(`Delete ${c.name}? A category already in use will only be deactivated.`, "Delete")) store.send(`/admin/categories/${c._id}`, "DELETE");
              }}>Delete</Button>
            </div>
            <details className="mt-2">
              <summary className="cursor-pointer text-muted-foreground">View details</summary>
              <p className="mt-1">{c.description}</p>
              <p>Accepted: {c.examples?.join(", ") || "—"}</p>
              <p>Reward points: {c.points || 0}</p>
            </details>
          </li>
        ))}
      </ul>
      {paged.pager}
    </>
  );
}
