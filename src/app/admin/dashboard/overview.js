"use client";

import { CalendarCheck, CheckCircle2, Clock, Files, Recycle, Scale, Truck, Users, Wallet } from "lucide-react";
import { BarChart } from "@/components/bar-chart";
import { DataState } from "@/components/data-state";
import { StatCard } from "@/components/stat-card";
import { statusLabel, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

const month = (key) => new Date(`${key}-01T00:00:00`).toLocaleDateString("en-GB", { month: "short", year: "numeric" });

export function Overview() {
  const store = useApiData("/admin/overview");
  const data = store.items;
  if (!data) return <DataState store={store} />;
  const t = data.totals;

  return (
    <>
      <h1 className="text-2xl font-bold">Admin overview</h1>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Users} label="Total customers" value={t.customers} />
        <StatCard icon={Truck} tone="bg-indigo-100 text-indigo-700" label="Total operators" value={t.operators} />
        <StatCard icon={Files} label="Total collection requests" value={t.requests} />
        <StatCard icon={Clock} tone="bg-amber-100 text-amber-700" label="Pending requests" value={t.pending} />
        <StatCard icon={CalendarCheck} tone="bg-blue-100 text-blue-700" label="Scheduled pickups" value={t.scheduled} />
        <StatCard icon={CheckCircle2} tone="bg-green-100 text-green-700" label="Completed requests" value={t.completed} />
        <StatCard icon={Scale} tone="bg-violet-100 text-violet-700" label="Total waste collected" value={`${t.collectedKg} kg`} />
        <StatCard icon={Recycle} tone="bg-lime-100 text-lime-700" label="Total recycled waste" value={`${t.recycledKg} kg`} />
        <StatCard icon={Wallet} tone="bg-teal-100 text-teal-700" label="Total revenue" value={taka(t.revenue)} />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <BarChart title="Monthly collection requests" data={data.monthlyRequests.map(([m, v]) => [month(m), v])} />
        <BarChart title="Monthly revenue (৳)" data={data.monthlyRevenue.map(([m, v]) => [month(m), v])} />
        <BarChart title="Waste category distribution" data={data.categories} />
        <BarChart title="Recycled vs non-recycled" data={data.recycling} unit=" kg" />
        <BarChart title="Request status distribution" data={data.statuses.map(([s, v]) => [statusLabel(s), v])} />
        <BarChart title="Collected waste by category" data={data.categoryKg} unit=" kg" />
        <BarChart title="Monthly waste collection" data={data.monthlyKg.map(([m, v]) => [month(m), v])} unit=" kg" />
        <BarChart title="Area-wise collected waste" data={data.areas.map((a) => [a.name, a.kg])} unit=" kg" />
        <BarChart title="Area-wise requests" data={data.areas.map((a) => [a.name, a.requests])} />
        <BarChart title="Recycling center performance (recyclable)" data={data.centers.map((c) => [c.name, c.recyclableKg])} unit=" kg" />
      </div>
      <section className="rounded-xl border p-4 text-sm">
        <h2 className="mb-2 font-semibold">Recycling center details</h2>
        {!data.centers.length && <p className="text-muted-foreground">No data yet.</p>}
        <ul className="space-y-1">
          {data.centers.map((c) => (
            <li key={c.name}><strong>{c.name}</strong>: {c.jobs} processed entries, {c.recyclableKg} kg recyclable, {c.nonRecyclableKg} kg non-recyclable</li>
          ))}
        </ul>
      </section>
    </>
  );
}
