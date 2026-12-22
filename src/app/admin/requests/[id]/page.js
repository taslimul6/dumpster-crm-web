import { Suspense } from "react";
import { RequestDetails } from "./request-details";

export const metadata = { title: "Request details" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
      <RequestDetails />
    </Suspense>
  );
}
