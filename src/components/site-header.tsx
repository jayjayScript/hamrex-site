"use client";

import Link from "next/link";
import { useState } from "react";
import { nav, site, whatsappLink } from "@/lib/site";

function Logo() {
  return (
    <Link href="/" className="flex items-center gap-3" aria-label={`${site.name} home`}>
      <span className="relative grid size-10 place-items-center rounded-xl bg-forest">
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
        <span className="block text-[15px] font-semibold tracking-[0.22em] text-ink">
          HAMREX
        </span>
        <span className="mt-1 block text-[9px] font-medium tracking-[0.3em] text-ink/50">
          PROPERTIES
        </span>
      </span>
    </Link>
  );
}

export function SiteHeader() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-paper/85 backdrop-blur-md">
      <div className="shell flex h-16 items-center justify-between gap-6">
        <Logo />

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          {nav.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="text-sm text-ink/70 transition hover:text-ink"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-4 md:flex">
          <a
            href={site.phoneHref}
            className="text-sm font-medium text-ink/70 transition hover:text-ink"
          >
            {site.phone}
          </a>
          <a
            href={whatsappLink("Hi Hamrex, I would like to speak to an advisor.")}
            target="_blank"
            rel="noreferrer"
            className="btn btn-primary"
          >
            Talk to us
          </a>
        </div>

        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          className="grid size-10 place-items-center rounded-lg border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          aria-label="Toggle menu"
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            {open ? (
              <path
                d="M4 4l10 10M14 4L4 14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            ) : (
              <path
                d="M2 5h14M2 9h14M2 13h14"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
            )}
          </svg>
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-line/70 bg-paper md:hidden">
          <nav className="shell flex flex-col py-3" aria-label="Mobile">
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="border-b border-line/50 py-3 text-sm text-ink/80 last:border-0"
              >
                {item.label}
              </Link>
            ))}
            <div className="flex flex-col gap-2 py-4">
              <a href={site.phoneHref} className="btn btn-ghost">
                Call {site.phone}
              </a>
              <a
                href={whatsappLink("Hi Hamrex, I would like to speak to an advisor.")}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Chat on WhatsApp
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
