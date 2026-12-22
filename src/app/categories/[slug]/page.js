import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/lib/data";

export function generateStaticParams() {
  return categories.map((c) => ({ slug: c.slug }));
}

export default async function Category({ params }) {
  const { slug } = await params;
  const category = categories.find((c) => c.slug === slug);
  if (!category) notFound();

  return (
    <>
      <PageHeader title={category.name} text={category.summary} />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-12">
        <div>
          <h2 className="font-semibold">What we accept</h2>
          <ul className="mt-2 list-disc pl-5 text-muted-foreground">
            {category.accepted.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </div>
        <p><strong>Preparation tip:</strong> {category.tip}</p>
        <p><strong>Reward:</strong> {category.points ? `${category.points} points per recycled kg` : "Collected for safe disposal"}</p>
        <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>Request a pickup</Link>
      </div>
    </>
  );
}
