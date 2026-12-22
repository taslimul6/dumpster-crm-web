import { PageHeader } from "@/components/page-header";
import { ServiceGrid } from "@/components/service-grid";

export const metadata = { title: "Services" };

export default function Services() {
  return (
    <>
      <PageHeader title="Services" text="From doorstep pickup to verified recycling." />
      <div className="mx-auto max-w-6xl px-4 py-12"><ServiceGrid /></div>
    </>
  );
}
