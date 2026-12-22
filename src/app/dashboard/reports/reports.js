"use client";

import { useState } from "react";
import { DataState } from "@/components/data-state";
import { Field } from "@/components/field";
import { StatusBadge } from "@/components/status-badge";
import { Button } from "@/components/ui/button";
import { useApiData } from "@/lib/use-api-data";

export function Reports() {
  const reports = useApiData("/reports");
  const [sent, setSent] = useState(false);

  async function submit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const ok = await reports.run("/reports", { method: "POST", body: Object.fromEntries(new FormData(form)) });
    if (ok) form.reset();
    setSent(ok);
  }

  return (
    <>
      <h1 className="text-2xl font-bold">Report illegal dumping</h1>
      <form onSubmit={submit} className="max-w-lg space-y-4 rounded-2xl border p-5">
        <Field label="Location" name="location" required maxLength={300} />
        <Field label="What did you see?" name="description" as="textarea" rows={3} required maxLength={500} />
        {sent && <p role="status" className="text-sm text-primary">Report sent. Thank you.</p>}
        <Button type="submit">Send report</Button>
      </form>
      <DataState store={reports} />
      <ul className="space-y-2 text-sm">
        {reports.items?.map((r) => (
          <li key={r._id} className="flex justify-between gap-3 rounded-lg border p-3">
            <span>{r.location}</span><StatusBadge status={r.status} />
          </li>
        ))}
      </ul>
    </>
  );
}
