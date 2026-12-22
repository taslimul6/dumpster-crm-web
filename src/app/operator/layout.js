import { Suspense } from "react";
import { OperatorShell } from "./shell";

export default function OperatorLayout({ children }) {
  return (
    <Suspense fallback={<p className="p-16 text-center text-muted-foreground">Loading…</p>}>
      <OperatorShell>{children}</OperatorShell>
    </Suspense>
  );
}
