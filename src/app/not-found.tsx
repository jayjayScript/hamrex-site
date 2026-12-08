import Link from "next/link";

export default function NotFound() {
  return (
    <section className="shell flex min-h-[60vh] flex-col justify-center py-24">
      <p className="eyebrow text-emerald">404</p>
      <h1 className="mt-3 max-w-xl text-4xl md:text-5xl">
        That page is not in the portfolio
      </h1>
      <p className="mt-4 max-w-md text-ink/60">
        The estate may have been renamed or the link mistyped. Browse the full
        list, or ask us on WhatsApp and we will point you to it.
      </p>
      <div className="mt-8 flex flex-wrap gap-3">
        <Link href="/properties" className="btn btn-primary">
          Browse properties
        </Link>
        <Link href="/" className="btn btn-ghost">
          Back home
        </Link>
      </div>
    </section>
  );
}
