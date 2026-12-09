"use client";

import { useEffect, useMemo, useState } from "react";
import { EstateCard } from "@/components/estate-card";
import {
  estates,
  estateTypes,
  formatNaira,
  locations,
  type EstateType,
} from "@/lib/estates";

type SortKey = "price-asc" | "price-desc" | "name";

const sorts: { value: SortKey; label: string }[] = [
  { value: "price-asc", label: "Price: low to high" },
  { value: "price-desc", label: "Price: high to low" },
  { value: "name", label: "Name: A to Z" },
];

export function PropertyBrowser() {
  const [query, setQuery] = useState("");
  const [city, setCity] = useState("all");
  const [type, setType] = useState<EstateType | "all">("all");
  const [maxPrice, setMaxPrice] = useState(50_000_000);
  const [sort, setSort] = useState<SortKey>("price-asc");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const initialCity = params.get("city");
    if (initialCity && locations.includes(initialCity)) setCity(initialCity);
    const initialType = params.get("type");
    if (initialType && estateTypes.some((entry) => entry.value === initialType)) {
      setType(initialType as EstateType);
    }
  }, []);

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase();

    const filtered = estates.filter((estate) => {
      if (city !== "all" && estate.city !== city) return false;
      if (type !== "all" && estate.type !== type) return false;
      if (estate.price > maxPrice) return false;
      if (!needle) return true;
      return [estate.title, estate.area, estate.city, estate.description]
        .join(" ")
        .toLowerCase()
        .includes(needle);
    });

    return filtered.sort((a, b) => {
      if (sort === "price-desc") return b.price - a.price;
      if (sort === "name") return a.title.localeCompare(b.title);
      return a.price - b.price;
    });
  }, [city, maxPrice, query, sort, type]);

  const reset = () => {
    setQuery("");
    setCity("all");
    setType("all");
    setMaxPrice(50_000_000);
    setSort("price-asc");
  };

  return (
    <div>
      <div className="card grain p-5 md:p-6">
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/50">
              Search
            </span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Estate or area"
              className="field"
            />
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/50">
              Location
            </span>
            <select
              value={city}
              onChange={(event) => setCity(event.target.value)}
              className="field"
            >
              <option value="all">All locations</option>
              {locations.map((location) => (
                <option key={location} value={location}>
                  {location}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 block text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/50">
              Property type
            </span>
            <select
              value={type}
              onChange={(event) => setType(event.target.value as EstateType | "all")}
              className="field"
            >
              <option value="all">All types</option>
              {estateTypes.map((entry) => (
                <option key={entry.value} value={entry.value}>
                  {entry.label}
                </option>
              ))}
            </select>
          </label>

          <label className="block">
            <span className="mb-1.5 flex items-center justify-between text-[10px] font-semibold uppercase tracking-[0.16em] text-ink/50">
              Max price
              <span className="text-forest">{formatNaira(maxPrice)}</span>
            </span>
            <input
              type="range"
              min={900_000}
              max={50_000_000}
              step={100_000}
              value={maxPrice}
              onChange={(event) => setMaxPrice(Number(event.target.value))}
              className="mt-3 w-full accent-[#1141a2]"
              aria-label="Maximum price"
            />
          </label>
        </div>

        <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-line/70 pt-4">
          <p className="text-sm text-ink/60">
            <span className="font-semibold text-ink">{results.length}</span>{" "}
            {results.length === 1 ? "property" : "properties"} match
          </p>
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-xs text-ink/55">
              Sort
              <select
                value={sort}
                onChange={(event) => setSort(event.target.value as SortKey)}
                className="field w-auto py-1.5 text-xs"
              >
                {sorts.map((entry) => (
                  <option key={entry.value} value={entry.value}>
                    {entry.label}
                  </option>
                ))}
              </select>
            </label>
            <button type="button" onClick={reset} className="btn btn-ghost py-2 text-xs">
              Reset
            </button>
          </div>
        </div>
      </div>

      {results.length === 0 ? (
        <div className="mt-12 rounded-2xl border border-dashed border-line bg-sand/40 p-12 text-center">
          <h2 className="text-2xl">Nothing matches those filters yet</h2>
          <p className="mx-auto mt-3 max-w-md text-sm text-ink/60">
            Try widening the price range or removing the location filter. If you
            are after something specific, our team can check upcoming phases.
          </p>
          <button type="button" onClick={reset} className="btn btn-primary mt-6">
            Clear filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {results.map((estate) => (
            <EstateCard key={estate.id} estate={estate} />
          ))}
        </div>
      )}
    </div>
  );
}
