import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { getCategories } from "@/lib/categories";

export const metadata = { title: "Waste category" };

async function Details({ params }) {
  const [{ slug }, categories] = await Promise.all([params, getCategories()]);
  if (!categories) return <p className="p-16 text-center text-muted-foreground">This category is not available right now.</p>;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <PageHeader title={category.name} text={category.description} />
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 md:grid-cols-2">
        <Image src={category.image} alt={`${category.name} waste`} width={320} height={200} unoptimized
          className="aspect-[8/5] w-full rounded-2xl border object-cover" />
        <div className="space-y-5">
          <div>
            <h2 className="font-semibold">What we accept</h2>
            <ul className="mt-2 list-disc pl-5 text-muted-foreground">
              {category.examples.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
          {category.tip && <p><strong>Preparation tip:</strong> {category.tip}</p>}
          {category.pricePerKg != null && <p><strong>Collection price:</strong> ৳{category.pricePerKg} per kg</p>}
          <p><strong>Reward:</strong> {category.points ? `${category.points} points per recycled kg` : "Collected for safe disposal"}</p>
          <Link href="/dashboard/request-pickup" className={buttonVariants({ size: "lg" })}>Request Pickup</Link>
        </div>
      </div>
    </>
  );
}

export default function Category({ params }) {
  return (
    <Suspense fallback={<p className="p-16 text-center text-muted-foreground">Loading…</p>}>
      <Details params={params} />
    </Suspense>
  );
}
