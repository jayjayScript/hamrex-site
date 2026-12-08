/**
 * Refreshes src/data/estates.json from the live property database.
 *
 * Source, in order of preference:
 *   1. ESTATES_FEED_URL  (defaults to the MCP server's public inventory feed)
 *   2. nothing — the committed snapshot stays as-is
 *
 * Never fails the build: if the feed is unreachable or empty, the previous
 * snapshot is kept and the build continues.
 */

import { writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";
import path from "node:path";

const here = path.dirname(fileURLToPath(import.meta.url));
const target = path.join(here, "..", "src", "data", "estates.json");

const feed =
  process.env.ESTATES_FEED_URL ?? "https://hamrex-mcp.onrender.com/api/properties";

const slugify = (value) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

const toArray = (value) =>
  Array.isArray(value)
    ? value
    : String(value ?? "")
        .split(",")
        .map((entry) => entry.trim())
        .filter(Boolean);

try {
  const response = await fetch(feed, {
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(45_000),
  });

  if (!response.ok) {
    throw new Error(`feed returned ${response.status}`);
  }

  const body = await response.json();
  const rows = Array.isArray(body) ? body : (body.properties ?? []);

  if (rows.length === 0) {
    throw new Error("feed returned no properties");
  }

  const estates = rows
    .map((row) => ({
      id: slugify(row.title),
      title: row.title,
      type: row.property_type,
      price: Number(row.price),
      bedrooms: row.bedrooms === null || row.bedrooms === undefined ? null : Number(row.bedrooms),
      area: row.area ?? row.city ?? "",
      city: row.city ?? "",
      state: row.state ?? "Rivers",
      address: row.address ?? `${row.city ?? ""}, Rivers State.`,
      description: row.description ?? "",
      features: toArray(row.features),
    }))
    .filter((estate) => estate.title && Number.isFinite(estate.price))
    .sort((a, b) => a.price - b.price);

  if (estates.length === 0) {
    throw new Error("no usable rows after mapping");
  }

  await writeFile(target, `${JSON.stringify(estates, null, 2)}\n`, "utf8");
  console.log(`[sync-estates] synced ${estates.length} estates from ${feed}`);
} catch (error) {
  console.warn(`[sync-estates] ${error.message} — keeping committed snapshot.`);
}
