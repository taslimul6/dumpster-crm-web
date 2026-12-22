import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";

export function MessagePage({ code, title, text, href = "/", action = "Back to home", children }) {
  return (
    <div className="mx-auto max-w-md px-4 py-24 text-center">
      <p className="text-5xl font-bold text-primary">{code}</p>
      <h1 className="mt-4 text-2xl font-bold">{title}</h1>
      <p className="mt-2 text-muted-foreground">{text}</p>
      <div className="mt-6 flex flex-wrap justify-center gap-3">
        <Link href={href} className={buttonVariants()}>{action}</Link>
        {children}
      </div>
    </div>
  );
}
