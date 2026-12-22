"use client";

import Link from "next/link";
import { Bell } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useApiData } from "@/lib/use-api-data";

export function Notifications() {
  const store = useApiData("/notifications");
  if (!store.items?.length) return null;
  return (
    <section aria-label="Notifications" className="rounded-xl border border-primary/30 bg-primary/5 p-3 text-sm">
      <div className="mb-2 flex items-center justify-between gap-2">
        <h2 className="flex items-center gap-2 font-semibold"><Bell className="size-4" aria-hidden />Notifications ({store.items.length})</h2>
        <Button variant="ghost" size="sm" onClick={() => store.run("/notifications/read", { method: "PATCH" })}>Mark all read</Button>
      </div>
      <ul className="space-y-1">
        {store.items.map((n) => <li key={n._id}><Link href={n.link} className="underline">{n.message}</Link></li>)}
      </ul>
    </section>
  );
}
