"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { api } from "@/lib/api";
import { taka } from "@/lib/status";

export function PayNow({ request }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function pay() {
    setBusy(true);
    setError("");
    try {
      const { url } = await api("/payments", { method: "POST", body: { requestId: request._id } });
      window.location.assign(url);
    } catch (err) {
      setError(err.message);
      setBusy(false);
    }
  }

  return (
    <section className="space-y-3 rounded-xl border p-4">
      <h2 className="font-semibold">Pay {taka(request.finalFee)}</h2>
      <p className="text-sm text-muted-foreground">You will be taken to Stripe to pay securely.</p>
      {error && <p role="alert" className="text-sm text-destructive">{error}</p>}
      <Button onClick={pay} disabled={busy}>Pay now</Button>
    </section>
  );
}
