"use client";

import { useEffect, useState } from "react";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { Button } from "@/components/ui/button";
import { STATUSES, statusLabel } from "@/lib/status";
import { useApiData } from "@/lib/use-api-data";

const EMPTY = { q: "", status: "", payment: "", area: "", from: "", to: "", sort: "newest" };
const PAYMENTS = ["UNPAID", "PENDING", "PAID", "FAILED"];
const SORTS = [["newest", "Newest first"], ["oldest", "Oldest first"], ["pickup", "Pickup date"], ["fee_high", "Highest fee"], ["fee_low", "Lowest fee"]];

// Search, filters, sorting and pages. The server does the work; `children` draws one page of rows.
export function RequestSearch({ endpoint, children }) {
  const [filters, setFilters] = useState(EMPTY);
  const [query, setQuery] = useState(EMPTY);
  const [page, setPage] = useState(1);

  // Waits until typing stops before asking the server.
  useEffect(() => {
    const timer = setTimeout(() => setQuery(filters), 300);
    return () => clearTimeout(timer);
  }, [filters]);

  const params = new URLSearchParams(Object.entries({ ...query, page }).filter(([, v]) => v !== ""));
  const store = useApiData(`${endpoint}?${params}`);
  const areas = useApiData("/areas");
  const result = store.items;

  const field = (name) => ({
    name,
    value: filters[name],
    onChange: (event) => {
      setFilters({ ...filters, [name]: event.target.value });
      setPage(1);
    },
  });

  return (
    <>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        <Field label="Search number, customer, address" type="search" maxLength={60} {...field("q")} />
        <Field label="Request status" as="select" {...field("status")}>
          <option value="">All</option>
          {STATUSES.map((s) => <option key={s} value={s}>{statusLabel(s)}</option>)}
        </Field>
        <Field label="Payment status" as="select" {...field("payment")}>
          <option value="">All</option>
          {PAYMENTS.map((s) => <option key={s} value={s}>{s.toLowerCase()}</option>)}
        </Field>
        <Field label="Area" as="select" {...field("area")}>
          <option value="">All</option>
          {areas.items?.map((a) => <option key={a}>{a}</option>)}
        </Field>
        <Field label="Pickup from" type="date" {...field("from")} />
        <Field label="Pickup to" type="date" {...field("to")} />
        <Field label="Sort by" as="select" {...field("sort")}>
          {SORTS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}
        </Field>
        <Button variant="outline" className="self-end" onClick={() => { setFilters(EMPTY); setPage(1); }}>Clear filters</Button>
      </div>
      <DataState store={store} />
      {result && !result.items.length && <p className="text-sm text-muted-foreground">No matching requests.</p>}
      {result?.items.length > 0 && children(result.items)}
      {result && (
        <nav aria-label="Pages" className="flex flex-wrap items-center justify-between gap-3 text-sm">
          <span>{result.total} results · page {result.page} of {result.pages}</span>
          <span className="flex gap-2">
            <Button variant="outline" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)}>Previous</Button>
            <Button variant="outline" size="sm" disabled={page >= result.pages} onClick={() => setPage(page + 1)}>Next</Button>
          </span>
        </nav>
      )}
    </>
  );
}
