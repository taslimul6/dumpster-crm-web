"use client";

import Link from "next/link";
import { RequestSearch } from "@/components/request-search";
import { StatusBadge } from "@/components/status-badge";
import { date } from "@/lib/status";

export function AssignedList() {
  return (
    <>
      <h1 className="text-2xl font-bold">My assigned requests</h1>
      <RequestSearch endpoint="/operator/requests">
        {(rows) => (
        <div className="overflow-x-auto rounded-xl border">
          <table className="stack w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Request", "Customer", "Pickup address", "Preferred date", "Categories", "Est. kg", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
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
      </RequestSearch>
    </>
  );
}
