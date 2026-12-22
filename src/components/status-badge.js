const tones = {
  pending: "bg-amber-100 text-amber-800",
  open: "bg-amber-100 text-amber-800",
  scheduled: "bg-blue-100 text-blue-800",
  collected: "bg-violet-100 text-violet-800",
  sorted: "bg-green-100 text-green-800",
  resolved: "bg-green-100 text-green-800",
  cancelled: "bg-gray-100 text-gray-600",
};

export function StatusBadge({ status }) {
  return <span className={`rounded-full px-2 py-0.5 text-xs font-medium capitalize ${tones[status] || ""}`}>{status}</span>;
}
