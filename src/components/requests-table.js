import Link from "next/link";
import { StatusBadge } from "@/components/status-badge";
import { date, taka } from "@/lib/status";

export function RequestsTable({ requests }) {
  return (
    <div className="overflow-x-auto rounded-xl border">
      <table className="w-full min-w-[640px] text-left text-sm">
        <thead className="bg-muted">
          <tr>{["Request", "Created", "Pickup", "Fee", "Payment", "Status"].map((h) => <th key={h} className="p-3">{h}</th>)}</tr>
        </thead>
        <tbody>
          {requests.map((r) => (
            <tr key={r._id} className="border-t">
              <td className="p-3"><Link href={`/dashboard/requests/${r._id}`} className="font-medium text-primary underline">{r.requestNumber}</Link></td>
              <td className="p-3">{date(r.createdAt)}</td>
              <td className="p-3">{date(r.pickupDate)}</td>
              <td className="p-3">{taka(r.finalFee ?? r.estimatedFee)}</td>
              <td className="p-3"><StatusBadge status={r.paymentStatus} /></td>
              <td className="p-3"><StatusBadge status={r.status} /></td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
