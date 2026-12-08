import Link from "next/link";
import type { Metadata } from "next";
import { EstateCard } from "@/components/estate-card";
import { PlotArt } from "@/components/plot-art";
import {
  cheapest,
  estates,
  featured,
  formatNaira,
  getEstate,
  locationCounts,
  shortNaira,
} from "@/lib/estates";
import {
  reasons,
  services,
  site,
  stats,
  steps,
  testimonials,
  whatsappLink,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Verified land and homes in Port Harcourt",
  description: site.description,
};

const showcase = getEstate("belle-garden-estate") ?? cheapest;

export default function HomePage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-deep text-paper">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-60" />
        <div className="pointer-events-none absolute -right-40 top-0 size-[38rem] rounded-full bg-emerald/25 blur-[120px]" />

        <div className="shell relative grid gap-14 py-16 md:py-24 lg:grid-cols-[1.05fr_0.95fr] lg:items-center">
          <div>
            <p className="eyebrow rise flex items-center gap-3 text-gold">
              <span className="inline-block size-1.5 rounded-full bg-gold" />
              Port Harcourt · Rivers State
            </p>

            <h1 className="rise mt-6 text-balance text-5xl leading-[0.95] md:text-6xl lg:text-7xl">
              Buy today.
              <br />
              <span className="italic text-gold">Build</span> tomorrow.
            </h1>

            <p className="rise-2 mt-6 max-w-xl text-pretty text-base leading-relaxed text-paper/70 md:text-lg">
              Verified estate plots and finished homes across Port Harcourt,
              Isiokpo, Elele and Igwuruta — from {shortNaira(cheapest.price)}.
              Pay outright or spread it across an agreed plan, then build on your
              own schedule.
            </p>

            <div className="rise-3 mt-9 flex flex-col gap-3 sm:flex-row">
              <Link href="/properties" className="btn btn-light">
                Browse {estates.length} properties
              </Link>
              <a
                href={whatsappLink(
                  "Hi Hamrex, I would like to know more about your estates.",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-on-dark"
              >
                Ask us on WhatsApp
              </a>
            </div>

            <dl className="rise-3 mt-12 grid max-w-lg grid-cols-3 gap-6 border-t border-paper/15 pt-6">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-paper/45">
                  Estates
                </dt>
                <dd className="mt-1 font-display text-2xl">{estates.length}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-paper/45">
                  Locations
                </dt>
                <dd className="mt-1 font-display text-2xl">{locationCounts.length}</dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.18em] text-paper/45">
                  Entry from
                </dt>
                <dd className="mt-1 font-display text-2xl">
                  {shortNaira(cheapest.price)}
                </dd>
              </div>
            </dl>
          </div>

          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div className="absolute -left-6 top-10 hidden h-4/5 w-full rounded-[1.5rem] border border-paper/15 sm:block" />
            <div className="relative rounded-[1.5rem] border border-paper/15 bg-forest/70 p-3 shadow-[0_40px_80px_-40px_rgba(0,0,0,0.7)] backdrop-blur">
              <div className="overflow-hidden rounded-[1.1rem] bg-paper text-ink">
                <PlotArt seed={showcase.id} className="h-48 w-full" />
                <div className="space-y-4 p-6">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-emerald">
                        Live from the portfolio
                      </p>
                      <h2 className="mt-2 text-2xl">{showcase.title}</h2>
                      <p className="mt-1 text-sm text-ink/60">
                        {showcase.area}, {showcase.city}
                      </p>
                    </div>
                    <span className="whitespace-nowrap rounded-full bg-forest px-3 py-1.5 text-xs font-semibold text-paper">
                      {formatNaira(showcase.price)}
                    </span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {showcase.features.map((feature) => (
                      <span
                        key={feature}
                        className="rounded-full border border-line px-2.5 py-1 text-[11px] text-ink/70"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link
                    href={`/properties/${showcase.id}`}
                    className="btn btn-primary w-full"
                  >
                    View this estate
                  </Link>
                </div>
              </div>
            </div>

            <div className="absolute -top-5 left-6 hidden items-center gap-3 rounded-2xl border border-paper/15 bg-forest-deep/95 px-4 py-3 shadow-lg backdrop-blur sm:flex">
              <span className="grid size-9 place-items-center rounded-full bg-gold/20 text-gold">
                <svg width="16" height="16" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M5 10.5l3.2 3.2L15 7"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-xs font-semibold text-paper">Title verified</p>
                <p className="text-[11px] text-paper/50">
                  Deed, survey and allocation
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-line/70 bg-sand/60">
        <div className="shell grid gap-6 py-8 sm:grid-cols-2 lg:grid-cols-4">
          {[
            ["Verified titles", "Checked before listing"],
            ["Payment plans", "From ₦500,000 to start"],
            ["Free inspection", "Walk the land before you pay"],
            ["Documents issued", "Deed and survey as standard"],
          ].map(([title, body]) => (
            <div key={title} className="flex items-start gap-3">
              <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-forest/10 text-forest">
                <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                  <path
                    d="M4 10.5l4 4L16 6"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{title}</p>
                <p className="text-xs text-ink/55">{body}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow text-emerald">Featured estates</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              A portfolio built for real budgets
            </h2>
            <p className="mt-4 text-ink/65">
              From {formatNaira(cheapest.price)} entry plots in Elele to finished
              homes in Igwuruta. Every price below is live inventory, not a
              brochure sample.
            </p>
          </div>
          <Link href="/properties" className="btn btn-ghost">
            See all {estates.length} properties
          </Link>
        </div>

        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featured.map((estate) => (
            <EstateCard key={estate.id} estate={estate} />
          ))}
        </div>
      </section>

      <section id="how" className="bg-forest text-paper">
        <div className="shell py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="eyebrow text-gold">How it works</p>
              <h2 className="mt-3 text-4xl md:text-5xl">
                Three steps from shortlist to survey plan
              </h2>
              <p className="mt-4 max-w-md text-paper/65">
                No hidden stages. You know the estate, the schedule and the
                documents before money changes hands.
              </p>
              <a
                href={whatsappLink(
                  "Hi Hamrex, I would like to book a free site inspection.",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-light mt-8"
              >
                Book a free inspection
              </a>
            </div>

            <ol className="space-y-4">
              {steps.map((step) => (
                <li
                  key={step.number}
                  className="rounded-2xl border border-paper/15 bg-paper/[0.04] p-6"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="font-display text-2xl text-gold">
                      {step.number}
                    </span>
                    <div>
                      <h3 className="text-xl text-paper">{step.title}</h3>
                      <p className="mt-2 text-sm leading-relaxed text-paper/60">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:items-center">
          <div className="order-2 grid gap-4 sm:grid-cols-2 lg:order-1">
            {locationCounts.map((entry) => (
              <Link
                key={entry.city}
                href={`/properties?city=${encodeURIComponent(entry.city)}`}
                className="card group flex items-center justify-between p-5 transition hover:border-forest/40"
              >
                <div>
                  <p className="text-base font-semibold text-ink">{entry.city}</p>
                  <p className="text-xs text-ink/55">
                    {entry.count} {entry.count === 1 ? "property" : "properties"}
                  </p>
                </div>
                <svg
                  width="16"
                  height="16"
                  viewBox="0 0 16 16"
                  fill="none"
                  aria-hidden="true"
                  className="text-forest/60 transition group-hover:translate-x-1"
                >
                  <path
                    d="M3 8h9M8.5 4l4 4-4 4"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            ))}
          </div>

          <div className="order-1 lg:order-2">
            <p className="eyebrow text-emerald">Where we build</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Eight locations, one growth story
            </h2>
            <p className="mt-4 text-ink/65">
              Our land sits along the routes Port Harcourt is actually expanding
              into: the Wigwe University corridor at Isiokpo, the Elele express
              axis, the airport belt at Omagwa, and the university belt at
              Aluu/Choba.
            </p>
            <p className="mt-4 text-ink/65">
              That is why we publish every price openly. You can compare locations
              on value rather than on sales talk.
            </p>
            <Link href="/properties" className="btn btn-primary mt-8">
              Compare locations
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-sand/70 py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="eyebrow text-emerald">The payment plan</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Start with ₦500,000, not the full price
            </h2>
            <p className="mt-4 text-ink/65">
              Choose the plan that matches your cash flow. The schedule is agreed
              and documented before your first payment, and allocation is released
              on completion.
            </p>
          </div>

          <div className="mt-10 grid gap-4 md:grid-cols-3">
            {[
              {
                term: "Outright",
                detail: "Best price, immediate allocation",
                note: "Pay in full and receive your documents the same week.",
              },
              {
                term: "Instalments",
                detail: "Spread across an agreed schedule",
                note: "Monthly or quarterly payments, with the term fixed in writing before you start.",
              },
              {
                term: "Buy and build",
                detail: "Land now, construction later",
                note: "Complete the plot payments first, then build with our construction team.",
              },
            ].map((plan) => (
              <div key={plan.term} className="card p-6">
                <p className="eyebrow text-emerald">{plan.detail}</p>
                <p className="mt-3 font-display text-3xl">{plan.term}</p>
                <p className="mt-3 text-sm text-ink/60">{plan.note}</p>
              </div>
            ))}
          </div>

          <p className="mt-6 text-xs text-ink/50">
            Plans are subject to the estate price list in force on the day you
            reserve. Ask for the current schedule before paying.
          </p>
        </div>
      </section>

      <section className="shell py-20">
        <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
          <div>
            <p className="eyebrow text-emerald">What we do</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              More than a plot sale
            </h2>
            <p className="mt-4 text-ink/65">
              Hamrex is a subsidiary of the Hamrex Group. We acquire, develop and
              sell verified land — then stay involved for the letting, management
              and construction that follows.
            </p>
            <div className="mt-8 grid grid-cols-2 gap-6">
              {stats.slice(0, 2).map((stat) => (
                <div key={stat.label}>
                  <p className="font-display text-3xl text-forest">{stat.value}</p>
                  <p className="mt-1 text-xs text-ink/55">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>

          <ul className="grid gap-3 sm:grid-cols-2">
            {services.map((service) => (
              <li key={service.title} className="card p-5">
                <p className="text-sm font-semibold text-ink">{service.title}</p>
                <p className="mt-2 text-xs leading-relaxed text-ink/60">
                  {service.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-y border-line/70 bg-paper">
        <div className="shell grid gap-12 py-20 lg:grid-cols-[1fr_1fr]">
          <div>
            <p className="eyebrow text-emerald">Why Hamrex</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              The part that protects your money
            </h2>
            <ul className="mt-8 space-y-6">
              {reasons.map((reason) => (
                <li key={reason.title} className="flex gap-4">
                  <span className="mt-1 grid size-6 shrink-0 place-items-center rounded-full bg-emerald/10 text-emerald">
                    <svg width="12" height="12" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                      <path
                        d="M4 10.5l4 4L16 6"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>
                  <div>
                    <p className="text-base font-semibold text-ink">{reason.title}</p>
                    <p className="mt-1 text-sm text-ink/60">{reason.body}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-4">
            {testimonials.map((testimonial) => (
              <figure
                key={testimonial.name}
                className="rounded-2xl border border-line/70 bg-sand/40 p-6"
              >
                <blockquote className="text-[15px] leading-relaxed text-ink/80">
                  “{testimonial.quote}”
                </blockquote>
                <figcaption className="mt-4 text-xs">
                  <span className="font-semibold text-ink">{testimonial.name}</span>
                  <span className="text-ink/50"> · {testimonial.role}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="relative overflow-hidden rounded-[2rem] bg-forest-deep px-6 py-14 text-paper md:px-14">
          <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
          <div className="relative grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <p className="eyebrow text-gold">Ready when you are</p>
              <h2 className="mt-3 text-4xl md:text-5xl">
                Find the plot. Keep the plan.
              </h2>
              <p className="mt-4 max-w-lg text-paper/65">
                Tell us your budget and preferred location. We will send the
                matching estates and the current payment schedule — no pressure,
                no site visit required to see prices.
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <a
                href={whatsappLink(
                  "Hi Hamrex, my budget is about ₦ and I am interested in ____. Please share matching estates and the payment plan.",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-light w-full"
              >
                Chat on WhatsApp
              </a>
              <a href={site.phoneHref} className="btn btn-on-dark w-full">
                Call {site.phone}
              </a>
              <Link href="/contact" className="btn btn-on-dark w-full">
                Book a site inspection
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
