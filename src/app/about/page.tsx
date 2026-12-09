import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { estates, locationCounts, shortNaira, cheapest } from "@/lib/estates";
import { sitePhotos } from "@/lib/estate-media";
import { reasons, site, stats, team, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "About us",
  description:
    "Hamrex Properties is a subsidiary of the Hamrex Group, acquiring, developing and selling verified land across Rivers State with a mission of one million landlords by 2050.",
};

export default function AboutPage() {
  return (
    <>
      <section className="relative overflow-hidden bg-forest-deep text-paper">
        <div className="grid-lines pointer-events-none absolute inset-0 opacity-50" />
        <div className="shell relative py-16 md:py-24">
          <p className="eyebrow text-gold">About Hamrex</p>
          <h1 className="mt-4 max-w-3xl text-4xl leading-[1.02] md:text-6xl">
            We buy land carefully, so you can buy it confidently.
          </h1>
          <p className="mt-6 max-w-2xl text-paper/70">
            Hamrex Properties is a subsidiary of the Hamrex Group. We acquire,
            develop and sell verified land — {estates.length} estates across{" "}
            {locationCounts.length} locations in Rivers State, from{" "}
            {shortNaira(cheapest.price)}.
          </p>

          <div className="mt-12 grid gap-8 border-t border-paper/15 pt-8 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-display text-4xl text-gold">{stat.value}</p>
                <p className="mt-2 max-w-[14rem] text-xs leading-relaxed text-paper/55">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr]">
          <div>
            <p className="eyebrow text-emerald">Our mission</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              One million landlords by 2050
            </h2>
          </div>
          <div className="space-y-5 text-ink/70">
            <p>
              Land in Nigeria is often sold on trust and settled on paperwork that
              arrives years later, if at all. That gap is where most first-time
              buyers lose money — and it is the problem this company was built to
              close.
            </p>
            <p>
              We start with the title. Every estate we list has its ownership
              trail reviewed by our legal counsel before a single plot is offered.
              Then we publish the price, agree a payment schedule in writing, and
              hand over the deed of assignment, survey plan and allocation letter
              as standard.
            </p>
            <p>
              The goal is not one transaction. It is a generation of Nigerians who
              own land they can build on, rent out, or pass down — one million of
              them by 2050.
            </p>
          </div>
        </div>
      </section>

      <section className="shell pb-20">
        <div className="grid gap-4 md:grid-cols-[1.15fr_0.85fr]">
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-line/70">
            <Image
              src={sitePhotos.inspection.src}
              alt={sitePhotos.inspection.alt}
              fill
              sizes="(min-width: 768px) 60vw, 100vw"
              className="object-cover"
            />
            <p className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
              Allocation day · Citycore Estate
            </p>
          </div>
          <div className="relative aspect-[16/10] overflow-hidden rounded-[1.5rem] border border-line/70 md:aspect-auto">
            <Image
              src={sitePhotos.survey.src}
              alt={sitePhotos.survey.alt}
              fill
              sizes="(min-width: 768px) 35vw, 100vw"
              className="object-cover"
            />
            <p className="absolute bottom-4 left-4 rounded-full bg-paper/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink backdrop-blur">
              Surveyed and pegged before sale
            </p>
          </div>
        </div>
      </section>

      <section className="bg-sand/60 py-20">
        <div className="shell">
          <div className="max-w-2xl">
            <p className="eyebrow text-emerald">How we work</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              Four promises we put in writing
            </h2>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {reasons.map((reason, index) => (
              <div key={reason.title} className="card p-6">
                <span className="font-display text-xl text-clay">
                  0{index + 1}
                </span>
                <h3 className="mt-3 text-xl">{reason.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/60">
                  {reason.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="shell py-20">
        <div className="flex flex-wrap items-end justify-between gap-6">
          <div className="max-w-xl">
            <p className="eyebrow text-emerald">The team</p>
            <h2 className="mt-3 text-4xl md:text-5xl">
              People you will actually meet
            </h2>
            <p className="mt-4 text-ink/65">
              A compact team across sales, legal, site management and
              administration — the same faces from first inspection to handover.
            </p>
          </div>
          <Link href="/contact" className="btn btn-primary">
            Book an inspection
          </Link>
        </div>

        <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {team.map((member) => (
            <li key={member.name} className="card flex items-center gap-4 p-5">
              <span className="grid size-12 shrink-0 place-items-center rounded-full bg-forest/10 font-display text-lg text-forest">
                {member.name
                  .replace("Barr. ", "")
                  .split(" ")
                  .slice(0, 2)
                  .map((part) => part[0])
                  .join("")}
              </span>
              <div>
                <p className="text-sm font-semibold text-ink">{member.name}</p>
                <p className="text-xs text-ink/55">{member.role}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="shell pb-20">
        <div className="rounded-[2rem] border border-line/70 bg-white p-8 md:p-12">
          <div className="grid gap-8 md:grid-cols-[1.2fr_0.8fr] md:items-center">
            <div>
              <h2 className="text-3xl md:text-4xl">Visit us in Mgbuoba</h2>
              <p className="mt-3 text-sm text-ink/60">{site.address}</p>
              <p className="mt-1 text-sm text-ink/60">
                {site.hours} · {site.phone}
              </p>
            </div>
            <div className="flex flex-col gap-2">
              <a
                href={whatsappLink("Hi Hamrex, I would like to visit your office.")}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Message the team
              </a>
              <Link href="/properties" className="btn btn-ghost">
                Browse properties
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
