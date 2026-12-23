import Link from "next/link";
import { CategoryGrid } from "@/components/category-grid";
import { PageHeader } from "@/components/page-header";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Waste Categories" };

export default function WasteCategories() {
  return (
    <>
      <PageHeader title="Waste Categories" text="Everything we currently collect, with accepted items and price per kilogram." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <CategoryGrid detailed />
        <div className="mt-10 text-center">
          <Link href="/dashboard/request-pickup" className={buttonVariants({ size: "lg" })}>Request Pickup</Link>
        </div>
      </div>
    </>
  );
}
