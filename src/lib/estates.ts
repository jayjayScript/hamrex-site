import rawEstates from "@/data/estates.json";

export type EstateType = "land" | "duplex" | "apartment";

export type Estate = {
  id: string;
  title: string;
  type: EstateType;
  price: number;
  bedrooms: number | null;
  area: string;
  city: string;
  state: string;
  address: string;
  description: string;
  features: string[];
};

export const estates: Estate[] = (rawEstates as Estate[])
  .slice()
  .sort((a, b) => a.price - b.price);

export const estateTypes: { value: EstateType; label: string }[] = [
  { value: "land", label: "Land & plots" },
  { value: "duplex", label: "Houses" },
  { value: "apartment", label: "Apartments" },
];

export const typeLabel = (type: EstateType) =>
  estateTypes.find((entry) => entry.value === type)?.label ?? "Property";

export const locations = Array.from(
  new Set(estates.map((estate) => estate.city)),
).sort((a, b) => a.localeCompare(b));

export const locationCounts = locations.map((city) => ({
  city,
  count: estates.filter((estate) => estate.city === city).length,
}));

export const priceCeiling = Math.ceil(
  Math.max(...estates.map((estate) => estate.price)) / 1_000_000,
);

export const formatNaira = (value: number) =>
  `₦${new Intl.NumberFormat("en-NG", { maximumFractionDigits: 0 }).format(value)}`;

export const shortNaira = (value: number) => {
  if (value >= 1_000_000) {
    const millions = value / 1_000_000;
    return `₦${Number.isInteger(millions) ? millions : millions.toFixed(1)}M`;
  }
  if (value >= 1_000) return `₦${Math.round(value / 1_000)}k`;
  return `₦${value}`;
};

export const getEstate = (id: string) =>
  estates.find((estate) => estate.id === id);

export const relatedEstates = (estate: Estate, limit = 3) =>
  estates
    .filter((entry) => entry.id !== estate.id)
    .sort((a, b) => {
      const aScore = (a.city === estate.city ? 0 : 1) + Math.abs(a.price - estate.price) / 1e9;
      const bScore = (b.city === estate.city ? 0 : 1) + Math.abs(b.price - estate.price) / 1e9;
      return aScore - bScore;
    })
    .slice(0, limit);

export const cheapest = estates[0];
export const featured = ["belle-garden-estate", "worthland-premium", "citycore-estate-phase-1", "grosvenor-estate-1-bedroom", "downtown-premium", "cashflow-gardens"]
  .map((id) => getEstate(id))
  .filter((estate): estate is Estate => Boolean(estate));
