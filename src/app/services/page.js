import Link from "next/link";
import { CategoryGrid } from "@/components/category-grid";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/section";
import { ServiceGrid } from "@/components/service-grid";
import { buttonVariants } from "@/components/ui/button";

export const metadata = { title: "Our Services" };

export default function Services() {
  return (
    <>
      <PageHeader title="Our Services" text="From doorstep pickup to verified recycling." />
      <div className="mx-auto max-w-6xl px-4 py-12">
        <ServiceGrid />
        <div className="mt-10 text-center">
          <Link href="/dashboard/request-pickup" className={buttonVariants({ size: "lg" })}>Request Pickup</Link>
        </div>
      </div>
      <Section tinted title="Available collection services" text="We collect each of these waste categories.">
        <CategoryGrid />
      </Section>
    </>
  );
}
