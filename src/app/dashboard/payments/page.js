import { Suspense } from "react";
import { Payments } from "./payments";

export const metadata = { title: "Payments" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
      <Payments />
    </Suspense>
  );
}
