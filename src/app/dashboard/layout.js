import { Suspense } from "react";
import { DashboardShell } from "./shell";

export default function DashboardLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-16 text-center text-muted-foreground">Loading…</p>}>
      <DashboardShell>{children}</DashboardShell>
    </Suspense>
  );
}
