import { Building2, Cpu, Gift, House, Megaphone, Recycle } from "lucide-react";
import { services } from "@/lib/data";

// Same order as `services` in lib/data.js
const icons = [House, Building2, Recycle, Cpu, Megaphone, Gift];

export function ServiceGrid() {
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {services.map((s, i) => {
        const Icon = icons[i];
        return (
          <div key={s.title} className="rounded-2xl border bg-card p-6 transition hover:shadow-lg">
            <span className="grid size-12 place-items-center rounded-xl bg-primary/10 text-primary">
              <Icon className="size-6" aria-hidden />
            </span>
            <h3 className="mt-4 font-semibold">{s.title}</h3>
            <p className="mt-1 text-sm text-muted-foreground">{s.text}</p>
          </div>
        );
      })}
    </div>
  );
}
