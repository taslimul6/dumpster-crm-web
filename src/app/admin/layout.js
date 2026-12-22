import { Suspense } from "react";
import { AdminShell } from "./shell";

export default function AdminLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-16 text-center text-muted-foreground">Loading…</p>}>
      <AdminShell>{children}</AdminShell>
    </Suspense>
  );
}
