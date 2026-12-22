"use client";

import { LayoutDashboard, ListChecks, Recycle } from "lucide-react";
import { Shell } from "@/components/dashboard-shell";

const links = [
  ["/operator/dashboard", "Overview", LayoutDashboard],
  ["/operator/requests", "Assigned requests", ListChecks],
  ["/operator/recycling", "Recycling", Recycle],
];

export function OperatorShell({ children }) {
  return <Shell role="operator" links={links}>{children}</Shell>;
}
