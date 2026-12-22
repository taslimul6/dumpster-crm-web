"use client";

import { DataState } from "@/components/data-state";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useApiData } from "@/lib/use-api-data";

export function Reports() {
  const reports = useApiData("/admin/reports");
  return (
    <>
      <h1 className="text-2xl font-bold">Dumping reports</h1>
      <DataState store={reports} />
      {reports.items?.length === 0 && <p className="text-sm text-muted-foreground">No reports.</p>}
      <ul className="space-y-2">
        {reports.items?.map((r) => (
          <li key={r._id} className="flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3 text-sm">
            <div><strong>{r.location}</strong><p className="text-muted-foreground">{r.description} (by {r.userName})</p></div>
            {r.status === "open"
              ? <Button variant="outline" onClick={() => reports.run(`/admin/reports/${r._id}`, { method: "PATCH" })}>Mark resolved</Button>
              : <StatusBadge status={r.status} />}
          </li>
        ))}
      </ul>
    </>
  );
}
