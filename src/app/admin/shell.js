"use client";

import { ClipboardList, LayoutDashboard, MapPin, Megaphone, Tags, Users, UserRound } from "lucide-react";
import { Shell } from "@/components/dashboard-shell";

const links = [
  ["/admin/dashboard", "Overview", LayoutDashboard],
  ["/admin/requests", "Requests", ClipboardList],
  ["/admin/categories", "Categories", Tags],
  ["/admin/operators", "Operators", Users],
  ["/admin/areas", "Areas", MapPin],
  ["/admin/reports", "Dumping reports", Megaphone],
  ["/admin/profile", "Profile", UserRound],
];

export function AdminShell({ children }) {
  return <Shell role="admin" links={links}>{children}</Shell>;
}
