import { Suspense } from "react";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { Logo } from "@/components/logo";
import { getCategories } from "@/lib/categories";
import { navLinks, site } from "@/lib/data";

// The current X logo.
function XLogo() {
  return (
    <svg viewBox="0 0 24 24" role="img" aria-label="X" className="mt-0.5 size-4 fill-current">
      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24h-6.657l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
    </svg>
  );
}

function Column({ title, children }) {
  return (
    <div>
      <h2 className="mb-3 text-sm font-semibold">{title}</h2>
      <ul className="space-y-2 text-sm text-muted-foreground">{children}</ul>
    </div>
  );
}

async function CategoryLinks() {
  const categories = await getCategories();
  return (categories || []).map((c) => (
    <li key={c.slug}><Link href={`/waste-categories/${c.slug}`} className="hover:text-primary">{c.name}</Link></li>
  ));
}

export function Footer() {
  return (
    <footer className="mt-auto border-t bg-muted/50">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div className="space-y-3">
          <Logo />
          <p className="text-sm text-muted-foreground">
            {site.tagline} We help you dispose of waste properly and recycle more.
          </p>
        </div>
        <Column title="Quick links">
          {navLinks.map((l) => (
            <li key={l.href}><Link href={l.href} className="hover:text-primary">{l.label}</Link></li>
          ))}
        </Column>
        <Column title="Waste categories">
          <li><Link href="/waste-categories" className="hover:text-primary">All categories</Link></li>
          <Suspense>
            <CategoryLinks />
          </Suspense>
        </Column>
        <Column title="Contact us">
          <li className="flex gap-2"><MapPin className="size-4 shrink-0" aria-hidden />{site.address}</li>
          <li className="flex gap-2"><Mail className="size-4 shrink-0" aria-hidden />
            <a href={`mailto:${site.email}`} className="hover:text-primary">{site.email}</a></li>
          <li className="flex gap-2"><Phone className="size-4 shrink-0" aria-hidden />
            <a href={`tel:${site.phone.replace(/[^+\d]/g, "")}`} className="hover:text-primary">{site.phone}</a></li>
          <li className="flex flex-wrap gap-3 pt-2">
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-primary">{s.label === "X" ? <XLogo /> : s.label}</a>
            ))}
          </li>
        </Column>
      </div>
      <div className="border-t">
        <div className="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-4 text-sm text-muted-foreground sm:flex-row sm:justify-between">
          <p>© 2026 {site.name}. All rights reserved.</p>
          <div className="flex gap-4">
            <Link href="/privacy" className="hover:text-primary">Privacy Policy</Link>
            <Link href="/terms" className="hover:text-primary">Terms and Conditions</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
