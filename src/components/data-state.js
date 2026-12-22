import { Skeleton } from "@/components/skeleton";

// Shared loading and error messages.
export function DataState({ store }) {
  if (store.error) return <p role="alert" className="text-sm text-destructive">{store.error}</p>;
  if (!store.items) return <Skeleton />;
  return null;
}
