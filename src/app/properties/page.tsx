import type { Metadata } from "next";
import { PropertyBrowser } from "@/components/property-browser";
import { cheapest, estates, formatNaira } from "@/lib/estates";

export const metadata: Metadata = {
  title: "Properties",
  description:
    "Browse every live Hamrex estate and home in Rivers State, from entry-level plots in Elele to finished bungalows in Igwuruta.",
};

export default function PropertiesPage() {
  return (
    <>
      <section className="border-b border-line/70 bg-sand/50">
        <div className="shell py-14 md:py-20">
          <p className="eyebrow text-emerald">The portfolio</p>
          <h1 className="mt-3 max-w-2xl text-4xl leading-[1.05] md:text-6xl">
            {estates.length} verified properties across Rivers State
          </h1>
          <p className="mt-5 max-w-2xl text-ink/65">
            Prices run from {formatNaira(cheapest.price)} to ₦50,000,000. Filter by
            location, type or budget — every card links to the full estate file
            with the documents, features and payment options.
          </p>
        </div>
      </section>

      <div className="shell py-12">
        <PropertyBrowser />
      </div>
    </>
  );
}
