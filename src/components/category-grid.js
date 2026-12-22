import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { categories } from "@/lib/data";

const tones = {
  organic: "bg-lime-100 text-lime-700",
  plastic: "bg-sky-100 text-sky-700",
  paper: "bg-amber-100 text-amber-700",
  glass: "bg-teal-100 text-teal-700",
  metal: "bg-slate-200 text-slate-700",
  "e-waste": "bg-violet-100 text-violet-700",
  hazardous: "bg-rose-100 text-rose-700",
};

export function CategoryGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {categories.map(({ slug, name, summary, icon: Icon }) => (
        <Link key={slug} href={`/categories/${slug}`}
          className="group flex flex-col rounded-2xl border bg-card p-6 transition hover:-translate-y-1 hover:border-primary hover:shadow-lg">
          <span className={`grid size-12 place-items-center rounded-xl ${tones[slug]}`}>
            <Icon className="size-6" aria-hidden />
          </span>
          <h3 className="mt-4 font-semibold">{name}</h3>
          <p className="mt-1 flex-1 text-sm text-muted-foreground">{summary}</p>
          <span className="mt-4 flex items-center gap-1 text-sm font-medium text-primary">
            Sorting guide <ArrowRight className="size-4 transition group-hover:translate-x-1" aria-hidden />
          </span>
        </Link>
      ))}
    </div>
  );
}
