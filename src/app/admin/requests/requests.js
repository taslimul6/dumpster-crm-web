"use client";

import { useState } from "react";
import Link from "next/link";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { date, STATUSES, statusLabel, taka } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

export function Requests() {
  const store = useApiData("/admin/requests");
  const [number, setNumber] = useState("");
  const [customer, setCustomer] = useState("");
  const [status, setStatus] = useState("");
  const [payment, setPayment] = useState("");
  const has = (value, query) => value.toLowerCase().includes(query.trim().toLowerCase());
  const shown = (store.items || []).filter((r) =>
    has(r.requestNumber, number) && has(r.userName, customer) && (!status || r.status === status) && (!payment || r.paymentStatus === payment));

  return (
    <>
      <h1 className="text-2xl font-bold">Collection requests</h1>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Field label="Request number" type="search" value={number} onChange={(e) => setNumber(e.target.value)} />
        <Field label="Customer name" type="search" value={customer} onChange={(e) => setCustomer(e.target.value)} />
        <Field label="Request status" as="select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </Field>
        <Field label="Payment status" as="select" value={payment} onChange={(e) => setPayment(e.target.value)}>
          <option value="">All</option>
          {["UNPAID", "PENDING", "PAID", "FAILED"].map((s) => <option key={s} value={s}>{s.toLowerCase()}</option>)}
        </Field>
      </div>
      <DataState store={store} />
      {store.items && !shown.length && <p className="text-sm text-muted-foreground">No matching requests.</p>}
      {shown.length > 0 && (
        <div className="overflow-x-auto rounded-xl border">
          <table className="stack w-full text-left text-sm">
            <thead className="bg-muted">
              <tr>{["Request", "Customer", "Created", "Operator", "Fee", "Payment", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
            </thead>
            <tbody>
              {shown.map((r) => (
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
    </>
  );
}
