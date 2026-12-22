import { PageHeader } from "@/components/page-header";
import { site } from "@/lib/data";

export function Legal({ title, sections }) {
  return (
    <>
      <PageHeader title={title} text="Last updated: December 2026" />
      <div className="mx-auto max-w-3xl space-y-6 px-4 py-12">
        {sections.map(([heading, text]) => (
          <section key={heading}>
            <h2 className="font-semibold">{heading}</h2>
            <p className="mt-1 text-muted-foreground">{text}</p>
          </section>
        ))}
        <p className="text-muted-foreground">Questions? Email {site.email}.</p>
      </div>
    </>
  );
}
