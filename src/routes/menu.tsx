import { createFileRoute } from "@tanstack/react-router";
import { SiteShell } from "@/components/SiteShell";
import { CTA, MenuCard, PageIntro } from "@/components/Sections";
import { siteConfig } from "@/config/site";
export const Route = createFileRoute("/menu")({ head: () => ({ meta: [
  { title: `Menu — ${siteConfig.name}` }, { name: "description", content: `Explore seasonal breakfast, lunch, dinner and drinks at ${siteConfig.name}.` },
  { property: "og:title", content: `Menu — ${siteConfig.name}` }, { property: "og:description", content: siteConfig.menu.intro }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
]}), component: MenuPage });
function MenuPage() { return <SiteShell><PageIntro eyebrow="Eat & drink" title="Our menu" text={siteConfig.menu.intro}/><section className="py-20 lg:py-28"><div className="mx-auto max-w-6xl px-5 lg:px-8">{siteConfig.menu.categories.map((category, index) => <div key={category.name} className={`grid gap-8 ${index ? "mt-20" : ""} lg:grid-cols-[0.35fr_0.65fr]`}><div><p className="font-display text-4xl">{category.name}</p><p className="mt-2 text-xs uppercase tracking-[0.14em] text-primary">{category.description}</p></div><div>{category.items.map(item => <MenuCard key={item.name} item={item}/>)}</div></div>)}</div></section><CTA/></SiteShell>; }
