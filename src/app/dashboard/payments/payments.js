"use client";

import { usePages } from "@/components/use-pages";
import { useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { DataState } from "@/components/data-state";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { date, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

const MESSAGES = {
  PAID: "Payment successful.",
  PENDING: "Payment is not confirmed yet.",
  FAILED: "Payment failed. You can try again.",
  CANCELLED: "Payment was cancelled. You can try again.",
  DUPLICATE: "This request was already paid. This payment needs a refund.",
};

export function Payments() {
  const payments = useApiData("/payments");
  const [open, setOpen] = useState(null);
  // The result shown comes from the saved transaction, never from the address bar.
  const transaction = useSearchParams().get("transaction");
  const result = payments.items?.find((p) => p.transactionId === transaction);

  const paged = usePages(payments.items, (p) => `${p.requestNumber} ${p.transactionId} ${p.status}`);

  return (
    <>
      <h1 className="text-2xl font-bold">Payment history</h1>
      {paged.search}
      <DataState store={payments} />
      {result && (
        <p role="status" className="rounded-xl border p-4 text-sm">
          {MESSAGES[result.status]}{" "}
          <Link href={`/dashboard/requests/${result.requestId}`} className="text-primary underline">View {result.requestNumber}</Link>
        </p>
      )}
      {payments.items?.length === 0 && <p className="text-sm text-muted-foreground">No payments yet.</p>}
      {payments.items?.length > 0 && (
        <div className="overflow-x-auto rounded-xl border">
          <table className="stack w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Request", "Transaction ID", "Amount", "Method", "Date", "Status", ""].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {paged.rows.map((p) => (
                <tr key={p.transactionId} className="border-t">
                  <td data-label="Request" className="p-3">{p.requestNumber}</td>
                  <td data-label="Transaction ID" className="p-3">{p.transactionId}</td>
                  <td data-label="Amount" className="p-3">{taka(p.amount)}</td>
                  <td data-label="Method" className="p-3">{p.method}</td>
                  <td data-label="Date" className="p-3">{date(p.paidAt || p.createdAt)}</td>
                  <td data-label="Status" className="p-3"><StatusBadge status={p.status} /></td>
                  <td data-label="" className="p-3"><Button variant="outline" size="sm" onClick={() => setOpen(p)}>View details</Button></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {open && (
        <section className="rounded-xl border p-4 text-sm">
          <h2 className="mb-2 font-semibold">Transaction {open.transactionId}</h2>
          <p>Amount: {taka(open.amount)} ({open.method})</p>
          <p>Status: {open.status.toLowerCase()}</p>
          <p>Date: {new Date(open.paidAt || open.createdAt).toLocaleString("en-GB")}</p>
          <p>Request: <Link href={`/dashboard/requests/${open.requestId}`} className="text-primary underline">{open.requestNumber}</Link></p>
          <Button variant="ghost" size="sm" className="mt-2" onClick={() => setOpen(null)}>Close</Button>
        </section>
      )}
      {paged.pager}
    </>
  );
}
