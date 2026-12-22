"use client";

import { useState } from "react";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { usePages } from "@/components/use-pages";
import { RequestsTable } from "@/components/requests-table";
import { STATUSES, statusLabel } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

export function RequestList() {
  const requests = useApiData("/requests");
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [order, setOrder] = useState("newest");
  const shown = (requests.items || [])
    .filter((r) => r.requestNumber.toLowerCase().includes(search.trim().toLowerCase()) && (!status || r.status === status))
    .sort((a, b) => (order === "newest" ? 1 : -1) * b.createdAt.localeCompare(a.createdAt));

  const paged = usePages(requests.items && shown);

  return (
    <>
      <h1 className="text-2xl font-bold">My collection requests</h1>
      <div className="grid gap-3 sm:grid-cols-3">
        <Field label="Search by request number" type="search" value={search} onChange={(e) => setSearch(e.target.value)} />
        <Field label="Status" as="select" value={status} onChange={(e) => setStatus(e.target.value)}>
          <option value="">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </Field>
        <Field label="Sort by date" as="select" value={order} onChange={(e) => setOrder(e.target.value)}>
          <option value="newest">Newest first</option>
          <option value="oldest">Oldest first</option>
        </Field>
      </div>
      <DataState store={requests} />
      {requests.items && (shown.length ? <RequestsTable requests={paged.rows} /> : <p className="text-sm text-muted-foreground">No matching requests.</p>)}
      {paged.pager}
    </>
  );
}
