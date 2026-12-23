"use client";

import Link from "next/link";
import { CalendarCheck, CheckCircle2, Clock, Files, Scale, Wallet } from "lucide-react";
import { DataState } from "@/components/data-state";
import { RequestsTable } from "@/components/requests-table";
import { StatCard } from "@/components/stat-card";
import { StatusBadge } from "@/components/status-badge";
import { buttonVariants } from "@/components/ui/button";
import { STATUSES, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

export function Overview() {
  // Both endpoints return only the signed-in customer's records.
  const requests = useApiData("/requests");
  const payments = useApiData("/payments");
  const list = requests.items || [];
  const count = (...statuses) => list.filter((r) => statuses.includes(r.status)).length;
  const kg = list.reduce((sum, r) => sum + (r.actualKg || 0), 0);
  const paid = (payments.items || []).filter((p) => p.status === "PAID").reduce((sum, p) => sum + p.amount, 0);

  return (
    <>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">Overview</h1>
        <Link href="/dashboard/request-pickup" className={buttonVariants()}>Request pickup</Link>
      </div>
      <DataState store={requests} />
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard icon={Files} label="Total requests" value={list.length} />
        <StatCard icon={Clock} tone="bg-amber-100 text-amber-700" label="Pending requests" value={count("REQUESTED", "APPROVED")} />
        <StatCard icon={CalendarCheck} tone="bg-blue-100 text-blue-700" label="Scheduled pickups" value={count("SCHEDULED")} />
        <StatCard icon={CheckCircle2} tone="bg-green-100 text-green-700" label="Completed collections" value={count("COLLECTED", "AWAITING_PAYMENT", "PAID", "COMPLETED")} />
        <StatCard icon={Scale} tone="bg-violet-100 text-violet-700" label="Total waste collected" value={`${kg.toFixed(1)} kg`} />
        <StatCard icon={Wallet} tone="bg-teal-100 text-teal-700" label="Total amount paid" value={taka(paid)} />
      </div>
      <section>
        <h2 className="mb-3 font-semibold">Request status overview</h2>
        <ul className="flex flex-wrap gap-3">
          {STATUSES.map((s) => (
            <li key={s} className="flex items-center gap-2 rounded-lg border px-3 py-2 text-sm">
              <StatusBadge status={s} /><strong>{count(s)}</strong>
            </li>
          ))}
        </ul>
      </section>
      <section>
        <h2 className="mb-3 font-semibold">Recent requests</h2>
        {requests.items && !list.length
          ? <p className="text-sm text-muted-foreground">No requests yet.</p>
          : <RequestsTable requests={list.slice(0, 5)} />}
      </section>
    </>
  );
}
