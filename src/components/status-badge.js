import { statusLabel } from "@/lib/status";

const tones = {
  REQUESTED: "bg-amber-100 text-amber-800",
  APPROVED: "bg-sky-100 text-sky-800",
  SCHEDULED: "bg-blue-100 text-blue-800",
  REJECTED: "bg-rose-100 text-rose-800",
  FAILED: "bg-rose-100 text-rose-800",
  DUPLICATE: "bg-orange-100 text-orange-800",
  ACTIVE: "bg-green-100 text-green-800",
  INACTIVE: "bg-gray-100 text-gray-600",
  AWAITING_PAYMENT: "bg-orange-100 text-orange-800",
  COMPLETED: "bg-green-100 text-green-800",
  PENDING: "bg-amber-100 text-amber-800",
  PROCESSED: "bg-green-100 text-green-800",
  COLLECTED: "bg-violet-100 text-violet-800",
  PAID: "bg-green-100 text-green-800",
  UNPAID: "bg-rose-100 text-rose-800",
  CANCELLED: "bg-gray-100 text-gray-600",
  open: "bg-amber-100 text-amber-800",
  resolved: "bg-green-100 text-green-800",
};

export function StatusBadge({ status }) {
  return <span className={`whitespace-nowrap rounded-full px-2 py-0.5 text-xs font-medium capitalize ${tones[status] || ""}`}>{statusLabel(status)}</span>;
}
