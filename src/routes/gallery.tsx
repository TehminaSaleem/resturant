import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { CTA, GalleryGrid, PageIntro } from "@/components/Sections";
import { siteConfig } from "@/config/site";
export const Route = createFileRoute("/gallery")({ head: () => ({ meta: [
  { title: `Gallery — ${siteConfig.name}` }, { name: "description", content: `A look inside the dining room and kitchen at ${siteConfig.name}.` },
  { property: "og:title", content: `Gallery — ${siteConfig.name}` }, { property: "og:description", content: "Food, light, and good company at Velora Café & Restaurant." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
]}), component: GalleryPage });
function GalleryPage() { return <SiteShell><PageIntro eyebrow="A glimpse inside" title="Food, light, company" text="A collection of slow mornings, lively evenings, and the plates that bring everyone together."/><section className="py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><GalleryGrid/></div></section><CTA/></SiteShell>; }
