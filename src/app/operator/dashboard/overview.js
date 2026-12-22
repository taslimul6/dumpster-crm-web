"use client";

import { CalendarCheck, CheckCircle2, ClipboardList, Inbox, Truck } from "lucide-react";
import { BarChart } from "@/components/bar-chart";
import { DataState } from "@/components/data-state";
import { StatCard } from "@/components/stat-card";
import { STATUSES, statusLabel } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

export function Overview() {
  const requests = useApiData("/operator/requests");
  const list = requests.items || [];
  const live = list.filter((r) => !["CANCELLED", "REJECTED"].includes(r.status));
  const count = (...statuses) => list.filter((r) => statuses.includes(r.status)).length;

  const byStatus = STATUSES.map((s) => [statusLabel(s), count(s)]).filter(([, n]) => n);
  const requestsPerCategory = {};
  const kgPerCategory = {};
  for (const item of live.flatMap((r) => r.items)) {
    requestsPerCategory[item.name] = (requestsPerCategory[item.name] || 0) + 1;
    if (item.actualKg != null) kgPerCategory[item.name] = (kgPerCategory[item.name] || 0) + item.actualKg;
  }
  const totalKg = Object.values(kgPerCategory).reduce((sum, kg) => sum + kg, 0);

  return (
    <>
      <h1 className="text-2xl font-bold">Operator overview</h1>
      <DataState store={requests} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={ClipboardList} label="Total assigned requests" value={list.length} />
        <StatCard icon={Inbox} tone="bg-indigo-100 text-indigo-700" label="New assigned requests" value={count("APPROVED")} />
        <StatCard icon={CalendarCheck} tone="bg-blue-100 text-blue-700" label="Scheduled pickups" value={count("SCHEDULED")} />
        <StatCard icon={Truck} tone="bg-violet-100 text-violet-700" label="Collected requests" value={count("COLLECTED", "AWAITING_PAYMENT", "PAID")} />
        <StatCard icon={CheckCircle2} tone="bg-green-100 text-green-700" label="Completed requests" value={count("COMPLETED")} />
      </div>
      <div className="grid gap-4 xl:grid-cols-2">
        <BarChart title="Collection statistics" data={byStatus} />
        <BarChart title="Waste category distribution (requests)" data={Object.entries(requestsPerCategory)} />
        <BarChart title={`Total collected waste: ${totalKg.toFixed(1)} kg`} data={Object.entries(kgPerCategory)} unit=" kg" />
      </div>
    </>
  );
}
