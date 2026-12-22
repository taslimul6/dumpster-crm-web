import { Skeleton } from "@/components/skeleton";

export default function Loading() {
  return <div className="mx-auto max-w-4xl px-4 py-16"><Skeleton rows={6} /></div>;
}
