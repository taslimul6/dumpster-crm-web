import Image from "next/image";
import Link from "next/link";
import {
  BadgeCheck, ClipboardList, CreditCard, Droplets, Leaf, MapPin, Recycle, ShieldCheck, Sprout, Truck, TreePine, Wind,
} from "lucide-react";
import { CategoryGrid } from "@/components/category-grid";
import { ImpactStats } from "@/components/impact-stats";
import { Section } from "@/components/section";
import { buttonVariants } from "@/components/ui/button";

const reasons = [
  [Truck, "Doorstep pickup", "Choose a date and time slot; an operator comes to you."],
  [BadgeCheck, "Tracked every step", "See each request move from submitted to recycled."],
  [Recycle, "Real recycling records", "Loads are weighed and sorted, not just dumped."],
  [ShieldCheck, "Safe handling", "E-waste and hazardous items are collected separately."],
];

const steps = [
  [ClipboardList, "Submit a request", "Tell us the waste type, weight and address."],
  [BadgeCheck, "Admin approves", "The request is checked and an operator assigned."],
  [Truck, "Operator collects", "Your waste is picked up at the agreed time."],
  [CreditCard, "Pay the fee", "Pay the collection fee for your pickup."],
  [Recycle, "Sort and recycle", "Material is sorted and sent back into use."],
];

const awareness = [
  [TreePine, "Save trees", "Recycling paper reduces the demand for freshly cut wood."],
  [Droplets, "Protect water", "Waste kept out of drains and canals cuts flooding and pollution."],
  [Wind, "Cleaner air", "Not burning rubbish means less smoke in your neighbourhood."],
  [Sprout, "Feed the soil", "Composted food and garden waste returns nutrients to the ground."],
];

const faqs = [
  ["Who can request a pickup?", "Any household or business with a customer account."],
  ["How should I prepare my waste?", "Keep categories separate, clean and dry. Each category page has a tip."],
  ["Can I cancel a request?", "Yes, any time before it has been collected."],
  ["What if I see illegal dumping?", "Report it from your dashboard with the location and what you saw."],
];

function IconCards({ items, className }) {
  return (
    <div className={`grid gap-5 sm:grid-cols-2 ${className}`}>
      {items.map(([Icon, title, text]) => (
        <div key={title} className="rounded-2xl border bg-card p-6 text-center">
          <span className="mx-auto grid size-14 place-items-center rounded-full bg-primary/10 text-primary">
            <Icon className="size-7" aria-hidden />
          </span>
          <h3 className="mt-4 font-semibold">{title}</h3>
          <p className="mt-1 text-sm text-muted-foreground">{text}</p>
        </div>
      ))}
    </div>
  );
}

export default function Home() {
  return (
    <>
      <div className="bg-gradient-to-br from-primary/15 via-primary/5 to-background">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 lg:grid-cols-2">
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
              <Link href="/dashboard/request-pickup" className={buttonVariants({ size: "lg" })}>Request Waste Pickup</Link>
              <Link href="/services" className={buttonVariants({ size: "lg", variant: "outline" })}>Explore Services</Link>
            </div>
          </div>
          <Image src="/banner.svg" alt="A recycling truck beside colour-coded waste bins" width={640} height={420}
            unoptimized preload className="h-auto w-full drop-shadow-xl" />
        </div>
      </div>

      <Section title="Waste categories" text="What we collect and how to prepare it.">
        <CategoryGrid />
      </Section>
      <Section tinted title="Why choose us?" text="Collection you can rely on, recycling you can see.">
        <IconCards items={reasons} className="lg:grid-cols-4" />
      </Section>
      <Section title="How it works" text="From your request to recycled material in five steps.">
        <ol className="grid gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {steps.map(([Icon, title, text], i) => (
            <li key={title} className="relative rounded-2xl border bg-card p-5 text-center">
              <span className="absolute left-3 top-3 text-2xl font-bold text-primary/30">{i + 1}</span>
              <span className="mx-auto grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
                <Icon className="size-8" aria-hidden />
              </span>
              <h3 className="mt-4 font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{text}</p>
            </li>
          ))}
        </ol>
      </Section>
      <Section tinted title="Recycling awareness" text="Small habits at home make a visible difference outside.">
        <IconCards items={awareness} className="lg:grid-cols-4" />
      </Section>
      <Section title="Our impact" text="Live totals from completed collections.">
        <ImpactStats />
      </Section>
      <Section tinted title="Frequently asked questions">
        <div className="mx-auto max-w-2xl space-y-3">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border bg-card p-4">
              <summary className="cursor-pointer font-medium">{q}</summary>
              <p className="mt-2 text-sm text-muted-foreground">{a}</p>
            </details>
          ))}
        </div>
      </Section>
      <div className="mx-auto max-w-6xl px-4 py-16">
        <div className="rounded-3xl bg-primary px-6 py-12 text-center text-primary-foreground">
          <MapPin className="mx-auto size-8" aria-hidden />
          <h2 className="mt-3 text-3xl font-bold">Ready to clear your waste?</h2>
          <p className="mt-2 opacity-90">Create a free account and book your first pickup.</p>
          <Link href="/register" className={buttonVariants({ size: "lg", variant: "secondary", className: "mt-6" })}>Get started</Link>
        </div>
      </div>
    </>
  );
}
