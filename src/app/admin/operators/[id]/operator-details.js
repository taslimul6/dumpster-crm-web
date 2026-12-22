"use client";

import Image from "next/image";
import Link from "next/link";
import { useParams } from "next/navigation";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { Message, useCrud } from "@/components/use-crud";

export function OperatorDetails() {
  const { id } = useParams();
  const path = `/admin/operators/${encodeURIComponent(id)}`;
  const store = useCrud(path);
  const o = store.items;
  if (!o) return <DataState store={store} />;

  function submit(event) {
    event.preventDefault();
    store.send(path, "PATCH", Object.fromEntries(new FormData(event.currentTarget)), "Operator updated.");
  }

  return (
    <>
      <div className="flex flex-wrap items-center gap-3">
        <h1 className="text-2xl font-bold">{o.name}</h1>
        <StatusBadge status={o.active ? "ACTIVE" : "INACTIVE"} />
      </div>
      {o.image && <Image src={o.image} alt={`${o.name} photo`} width={80} height={80} unoptimized className="size-20 rounded-full object-cover" />}
      <p className="text-sm text-muted-foreground">{o.email}</p>
      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label="Assigned requests" value={o.stats.assigned} />
        <StatCard label="Completed" value={o.stats.completed} />
        <StatCard label="Waste collected" value={`${o.stats.collectedKg} kg`} />
      </div>
      <form onSubmit={submit} className="grid gap-3 rounded-xl border p-4 sm:grid-cols-2">
        <Field label="Full name" name="name" required defaultValue={o.name} />
        <Field label="Phone number" name="phone" type="tel" required defaultValue={o.phone} />
        <div className="space-y-2 sm:col-span-2">
          <Message message={store.message} />
          <Button type="submit">Save changes</Button>
        </div>
      </form>
      <section>
        <h2 className="mb-2 font-semibold">Assigned collection requests</h2>
        {!o.requests.length && <p className="text-sm text-muted-foreground">None yet.</p>}
        <ul className="space-y-2 text-sm">
          {o.requests.map((r) => (
            <li key={r._id} className="flex justify-between gap-3 rounded-lg border p-3">
              <Link href={`/admin/requests/${r._id}`} className="text-primary underline">{r.requestNumber}</Link>
              <StatusBadge status={r.status} />
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}
