"use client";

import Link from "next/link";
import { DataState } from "@/components/data-state";
import { StatusBadge } from "@/components/status-badge";
import { date } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

export function AssignedList() {
  const requests = useApiData("/operator/requests");
  return (
    <>
      <h1 className="text-2xl font-bold">My assigned requests</h1>
      <DataState store={requests} />
      {requests.items?.length === 0 && <p className="text-sm text-muted-foreground">Nothing is assigned to you yet.</p>}
      {requests.items?.length > 0 && (
        <div className="overflow-x-auto rounded-xl border">
          <table className="stack w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Request", "Customer", "Pickup address", "Preferred date", "Categories", "Est. kg", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {requests.items.map((r) => (
                <tr key={r._id} className="border-t">
                  <td data-label="Request" className="p-3"><Link href={`/operator/requests/${r._id}`} className="font-medium text-primary underline">{r.requestNumber}</Link></td>
                  <td data-label="Customer" className="p-3">{r.userName}</td>
                  <td data-label="Pickup address" className="p-3">{r.address}, {r.area}</td>
                  <td data-label="Preferred date" className="p-3">{date(r.pickupDate)}</td>
                  <td data-label="Categories" className="p-3">{r.items.map((i) => i.name).join(", ")}</td>
                  <td data-label="Est. kg" className="p-3">{r.estimatedKg}</td>
                  <td data-label="Status" className="p-3"><StatusBadge status={r.status} /></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </>
  );
}
