import { PageHeader } from "@/components/page-header";

export const metadata = { title: "About Us" };

const blocks = [
  ["Our mission", "Make proper waste disposal the easiest choice for every home and business."],
  ["The problem", "Mixed and dumped waste blocks drains, pollutes water and sends recyclable material to landfill."],
  ["Our approach", "Scheduled pickups, clear sorting guides, weighed recycling records and public dumping reports."],
];

export default function About() {
  return (
    <>
      <PageHeader title="About Us" text="We connect households and businesses with responsible waste collection and recycling." />
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-12 md:grid-cols-3">
        {blocks.map(([title, text]) => (
          <div key={title} className="rounded-xl border p-6">
            <h2 className="font-semibold">{title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{text}</p>
          </div>
        ))}
      </div>
    </>
  );
}
