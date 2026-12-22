import { createFileRoute } from "@tanstack/react-router";
import { Mail, MapPin, Phone } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { OpeningHours, PageIntro } from "@/components/Sections";
import { siteConfig } from "@/config/site";
export const Route = createFileRoute("/contact")({ head: () => ({ meta: [
  { title: `Contact & Hours — ${siteConfig.name}` }, { name: "description", content: `Find ${siteConfig.name}, view opening hours, or get in touch.` },
  { property: "og:title", content: `Contact & Hours — ${siteConfig.name}` }, { property: "og:description", content: siteConfig.address }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
]}), component: ContactPage });
function ContactPage() { return <SiteShell><PageIntro eyebrow="Come say hello" title="Find us" text="Drop in for coffee, settle in for dinner, or get in touch before your visit."/><section className="py-20 lg:py-28"><div className="mx-auto grid max-w-6xl gap-16 px-5 md:grid-cols-2 lg:px-8"><OpeningHours/><div className="bg-secondary p-8 md:p-12"><h2 className="font-display text-4xl">Get in touch</h2><div className="mt-8 space-y-7 text-sm"><a href={siteConfig.mapUrl} target="_blank" rel="noreferrer" className="flex gap-4"><MapPin className="shrink-0 text-primary" size={20}/><span>{siteConfig.address}</span></a><a href={`tel:${siteConfig.phone}`} className="flex gap-4"><Phone className="shrink-0 text-primary" size={20}/><span>{siteConfig.phone}</span></a><a href={`mailto:${siteConfig.email}`} className="flex gap-4"><Mail className="shrink-0 text-primary" size={20}/><span>{siteConfig.email}</span></a></div><div className="mt-12 aspect-[4/3] overflow-hidden"><img src={siteConfig.hero.image} alt="Velora Café & restaurant interior" width={1920} height={1200} loading="lazy" className="h-full w-full object-cover"/></div></div></div></section></SiteShell>; }
