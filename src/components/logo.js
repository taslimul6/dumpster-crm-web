import Link from "next/link";
import { Recycle } from "lucide-react";
import { site } from "@/lib/data";

export function Logo({ className = "" }) {
  return (
    <Link href="/" className={`flex items-center gap-2 text-lg font-bold ${className}`}>
      <span className="grid size-9 place-items-center rounded-lg bg-primary text-primary-foreground">
        <Recycle className="size-5" aria-hidden />
      </span>
      {site.name}
    </Link>
  );
}
