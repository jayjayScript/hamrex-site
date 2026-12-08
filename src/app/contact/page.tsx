import type { Metadata } from "next";
import { site, whatsappLink } from "@/lib/site";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Speak to a Hamrex advisor, book a free site inspection, or chat with our WhatsApp assistant for prices and availability.",
};

const channels = [
  {
    label: "Call us",
    value: site.phone,
    href: site.phoneHref,
    note: site.hours,
  },
  {
    label: "WhatsApp",
    value: "Chat with our assistant",
    href: whatsappLink("Hi Hamrex, I have a question about an estate."),
    note: "Instant replies on prices, locations and payment plans",
  },
  {
    label: "Email",
    value: site.email,
    href: `mailto:${site.email}`,
    note: "For documents, invoices and formal enquiries",
  },
];

export default function ContactPage() {
  return (
    <>
      <section className="border-b border-line/70 bg-sand/50">
        <div className="shell py-14 md:py-20">
          <p className="eyebrow text-emerald">Contact</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-[1.05] md:text-6xl">
            Talk to someone who knows the land
          </h1>
          <p className="mt-5 max-w-xl text-ink/65">
            Ask about a specific estate, request the current payment schedule, or
            book a free inspection. A real advisor answers — or our WhatsApp
            assistant, immediately.
          </p>
        </div>
      </section>

      <section className="shell grid gap-10 py-16 lg:grid-cols-[0.95fr_1.05fr]">
        <div>
          <div className="space-y-3">
            {channels.map((channel) => (
              <a
                key={channel.label}
                href={channel.href}
                target={channel.href.startsWith("http") ? "_blank" : undefined}
                rel={channel.href.startsWith("http") ? "noreferrer" : undefined}
                className="card group block p-5 transition hover:border-forest/40"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
                      {channel.label}
                    </p>
                    <p className="mt-1 text-base font-semibold text-ink">
                      {channel.value}
                    </p>
                    <p className="mt-1 text-xs text-ink/55">{channel.note}</p>
                  </div>
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    aria-hidden="true"
                    className="shrink-0 text-forest/60 transition group-hover:translate-x-1"
                  >
                    <path
                      d="M3 8h9M8.5 4l4 4-4 4"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </div>
              </a>
            ))}
          </div>

          <div className="mt-6 rounded-2xl border border-line/70 bg-white p-6">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/45">
              Office
            </p>
            <p className="mt-2 text-sm leading-relaxed text-ink/75">
              {site.address}
            </p>
            <p className="mt-2 text-xs text-ink/55">{site.hours}</p>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                site.address,
              )}`}
              target="_blank"
              rel="noreferrer"
              className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-forest"
            >
              Get directions <span aria-hidden="true">↗</span>
            </a>
          </div>

          <div className="mt-6 rounded-2xl bg-forest-deep p-6 text-paper">
            <p className="eyebrow text-gold">Fastest route</p>
            <p className="mt-2 text-sm leading-relaxed text-paper/70">
              Our WhatsApp assistant is connected to the live property database.
              Ask it for prices in a location and it answers from the same list
              this website uses.
            </p>
            <a
              href={whatsappLink(
                "Hi Hamrex, please share estates in my budget. My budget is ₦____ and I prefer ____.",
              )}
              target="_blank"
              rel="noreferrer"
              className="btn btn-light mt-4 w-full"
            >
              Start on WhatsApp
            </a>
          </div>
        </div>

        <div className="overflow-hidden rounded-[1.5rem] border border-line/70 bg-white">
          <iframe
            title="Hamrex Properties office location"
            src="https://maps.google.com/maps?q=124%20NTA%20Road%20Mgbuoba%20Port%20Harcourt&t=&z=14&ie=UTF8&iwloc=&output=embed"
            className="h-[320px] w-full border-0 md:h-[420px]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />

          <div className="p-6">
            <h2 className="text-2xl">Prefer to see it in person?</h2>
            <p className="mt-2 text-sm text-ink/60">
              Inspections run every working day. Tell us which estate and we will
              arrange transport from the office where possible.
            </p>
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <a
                href={whatsappLink(
                  "Hi Hamrex, I would like to book a site inspection. My preferred estate and date: ____",
                )}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary"
              >
                Book an inspection
              </a>
              <a href={site.phoneHref} className="btn btn-ghost">
                Call the office
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
