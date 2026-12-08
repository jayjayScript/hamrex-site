import Link from "next/link";
import { PlotArt } from "@/components/plot-art";
import { formatNaira, typeLabel, type Estate } from "@/lib/estates";

export function EstateCard({ estate }: { estate: Estate }) {
  return (
    <Link
      href={`/properties/${estate.id}`}
      className="card group flex flex-col overflow-hidden transition hover:-translate-y-1 hover:border-forest/40 hover:shadow-[0_24px_48px_-32px_rgba(8,37,26,0.5)]"
    >
      <div className="relative">
        <PlotArt seed={estate.id} className="h-44 w-full" />
        <span className="absolute left-4 top-4 rounded-full bg-paper/90 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-forest backdrop-blur">
          {typeLabel(estate.type)}
        </span>
        <span className="absolute bottom-4 right-4 rounded-full bg-forest px-3.5 py-1.5 text-xs font-semibold text-paper">
          {formatNaira(estate.price)}
        </span>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-5">
        <div>
          <h3 className="text-xl text-ink">{estate.title}</h3>
          <p className="mt-1 text-sm text-ink/60">
            {estate.area}, {estate.city}
          </p>
        </div>

        <ul className="mt-auto flex flex-wrap gap-x-4 gap-y-1 text-xs text-ink/60">
          <li>
            {estate.bedrooms
              ? `${estate.bedrooms} bedroom`
              : "Residential plots"}
          </li>
          <li>For sale</li>
          <li>{estate.state} State</li>
        </ul>

        <span className="flex items-center gap-2 pt-2 text-sm font-semibold text-forest">
          View estate
          <svg
            width="14"
            height="14"
            viewBox="0 0 16 16"
            fill="none"
            aria-hidden="true"
            className="transition group-hover:translate-x-1"
          >
            <path
              d="M2 8h11M9 4l4 4-4 4"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </span>
      </div>
    </Link>
  );
}
