"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/logo";
import { ProfileMenu } from "@/components/profile-menu";
import { Button, buttonVariants } from "@/components/ui/button";
import { authClient } from "@/lib/auth-client";
import { navLinks } from "@/lib/data";
import { homeFor } from "@/lib/roles";

export function Navbar() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const { data: session } = authClient.useSession();
  const user = session?.user;
  const close = () => setOpen(false);

  async function logout() {
    await authClient.signOut();
    close();
    // eslint-disable-next-line @next/next/no-location-assign-relative-destination
    window.location.assign("/"); // full load, so protected pages do not redirect first
  }

  const links = navLinks.map((link) => {
    const active = link.href === "/" ? pathname === "/" : pathname.startsWith(link.href);
    return (
      <Link key={link.href} href={link.href} onClick={close} aria-current={active ? "page" : undefined}
        className={`text-sm font-medium hover:text-primary ${active ? "text-primary" : "text-muted-foreground"}`}>
        {link.label}
      </Link>
    );
  });

  const account = user ? (
    <>
      <Link href={homeFor(user.role)} onClick={close} className={buttonVariants({ variant: "outline" })}>
        Dashboard
      </Link>
      <ProfileMenu user={user} onNavigate={close} onLogout={logout} />
    </>
  ) : (
    <>
      <Link href="/login" onClick={close} className={buttonVariants({ variant: "outline" })}>Login</Link>
      <Link href="/register" onClick={close} className={buttonVariants()}>Register</Link>
    </>
  );

  return (
    <header className="sticky top-0 z-40 border-b bg-background/95 backdrop-blur">
      <nav className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4">
        <Logo />
        <div className="hidden items-center gap-8 md:flex">{links}</div>
        <div className="hidden items-center gap-2 md:flex">{account}</div>
        <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setOpen(!open)}
          aria-label="Toggle menu" aria-expanded={open}>
          {open ? <X /> : <Menu />}
        </Button>
      </nav>
      {open && (
        <div className="flex flex-col gap-4 border-t px-4 py-4 md:hidden">
          {links}
          <div className="flex gap-2">{account}</div>
        </div>
      )}
    </header>
  );
}
