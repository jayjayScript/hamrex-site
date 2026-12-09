export const site = {
  name: "Hamrex Properties",
  tagline: "Safe. Simple. Profitable.",
  mission: "One million landlords by 2050.",
  description:
    "Verified estate plots and finished homes across Port Harcourt and Rivers State, with payment plans built around real incomes.",
  phone: "+234 814 8143 267",
  phoneHref: "tel:+2348148143267",
  // Demo bot on the Meta test number. Swap back to the company line
  // (2348148143267) once the production WhatsApp number is live.
  whatsapp: "15556444507",
  email: "info@hamrexproperties.org",
  address: "124 NTA Road, Mgbuoba, Port Harcourt 500272, Rivers State",
  hours: "Mon – Sat, 8:00 – 18:00",
  socials: [
    { label: "Instagram", href: "https://instagram.com/hamrexproperties" },
    { label: "Facebook", href: "https://facebook.com/hamrexproperties" },
    { label: "YouTube", href: "https://youtube.com/@hamrexproperties" },
  ],
};

export const whatsappLink = (message: string) =>
  `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`;

export const nav = [
  { label: "Properties", href: "/properties" },
  { label: "How it works", href: "/#how" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: "22", label: "Estates and homes in the portfolio" },
  { value: "8", label: "Locations across Rivers State" },
  { value: "₦900k", label: "Lowest entry point, paid over time" },
  { value: "2050", label: "Our one-million-landlord target" },
];

export const steps = [
  {
    number: "01",
    title: "Pick an estate",
    body: "Browse the portfolio and shortlist a location. Every listing on this site is live inventory pulled from the same database our sales team works from.",
  },
  {
    number: "02",
    title: "Choose a payment plan",
    body: "Pay outright or spread the cost across an agreed schedule. Plans start from ₦500,000, and the terms are documented before you pay anything.",
  },
  {
    number: "03",
    title: "Get allocation and documents",
    body: "On completion you receive physical allocation, a signed deed of assignment and the survey plan, plus an inspection visit at any point along the way.",
  },
];

export const services = [
  {
    title: "Property sales",
    body: "Verified estate plots and completed homes across Port Harcourt, Isiokpo, Elele, Igwuruta and Omagwa.",
  },
  {
    title: "Lettings",
    body: "Tenant sourcing and letting for landlords who want income rather than a vacant asset.",
  },
  {
    title: "Property management",
    body: "Maintenance, tenant screening and rent collection handled end to end on your behalf.",
  },
  {
    title: "Construction",
    body: "Build on your Hamrex plot with a supervised team, from foundation to handover.",
  },
  {
    title: "Investment advisory",
    body: "Portfolio guidance for buyers holding land for appreciation or building for rental yield.",
  },
];

export const reasons = [
  {
    title: "Every title checked",
    body: "No plot is listed until the survey and ownership trail has been reviewed by our legal counsel.",
  },
  {
    title: "Documents, not promises",
    body: "Deed of assignment, survey plan and allocation letter are issued as standard, not on request.",
  },
  {
    title: "Payment plans in writing",
    body: "The schedule is fixed before your first payment, so the price you agree is the price you pay.",
  },
  {
    title: "You can walk the land",
    body: "Book a site inspection any working day and see the plots, the access roads and the neighbours yourself.",
  },
];

export const testimonials = [
  {
    quote:
      "Hamrex made my dream of owning a home a reality. Their team was professional, patient, and guided me through every step of the process.",
    name: "Adebayo Johnson",
    role: "Homeowner",
  },
  {
    quote:
      "As a first-time investor I was nervous about putting money into real estate. The advisory team helped me build a portfolio I actually understand.",
    name: "Chioma Okonkwo",
    role: "Property investor",
  },
  {
    quote:
      "The property management service is exceptional. They handle everything from tenant screening to maintenance, so the income just arrives.",
    name: "Emmanuel Obi",
    role: "Landlord",
  },
];

export const team = [
  { name: "Amadi Harry Excellent", role: "Managing Director" },
  { name: "Regina Harry-Amadi", role: "Deputy Managing Director" },
  { name: "Barr. Stella Elem", role: "Legal Counsel" },
  { name: "Ujam Miracle", role: "Business Development Manager" },
  { name: "Ndokwu Esther", role: "Admin Manager" },
  { name: "Anthony Chimene", role: "Head of Sales" },
];
