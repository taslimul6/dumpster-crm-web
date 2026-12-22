"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";

// Client-side redirect only; the API enforces access on every request.
export function Protected({ admin = false, children }) {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const redirect = isPending ? null : !user ? "/login" : admin && user.role !== "admin" ? "/dashboard" : null;

  useEffect(() => {
    if (redirect) router.replace(redirect);
  }, [redirect, router]);

  if (isPending || redirect) return <p className="p-16 text-center text-muted-foreground">Loading…</p>;
  return children(user);
}
