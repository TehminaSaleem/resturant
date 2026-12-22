import { Link } from "@tanstack/react-router";
import { Menu, X } from "lucide-react";
import { useState, type ReactNode } from "react";
import { siteConfig } from "@/config/site";
import { Button, ButtonLink } from "@/components/ui/button";

export function SiteShell({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  return <div className="min-h-screen bg-background text-foreground">
    <header className="sticky top-0 z-50 border-b border-border/70 bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 lg:px-8">
        <Link to="/" className="group flex items-center gap-3" aria-label={`${siteConfig.name} home`}>
          <span className="grid size-10 place-items-center rounded-full border border-primary font-display text-sm text-primary">{siteConfig.monogram}</span>
          <span><strong className="block font-display text-xl font-medium leading-none">{siteConfig.name}</strong><span className="mt-1 hidden text-[9px] uppercase tracking-[0.2em] text-muted-foreground sm:block">Restaurant & Café</span></span>
        </Link>
        <nav className="hidden items-center gap-7 lg:flex" aria-label="Main navigation">
          {siteConfig.navigation.map((item) => <Link key={item.href} to={item.href} activeProps={{ className: "text-primary" }} className="text-xs font-semibold uppercase tracking-[0.12em] text-foreground/70 transition-colors hover:text-primary">{item.label}</Link>)}
        </nav>
        <div className="hidden lg:block"><ButtonLink to="/reservation">Reserve a table</ButtonLink></div>
        <Button variant="ghost" className="size-11 px-0 lg:hidden" aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)}>{open ? <X size={20}/> : <Menu size={20}/>}</Button>
      </div>
      {open && <nav className="border-t border-border bg-background px-5 py-6 lg:hidden" aria-label="Mobile navigation">
        <div className="mx-auto flex max-w-7xl flex-col gap-1">{siteConfig.navigation.map((item) => <Link key={item.href} to={item.href} onClick={() => setOpen(false)} className="border-b border-border py-3 font-display text-2xl">{item.label}</Link>)}<ButtonLink to="/reservation" className="mt-5" >Reserve a table</ButtonLink></div>
      </nav>}
    </header>
    <main>{children}</main>
    <Footer />
  </div>;
}

function Footer() {
  return <footer className="bg-ink text-paper">
    <div className="mx-auto grid max-w-7xl gap-12 px-5 py-16 md:grid-cols-2 lg:grid-cols-4 lg:px-8">
      <div className="lg:col-span-2"><p className="font-display text-3xl">{siteConfig.name}</p><p className="mt-4 max-w-sm text-sm leading-7 text-paper/65">{siteConfig.description}</p></div>
      <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Visit</p><address className="mt-4 text-sm not-italic leading-7 text-paper/70">{siteConfig.address}<br/><a href={`tel:${siteConfig.phone}`} className="hover:text-paper">{siteConfig.phone}</a><br/><a href={`mailto:${siteConfig.email}`} className="hover:text-paper">{siteConfig.email}</a></address></div>
      <div><p className="text-xs font-semibold uppercase tracking-[0.16em] text-brass">Follow</p><div className="mt-4 flex flex-col gap-3 text-sm text-paper/70">{siteConfig.socials.map(s => <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-paper">{s.label}</a>)}</div></div>
    </div>
    <div className="border-t border-paper/10 px-5 py-6 text-center text-xs text-paper/45">© {new Date().getFullYear()} {siteConfig.name}. Made with care.</div>
  </footer>;
}
