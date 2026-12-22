import { Suspense } from "react";
import { Details } from "./details";

export const metadata = { title: "Request details" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
      <Details />
    </Suspense>
  );
}
