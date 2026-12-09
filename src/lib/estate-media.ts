/**
 * Real site photography, supplied from the company's own media library.
 *
 * Kept separate from `estates.json` because that file is regenerated from the
 * property database on every build and has no image column. Photos are stored as
 * `<slug>.jpg`, so a listing keeps its photo across syncs. Any listing without a
 * file falls back to the generated plot artwork.
 */

const withPhoto = new Set([
  "cashflow-gardens",
  "citycore-phase-4",
  "tech-city-estate",
  "citycore-phase-3",
  "nexport-estate",
  "downtown-estate",
  "airport-view-estate",
  "citycore-estate-phase-2",
  "worthland-residence",
  "nextport-premium",
  "citycore-extension",
  "citycore-estate-phase-1",
  "nextcity-estate",
  "apexville-estate",
  "downtown-premium",
  "worthland-premium",
  "belle-garden-estate",
  "grosvenor-estate-self-contain",
  "grosvenor-estate-1-bedroom",
  "eden-luxury-resort",
  "three-bedroom-bungalow-elele",
  "three-bedroom-bungalow-belle-garden",
]);

export const estatePhoto = (id: string) =>
  withPhoto.has(id) ? { src: `/images/estates/${id}.jpg` } : null;

/** Photos that are not tied to a single estate. */
export const sitePhotos = {
  hero: {
    src: "/images/estates/worthland-residence.jpg",
    alt: "Worthland Residence entrance gate, Port Harcourt",
  },
  inspection: {
    src: "/images/estates/nexport-estate.jpg",
    alt: "Buyers at a Hamrex plot allocation and inspection day",
  },
  survey: {
    src: "/images/estates/cashflow-gardens.jpg",
    alt: "Survey pegs and access road on a Hamrex estate layout",
  },
};
