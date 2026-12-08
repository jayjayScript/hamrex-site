import Link from "next/link";
import { locations, shortNaira, cheapest } from "@/lib/estates";
import { site } from "@/lib/site";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-forest-deep text-paper/75">
      <div className="shell grid gap-12 py-16 md:grid-cols-12">
        <div className="md:col-span-5">
          <div className="flex items-center gap-3">
            <span className="relative grid size-10 place-items-center rounded-xl bg-paper/10">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <path
                  d="M7 5.5v13M17 5.5v13M7 12h10"
                  stroke="#fbf8f1"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
              <span className="absolute -right-0.5 -top-0.5 size-2 rounded-full bg-gold" />
            </span>
            <span className="leading-none">
              <span className="block text-[15px] font-semibold tracking-[0.22em] text-paper">
                HAMREX
              </span>
              <span className="mt-1 block text-[9px] font-medium tracking-[0.3em] text-paper/50">
                PROPERTIES
              </span>
            </span>
          </div>

          <p className="mt-6 max-w-sm text-sm leading-relaxed">
            Making housing accessible to all Africans. Verified land and homes in
            Rivers State, from {shortNaira(cheapest.price)}, with payment plans
            that respect your income.
          </p>

          <p className="mt-6 text-xs uppercase tracking-[0.18em] text-paper/45">
            {site.mission}
          </p>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/50">
            Explore
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <Link href="/properties" className="transition hover:text-paper">
                All properties
              </Link>
            </li>
            <li>
              <Link href="/#how" className="transition hover:text-paper">
                How it works
              </Link>
            </li>
            <li>
              <Link href="/about" className="transition hover:text-paper">
                About us
              </Link>
            </li>
            <li>
              <Link href="/contact" className="transition hover:text-paper">
                Contact
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-2">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/50">
            Locations
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            {locations.slice(0, 6).map((city) => (
              <li key={city}>
                <Link
                  href={`/properties?city=${encodeURIComponent(city)}`}
                  className="transition hover:text-paper"
                >
                  {city}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="md:col-span-3">
          <h3 className="text-[11px] font-semibold uppercase tracking-[0.18em] text-paper/50">
            Talk to us
          </h3>
          <ul className="mt-4 space-y-3 text-sm">
            <li>
              <a href={site.phoneHref} className="transition hover:text-paper">
                {site.phone}
              </a>
            </li>
            <li>
              <a href={`mailto:${site.email}`} className="transition hover:text-paper">
                {site.email}
              </a>
            </li>
            <li className="max-w-[15rem] leading-relaxed">{site.address}</li>
            <li className="text-paper/50">{site.hours}</li>
          </ul>
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="shell flex flex-col gap-3 py-6 text-xs text-paper/45 sm:flex-row sm:items-center sm:justify-between">
          <p>© 2026 Hamrex Properties. All rights reserved.</p>
          <div className="flex gap-5">
            {site.socials.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noreferrer"
                className="transition hover:text-paper"
              >
                {social.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
