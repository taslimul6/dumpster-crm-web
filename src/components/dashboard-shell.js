"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu } from "lucide-react";
import { Avatar } from "@/components/avatar";
import { Notifications } from "@/components/notifications";
import { Protected } from "@/components/protected";

// Sidebar layout shared by the role dashboards. `links` is [href, label, Icon].
export function Shell({ role, links, children }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <Protected role={role}>
      {(user) => (
        <div className="bg-muted/40">
          <div className="flex w-full flex-col gap-6 px-4 py-6 lg:flex-row lg:items-start">
            <aside className="rounded-2xl border bg-card p-3 shadow-sm lg:sticky lg:top-20 lg:w-60 lg:shrink-0">
              <div className="mb-3 flex items-center gap-3 border-b px-2 pb-3">
                <Avatar user={user} />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{user.name}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </div>
                <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-label="Dashboard menu" className="rounded-lg border p-2 lg:hidden">
                  <Menu className="size-4" aria-hidden />
                </button>
              </div>
              <nav aria-label="Dashboard" className={`${open ? "flex" : "hidden"} flex-col gap-1 lg:flex`}>
                {links.map(([href, label, Icon]) => {
                  const active = href.endsWith("/dashboard") ? pathname === href : pathname.startsWith(href);
                  return (
                    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-2 whitespace-nowrap rounded-lg px-3 py-2 text-sm font-medium ${active ? "bg-primary text-primary-foreground" : "hover:bg-muted"}`}>
                      <Icon className="size-4" aria-hidden />
                      {label}
                    </Link>
                  );
                })}
              </nav>
            </aside>
            <div className="min-w-0 flex-1 space-y-6 rounded-2xl border bg-card p-5 shadow-sm">
              <Notifications key={pathname} />
              {children}
            </div>
          </div>
        </div>
      )}
    </Protected>
  );
}
