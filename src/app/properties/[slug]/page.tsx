import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { EstateCard } from "@/components/estate-card";
import { PlotArt } from "@/components/plot-art";
import { estatePhoto } from "@/lib/estate-media";
import {
  estates,
  formatNaira,
  getEstate,
  relatedEstates,
  typeLabel,
} from "@/lib/estates";
import { site, whatsappLink } from "@/lib/site";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return estates.map((estate) => ({ slug: estate.id }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const estate = getEstate(slug);
  if (!estate) return { title: "Estate not found" };

  return {
    title: `${estate.title}, ${estate.city}`,
    description: `${estate.title} in ${estate.area}, ${estate.city} — ${formatNaira(
      estate.price,
    )}. ${estate.description}`,
    openGraph: {
      title: `${estate.title} — ${formatNaira(estate.price)}`,
      description: estate.description,
    },
  };
}

export default async function EstatePage({ params }: PageProps) {
  const { slug } = await params;
  const estate = getEstate(slug);

  if (!estate) notFound();

  const related = relatedEstates(estate);
  const photo = estatePhoto(estate.id);
  const mapsQuery = encodeURIComponent(`${estate.title}, ${estate.address}`);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "RealEstateListing",
    name: estate.title,
    description: estate.description,
    url: `${process.env.NEXT_PUBLIC_SITE_URL ?? "https://hamrexproperties.org"}/properties/${estate.id}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: estate.address,
      addressLocality: estate.city,
      addressRegion: estate.state,
      addressCountry: "NG",
    },
    offers: {
      "@type": "Offer",
      price: estate.price,
      priceCurrency: "NGN",
      availability: "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div className="shell pt-8 text-xs text-ink/50">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2">
          <Link href="/" className="hover:text-ink">
            Home
          </Link>
          <span>/</span>
          <Link href="/properties" className="hover:text-ink">
            Properties
          </Link>
          <span>/</span>
          <span className="text-ink/80">{estate.title}</span>
        </nav>
      </div>

      <section className="shell py-8">
        <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-forest/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest">
                {typeLabel(estate.type)}
              </span>
              <span className="rounded-full border border-line px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                For sale
              </span>
              <span className="rounded-full border border-line px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-ink/60">
                {estate.state} State
              </span>
            </div>

            <h1 className="mt-4 text-4xl leading-[1.05] md:text-5xl">
              {estate.title}
            </h1>
            <p className="mt-3 text-ink/60">
              {estate.area}, {estate.city} · {estate.state} State
            </p>

            <div className="relative mt-6 h-64 w-full overflow-hidden rounded-[1.5rem] border border-line/70 bg-sand md:h-80">
              {photo ? (
                <Image
                  src={photo.src}
                  alt={`${estate.title} in ${estate.city}, Rivers State`}
                  fill
                  priority
                  sizes="(min-width: 1024px) 60vw, 100vw"
                  className="object-cover"
                />
              ) : (
                <PlotArt seed={estate.id} className="h-full w-full" />
              )}
            </div>
            <p className="mt-2 text-xs text-ink/45">
              {photo
                ? "Site photograph of the estate. Ask for the survey plan for exact plot dimensions."
                : "Indicative layout. Request the survey plan for exact dimensions."}
            </p>

            <div className="mt-8">
              <h2 className="text-2xl">About this property</h2>
              <p className="mt-3 max-w-2xl leading-relaxed text-ink/70">
                {estate.description}
              </p>
            </div>

            <dl className="mt-8 grid grid-cols-3 gap-4 rounded-2xl border border-line/70 bg-white p-5">
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/45">
                  Type
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink/85">
                  {typeLabel(estate.type)}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/45">
                  Bedrooms
                </dt>
                <dd className="mt-1 text-sm font-medium text-ink/85">
                  {estate.bedrooms ?? "—"}
                </dd>
              </div>
              <div>
                <dt className="text-[10px] uppercase tracking-[0.16em] text-ink/45">
                  Status
                </dt>
                <dd className="mt-1 text-sm font-medium text-emerald">Available</dd>
              </div>
            </dl>

            <div className="mt-8">
              <h2 className="text-2xl">Included as standard</h2>
              <ul className="mt-3 grid gap-2 text-sm text-ink/70 sm:grid-cols-2">
                {estate.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <span className="grid size-5 place-items-center rounded-full bg-emerald/10 text-emerald">
                      <svg width="10" height="10" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                        <path
                          d="M4 10.5l4 4L16 6"
                          stroke="currentColor"
                          strokeWidth="2.4"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </span>
                    {feature}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[1.5rem] border border-line/70 bg-white p-6 shadow-[0_24px_60px_-40px_rgba(8,37,26,0.55)]">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-ink/45">
                Reserve this property
              </p>
              <p className="mt-2 font-display text-3xl text-ink">
                {formatNaira(estate.price)}
              </p>
              <p className="mt-1 text-xs text-ink/55">
                Outright or via a documented payment plan.
              </p>

              <div className="mt-6 space-y-2">
                <a
                  href={whatsappLink(
                    `Hi Hamrex, I am interested in ${estate.title} (${estate.city}) listed at ${formatNaira(
                      estate.price,
                    )}. Can you share the payment plan and inspection dates?`,
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-primary w-full"
                >
                  Ask about this estate
                </a>
                <a href={site.phoneHref} className="btn btn-ghost w-full">
                  Call {site.phone}
                </a>
                <Link href="/contact" className="btn btn-ghost w-full">
                  Book a site inspection
                </Link>
              </div>

              <div className="mt-6 border-t border-line/60 pt-4 text-xs text-ink/55">
                <p className="font-semibold text-ink/75">Where it is</p>
                <p className="mt-1 leading-relaxed">{estate.address}</p>
                <a
                  href={`https://www.google.com/maps/search/?api=1&query=${mapsQuery}`}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-2 inline-flex items-center gap-1 font-semibold text-forest"
                >
                  Open in Maps
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>

      <section className="border-t border-line/70 bg-sand/50 py-16">
        <div className="shell">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <h2 className="text-3xl md:text-4xl">Also worth comparing</h2>
            <Link href="/properties" className="btn btn-ghost">
              All properties
            </Link>
          </div>
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {related.map((entry) => (
              <EstateCard key={entry.id} estate={entry} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
