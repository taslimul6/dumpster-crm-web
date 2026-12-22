"use client";

import Link from "next/link";
import { RequestSearch } from "@/components/request-search";
import { StatusBadge } from "@/components/status-badge";
import { date, taka } from "@/lib/status";

export function Requests() {
  return (
    <>
      <h1 className="text-2xl font-bold">Collection requests</h1>
      <RequestSearch endpoint="/admin/requests">
        {(rows) => (
        <div className="overflow-x-auto rounded-xl border">
          <table className="stack w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Request", "Customer", "Created", "Operator", "Fee", "Payment", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r._id} className="border-t">
                  <td data-label="Request" className="p-3"><Link href={`/admin/requests/${r._id}`} className="font-medium text-primary underline">{r.requestNumber}</Link></td>
                  <td data-label="Customer" className="p-3">{r.userName}</td>
                  <td data-label="Created" className="p-3">{date(r.createdAt)}</td>
                  <td data-label="Operator" className="p-3">{r.collector || "—"}</td>
                  <td data-label="Fee" className="p-3">{taka(r.finalFee ?? r.estimatedFee)}</td>
                  <td data-label="Payment" className="p-3"><StatusBadge status={r.paymentStatus} /></td>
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
