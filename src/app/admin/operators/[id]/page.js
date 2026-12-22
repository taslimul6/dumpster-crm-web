import { Suspense } from "react";
import { OperatorDetails } from "./operator-details";

export const metadata = { title: "Operator details" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
      <OperatorDetails />
    </Suspense>
  );
}
