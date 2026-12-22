"use client";

import { Bot, CreditCard, LayoutDashboard, ListChecks, Megaphone, PlusCircle, UserRound } from "lucide-react";
import { Shell } from "@/components/dashboard-shell";

const links = [
  ["/dashboard", "Overview", LayoutDashboard],
  ["/dashboard/request-pickup", "Request pickup", PlusCircle],
  ["/dashboard/requests", "My requests", ListChecks],
  ["/dashboard/payments", "Payments", CreditCard],
  ["/dashboard/reports", "Report dumping", Megaphone],
  ["/dashboard/assistant", "Waste assistant", Bot],
  ["/dashboard/profile", "Profile", UserRound],
];

export function DashboardShell({ children }) {
  return <Shell role="customer" links={links}>{children}</Shell>;
}
