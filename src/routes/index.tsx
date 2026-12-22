import { createFileRoute } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { SiteShell } from "@/components/SiteShell";
import { CTA, Eyebrow, GalleryGrid, MenuCard, OpeningHours, Testimonials } from "@/components/Sections";
import { ButtonLink } from "@/components/ui/button";
import { siteConfig } from "@/config/site";

export const Route = createFileRoute("/")({
  head: () => ({ meta: [
    { title: siteConfig.seo.title }, { name: "description", content: siteConfig.seo.description },
    { property: "og:title", content: siteConfig.seo.title }, { property: "og:description", content: siteConfig.seo.description },
    { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" },
  ]}),
  component: HomePage,
});

function HomePage() {
  const featured = siteConfig.menu.categories.flatMap(c => c.items).filter(i => i.image).slice(0, 3);
  return <SiteShell>
    <section className="relative min-h-[calc(100svh-5rem)] overflow-hidden bg-ink text-paper">
      <img src={siteConfig.hero.image} alt="Sunlit Velora Café dining room" width={1920} height={1200} fetchPriority="high" className="absolute inset-0 h-full w-full object-cover opacity-70"/>
      <div className="absolute inset-0 bg-hero-overlay"/>
      <div className="relative mx-auto flex min-h-[calc(100svh-5rem)] max-w-7xl flex-col justify-end px-5 pb-16 pt-32 lg:px-8 lg:pb-24">
        <Eyebrow light>{siteConfig.hero.eyebrow}</Eyebrow>
        <h1 className="max-w-4xl whitespace-pre-line font-display text-6xl leading-[0.98] md:text-8xl lg:text-9xl">{siteConfig.hero.title}</h1>
        <div className="mt-8 flex max-w-3xl flex-col items-start justify-between gap-7 border-t border-paper/35 pt-7 md:flex-row md:items-end">
          <p className="max-w-xl text-base leading-7 text-paper/85 md:text-lg">{siteConfig.hero.subtitle}</p>
          <ButtonLink to="/reservation" variant="light">Reserve <ArrowRight size={16}/></ButtonLink>
        </div>
      </div>
    </section>

    <section className="py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8">
      <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end"><div><Eyebrow>From the kitchen</Eyebrow><h2 className="font-display text-5xl md:text-6xl">A few favourites</h2></div><ButtonLink to="/menu" variant="outline">View full menu <ArrowRight size={16}/></ButtonLink></div>
      <div className="mt-12 grid gap-6 md:grid-cols-3">{featured.map(item => <article key={item.name} className="group"><div className="aspect-[4/3] overflow-hidden"><img src={item.image} alt={item.name} width={1600} height={1200} loading="lazy" className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"/></div><MenuCard item={item}/></article>)}</div>
    </div></section>

    <section className="bg-secondary py-20 lg:py-28"><div className="mx-auto grid max-w-7xl items-center gap-12 px-5 lg:grid-cols-2 lg:gap-20 lg:px-8"><div className="relative"><img src={siteConfig.about.image} alt="Pistachio dessert at Velora" width={1600} height={1200} loading="lazy" className="aspect-[4/5] w-full object-cover"/><div className="absolute -bottom-5 -right-2 bg-primary p-5 text-primary-foreground sm:right-6"><span className="block font-display text-3xl">Daily</span><span className="text-[10px] uppercase tracking-[0.14em]">Made from scratch</span></div></div><div><Eyebrow>{siteConfig.about.eyebrow}</Eyebrow><h2 className="font-display text-5xl leading-tight md:text-6xl">{siteConfig.about.title}</h2><p className="mt-7 text-base leading-8 text-muted-foreground">{siteConfig.about.paragraphs[0]}</p><ButtonLink to="/about" variant="outline" className="mt-8">Our story <ArrowRight size={16}/></ButtonLink></div></div></section>

    <section className="py-20 lg:py-28"><div className="mx-auto max-w-7xl px-5 lg:px-8"><div className="mb-10 flex items-end justify-between gap-5"><div><Eyebrow>Seen at Sage</Eyebrow><h2 className="font-display text-5xl md:text-6xl">Food, light, company</h2></div><ButtonLink to="/gallery" variant="ghost" className="hidden sm:inline-flex">View gallery <ArrowRight size={16}/></ButtonLink></div><GalleryGrid limit={4}/></div></section>
    <Testimonials/>
    <section className="py-20 lg:py-28"><div className="mx-auto grid max-w-7xl gap-14 px-5 lg:grid-cols-2 lg:px-8"><OpeningHours/><div className="min-h-[420px] bg-secondary p-8 md:p-12"><Eyebrow>Find us</Eyebrow><p className="font-display text-4xl leading-tight">In the heart of the city,<br/>away from the rush.</p><div className="mt-16 border-l-2 border-primary pl-6"><p className="text-sm leading-7 text-muted-foreground">{siteConfig.address}</p><p className="mt-3 text-sm">{siteConfig.phone}</p></div></div></div></section>
    <CTA/>
  </SiteShell>;
}
