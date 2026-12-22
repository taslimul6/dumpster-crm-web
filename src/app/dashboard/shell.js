"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CreditCard, LayoutDashboard, ListChecks, Megaphone, PlusCircle, UserRound } from "lucide-react";
import { Protected } from "@/components/protected";

const links = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/dashboard/request-pickup", "Request pickup", PlusCircle],
  ["/dashboard/requests", "My requests", ListChecks],
  ["/dashboard/payments", "Payments", CreditCard],
  ["/dashboard/reports", "Report dumping", Megaphone],
  ["/dashboard/profile", "Profile", UserRound],
];

export function DashboardShell({ children }) {
  const pathname = usePathname();
  return (
    <Protected role="customer">
      {(user) => (
        <div className="bg-muted/40">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 lg:flex-row lg:items-start">
          <aside className="rounded-2xl border bg-card p-3 shadow-sm lg:sticky lg:top-20 lg:w-60 lg:shrink-0">
            <div className="mb-3 flex items-center gap-3 border-b px-2 pb-3">
              <span className="grid size-10 shrink-0 place-items-center rounded-full bg-primary font-bold uppercase text-primary-foreground">{user.name.charAt(0)}</span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">{user.name}</p>
                <p className="truncate text-xs text-muted-foreground">{user.email}</p>
              </div>
            </div>
          <nav aria-label="Dashboard" className="flex gap-1 overflow-x-auto lg:flex-col">
            {links.map(([href, label, Icon]) => {
              const active = href === "/dashboard" ? pathname === href : pathname.startsWith(href);
              return (
                <Link key={href} href={href} aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
                  <Icon className="size-4" aria-hidden />
                  {label}
                </Link>
              );
            })}
          </nav>
          </aside>
          <div className="min-w-0 flex-1 space-y-6 rounded-2xl border bg-card p-5 shadow-sm">{children}</div>
        </div>
        </div>
      )}
    </Protected>
  );
}
