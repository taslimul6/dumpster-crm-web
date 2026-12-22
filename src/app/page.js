import Link from "next/link";
import { Leaf } from "lucide-react";
import { CategoryGrid } from "@/components/category-grid";
import { ImpactStats } from "@/components/impact-stats";
import { ServiceGrid } from "@/components/service-grid";
import { buttonVariants } from "@/components/ui/button";
import { categories } from "@/lib/data";

const steps = [
  ["Sort your waste", "Separate it by category using our simple guides."],
  ["Request a pickup", "Choose the date, time slot and address."],
  ["We collect it", "A collector is assigned and picks it up."],
  ["Recycle and earn", "Your waste is sorted, recycled and rewarded with points."],
];

function Section({ title, text, tinted, children }) {
  return (
    <section className={tinted ? "bg-muted/50" : undefined}>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
          <p className="mt-2 text-muted-foreground">{text}</p>
        </div>
        {children}
      </div>
    </section>
  );
}

export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-br from-primary/15 via-primary/5 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 lg:grid-cols-2">
          <div className="text-center lg:text-left">
            <p className="inline-flex items-center gap-2 rounded-full border bg-background px-3 py-1 text-sm font-medium text-primary">
              <Leaf className="size-4" aria-hidden /> Cleaner streets start at home
            </p>
            <h1 className="mt-5 text-4xl font-bold tracking-tight sm:text-5xl">
              Waste collection made easy. <span className="text-primary">Recycling made rewarding.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Households and businesses can book pickups, track every request and help keep waste out of streets and waterways.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-3 lg:justify-start">
              <Link href="/dashboard" className={buttonVariants({ size: "lg" })}>Request a pickup</Link>
              <Link href="/categories" className={buttonVariants({ size: "lg", variant: "outline" })}>Sorting guide</Link>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4" aria-hidden>
            {categories.slice(0, 4).map(({ slug, name, icon: Icon }, i) => (
              <div key={slug} className={`rounded-3xl border bg-card p-6 shadow-md ${i % 2 ? "translate-y-6" : ""}`}>
                <Icon className="size-10 text-primary" />
                <p className="mt-6 font-semibold">{name}</p>
                <p className="text-sm text-muted-foreground">Sort and recycle</p>
              </div>
            ))}
          </div>
        </div>
      </div>
      <ImpactStats />
      <Section title="How it works" text="Four simple steps from your door to recycling.">
        <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(([title, text], i) => (
            <li key={title} className="rounded-2xl border bg-card p-6">
              <span className="grid size-8 place-items-center rounded-full bg-primary text-sm font-bold text-primary-foreground">{i + 1}</span>
              <h3 className="mt-3 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tinted title="Waste categories" text="Learn how to prepare each type of waste."><CategoryGrid /></Section>
      <Section title="Our services" text="Collection, sorting and recycling in one place."><ServiceGrid /></Section>
      <div className="mx-auto max-w-6xl px-4 pb-16">
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <h2 className="text-3xl font-bold">Ready to clear your waste?</h2>
          <p className="mt-2 opacity-90">Create a free account and book your first pickup.</p>
          <Link href="/register" className={buttonVariants({ size: "lg", variant: "secondary", className: "mt-6" })}>Get started</Link>
        </div>
      </div>
    </>
  );
}
