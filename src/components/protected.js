"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Skeleton } from "@/components/skeleton";
import { authClient } from "@/lib/auth-client";

// Client-side fallback (for example after logging out in another tab). proxy.js and the API enforce access.
export function Protected({ role, children }) {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();
  const user = data?.user;
  const redirect = isPending ? null : !user ? "/unauthorized" : user.role !== role ? "/access-denied" : null;

  useEffect(() => {
    if (redirect) router.replace(redirect);
  }, [redirect, router]);

  if (isPending || redirect) return <div className="mx-auto max-w-4xl px-4 py-16"><Skeleton /></div>;
  return children(user);
}
