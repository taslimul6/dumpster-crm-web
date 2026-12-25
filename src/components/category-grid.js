import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { getCategories } from "@/lib/categories";

async function Cards({ detailed }) {
  const categories = await getCategories();
  if (!categories?.length) {
    return <p className="text-center text-muted-foreground">Waste categories are not available right now.</p>;
  }
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${detailed ? "lg:grid-cols-3" : "lg:grid-cols-4"}`}>
      {categories.map((c) => (
        <article key={c.slug} className="group flex flex-col overflow-hidden rounded-2xl border bg-card transition hover:-translate-y-1 hover:shadow-lg">
          <Image src={c.image} alt={`${c.name} waste`} width={320} height={200} unoptimized className="aspect-[8/5] w-full object-cover" />
          <div className="flex flex-1 flex-col gap-2 p-5">
            <h3 className="font-semibold">{c.name}</h3>
            <p className="text-sm text-muted-foreground">{c.description}</p>
            {detailed && (
              <>
                <p className="text-sm"><strong>Accepted:</strong> {c.examples.join(", ")}</p>
                {c.pricePerKg != null && <p className="text-sm font-semibold text-primary">৳{c.pricePerKg} per kg</p>}
              </>
            )}
            <Link href={`/waste-categories/${c.slug}`} className="mt-auto flex items-center gap-1 pt-2 text-sm font-medium text-primary">
              Learn more <span className="sr-only">about {c.name}</span>
              <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}

export function CategoryGrid({ detailed = false }) {
  return (
    <Suspense fallback={<p className="text-center text-muted-foreground">Loading categories…</p>}>
      <Cards detailed={detailed} />
    </Suspense>
  );
}
