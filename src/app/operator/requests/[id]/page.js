import { Suspense } from "react";
import { Manage } from "./manage";

export const metadata = { title: "Manage request" };

export default function Page() {
  return (
    <Suspense fallback={<p className="text-muted-foreground">Loading…</p>}>
      <Manage />
    </Suspense>
  );
}
