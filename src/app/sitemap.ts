import type { MetadataRoute } from "next";
import { estates } from "@/lib/estates";

const base = process.env.NEXT_PUBLIC_SITE_URL ?? "https://hamrexproperties.org";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${base}/`, changeFrequency: "weekly", priority: 1 },
    { url: `${base}/properties`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.6 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.7 },
  ];

  const estateRoutes: MetadataRoute.Sitemap = estates.map((estate) => ({
    url: `${base}/properties/${estate.id}`,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  return [...staticRoutes, ...estateRoutes];
}
