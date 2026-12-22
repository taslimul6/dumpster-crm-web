import { CategoryGrid } from "@/components/category-grid";
import { PageHeader } from "@/components/page-header";

export const metadata = { title: "Categories" };

export default function Categories() {
  return (
    <>
      <PageHeader title="Waste Categories" text="Choose a category to learn what we accept and how to prepare it." />
      <div className="mx-auto max-w-6xl px-4 py-12"><CategoryGrid /></div>
    </>
  );
}
