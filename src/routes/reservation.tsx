import { createFileRoute } from "@tanstack/react-router";
import { CalendarDays, Check } from "lucide-react";
import { useState, type FormEvent, type ReactNode } from "react";
import { SiteShell } from "@/components/SiteShell";
import { Eyebrow } from "@/components/Sections";
import { Button } from "@/components/ui/button";
import { siteConfig } from "@/config/site";
export const Route = createFileRoute("/reservation")({
  head: () => ({
    meta: [
      { title: `Reserve a Table — ${siteConfig.name}` },
      { name: "description", content: `Request a table at ${siteConfig.name}.` },
      { property: "og:title", content: `Reserve a Table — ${siteConfig.name}` },
      { property: "og:description", content: siteConfig.reservation.description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: ReservationPage,
});
function ReservationPage() {
  const [sent, setSent] = useState(false);
  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSent(true);
  }
  return (
    <SiteShell>
      <section className="grid min-h-[calc(100svh-5rem)] lg:grid-cols-2">
        <div className="relative hidden min-h-full lg:block">
          <img
            src={siteConfig.hero.image}
            alt="Dining room ready for evening service"
            width={1920}
            height={1200}
            className="absolute inset-0 h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-ink/30" />
        </div>
        <div className="flex items-center px-5 py-16 md:px-14 lg:px-16">
          <div className="mx-auto w-full max-w-xl">
            <Eyebrow>{siteConfig.reservation.eyebrow}</Eyebrow>
            <h1 className="font-display text-5xl md:text-6xl">{siteConfig.reservation.title}</h1>
            <p className="mt-5 leading-7 text-muted-foreground">
              {siteConfig.reservation.description}
            </p>
            {sent ? (
              <div className="mt-10 border border-border bg-secondary p-8 text-center">
                <span className="mx-auto grid size-12 place-items-center rounded-full bg-primary text-primary-foreground">
                  <Check />
                </span>
                <h2 className="mt-5 font-display text-3xl">Request received</h2>
                <p className="mt-3 text-sm leading-6 text-muted-foreground">
                  Thank you. We’ll contact you shortly to confirm your table.
                </p>
                <Button className="mt-6" onClick={() => setSent(false)}>
                  Make another request
                </Button>
              </div>
            ) : (
              <form onSubmit={submit} className="mt-10 grid gap-5 sm:grid-cols-2">
                <Field label="Name">
                  <input
                    required
                    name="name"
                    autoComplete="name"
                    className="form-input"
                    placeholder="Your name"
                  />
                </Field>
                <Field label="Email">
                  <input
                    required
                    type="email"
                    name="email"
                    autoComplete="email"
                    className="form-input"
                    placeholder="you@example.com"
                  />
                </Field>
                <Field label="Date">
                  <input required type="date" name="date" className="form-input" />
                </Field>
                <Field label="Time">
                  <select required name="time" className="form-input">
                    <option value="">Select a time</option>
                    <option>12:30 pm</option>
                    <option>2:00 pm</option>
                    <option>6:30 pm</option>
                    <option>8:00 pm</option>
                    <option>9:30 pm</option>
                  </select>
                </Field>
                <Field label="Guests">
                  <select required name="guests" className="form-input">
                    <option>2 guests</option>
                    <option>3 guests</option>
                    <option>4 guests</option>
                    <option>5 guests</option>
                    <option>6 guests</option>
                    <option>7 guests</option>
                  </select>
                </Field>
                <Field label="Phone">
                  <input
                    required
                    type="tel"
                    name="phone"
                    autoComplete="tel"
                    className="form-input"
                    placeholder="Your number"
                  />
                </Field>
                <label className="sm:col-span-2">
                  <span className="form-label">
                    A note for us <span className="text-muted-foreground">(optional)</span>
                  </span>
                  <textarea
                    name="note"
                    rows={4}
                    className="form-input resize-none"
                    placeholder="Dietary needs or a special occasion?"
                  />
                </label>
                <div className="sm:col-span-2">
                  <Button type="submit" className="w-full">
                    <CalendarDays size={16} /> Request a table
                  </Button>
                  <p className="mt-4 text-center text-xs text-muted-foreground">
                    {siteConfig.reservation.note}
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label>
      <span className="form-label">{label}</span>
      {children}
    </label>
  );
}
