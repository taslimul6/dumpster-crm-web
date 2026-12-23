"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { authClient } from "@/lib/auth-client";
import { homeFor } from "@/lib/roles";

// Client-side fallback (for example after logging out in another tab). proxy.js and the API enforce access.
export function Protected({ role, children }) {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const redirect = isPending ? null : !user ? "/login" : user.role !== role ? homeFor(user.role) : null;

  useEffect(() => {
    if (redirect) router.replace(redirect);
  }, [redirect, router]);

  if (isPending || redirect) return <p className="p-16 text-center text-muted-foreground">Loading…</p>;
  return children(user);
}
