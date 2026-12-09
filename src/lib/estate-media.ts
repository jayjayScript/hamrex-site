/**
 * Real site photography, supplied from the company's own media library.
 *
 * Kept separate from `estates.json` because that file is regenerated from the
 * property database on every build and has no image column. Keyed by slug, so a
 * listing keeps its photo across syncs. Estates without a photo fall back to the
 * generated plot artwork.
 */

const photos: Record<string, { src: string; alt: string }> = {
  "cashflow-gardens": {
    src: "/images/estates/p9.jpg",
    alt: "Surveyed plots and palm-lined access road at Cashflow Gardens, Elele",
  },
  "citycore-estate-phase-1": {
    src: "/images/estates/p2.jpg",
    alt: "Citycore Estate Phase 1 welcome billboard beside the perimeter wall",
  },
  "citycore-extension": {
    src: "/images/estates/p3.jpg",
    alt: "Perimeter wall along the road at Citycore Extension",
  },
  "citycore-phase-3": {
    src: "/images/estates/p7.jpg",
    alt: "Bungalow under construction at Citycore Phase 3",
  },
  "nextport-premium": {
    src: "/images/estates/p8.jpg",
    alt: "Buyers walking the surveyed layout at Nextport Premium, Elele",
  },
  "worthland-premium": {
    src: "/images/estates/p1.jpg",
    alt: "Gated entrance and perimeter wall at Worthland Premium",
  },
  "worthland-residence": {
    src: "/images/estates/p6.jpg",
    alt: "Worthland Residence entrance gate surrounded by palm trees",
  },
  "belle-garden-estate": {
    src: "/images/estates/p5.jpg",
    alt: "Bungalow build in progress inside Belle Garden Estate",
  },
};

export const estatePhoto = (id: string) => photos[id] ?? null;

/** Photos that are not tied to a single estate. */
export const sitePhotos = {
  hero: {
    src: "/images/estates/p6.jpg",
    alt: "Worthland Residence entrance gate, Port Harcourt",
  },
  inspection: {
    src: "/images/estates/p4.jpg",
    alt: "Buyers at a Hamrex plot allocation and inspection day",
  },
  survey: {
    src: "/images/estates/p9.jpg",
    alt: "Survey pegs and access road on a Hamrex estate layout",
  },
};
