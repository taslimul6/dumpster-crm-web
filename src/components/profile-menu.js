"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronDown, LogOut, UserRound } from "lucide-react";

// Who is signed in, with Profile and Logout.
export function ProfileMenu({ user, onNavigate, onLogout }) {
  const [open, setOpen] = useState(false);
  const profile = user.role === "customer" ? "/dashboard/profile" : `/${user.role}/profile`;
  const item = "flex w-full items-center gap-2 rounded-lg px-3 py-2 text-left text-sm font-medium hover:bg-muted";

  return (
    <div className="relative"
      onBlur={(e) => { if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}
      onKeyDown={(e) => { if (e.key === "Escape") setOpen(false); }}>
      <button type="button" aria-expanded={open} aria-label="Account menu" onClick={(e) => { e.currentTarget.focus(); setOpen(!open); }}
        className="flex items-center gap-2 rounded-full border py-1 pl-1 pr-2 hover:bg-muted">
        <span className="grid size-8 place-items-center overflow-hidden rounded-full bg-primary text-sm font-bold uppercase text-primary-foreground">
          {user.image ? <Image src={user.image} alt="" width={32} height={32} unoptimized className="size-8 object-cover" /> : user.name.charAt(0)}
        </span>
        <span className="max-w-28 truncate text-sm font-medium">{user.name}</span>
        <ChevronDown className="size-4" aria-hidden />
      </button>
      {open && (
        <div className="absolute left-0 z-50 mt-2 w-56 rounded-xl border bg-card p-2 shadow-lg md:left-auto md:right-0">
          <div className="border-b px-3 pb-2 text-xs text-muted-foreground">
            <p className="truncate">{user.email}</p>
            <p className="capitalize">{user.role}</p>
          </div>
          <Link href={profile} className={`${item} mt-1`} onClick={() => { setOpen(false); onNavigate(); }}>
            <UserRound className="size-4" aria-hidden />Profile
          </Link>
          <button type="button" className={item} onClick={onLogout}><LogOut className="size-4" aria-hidden />Logout</button>
        </div>
      )}
    </div>
  );
}
