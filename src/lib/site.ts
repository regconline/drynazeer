/**
 * Central practice configuration.
 * All practice details come from the verified practice signage.
 * Edit here once and every page, the footer and the structured data update.
 */

export const site = {
  name: "Dr Y Nazeer General Practitioner",
  shortName: "Dr Y Nazeer",
  doctor: "Dr Y Nazeer",
  qualifications: "MBBS, Dip PEC (SA)",
  role: "General Practitioner",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://drynazeer.vercel.app").replace(/\/$/, ""),
  description:
    "Dr Y Nazeer is a General Practitioner in Havenside, Durban, offering general consultations, chronic disease management, women's and children's health, minor procedures, wound care and medicals. Walk-ins welcome. Medical aids accepted.",
  address: {
    street: "32 Haven Side",
    suburb: "Havenside",
    city: "Durban",
    province: "KwaZulu-Natal",
    country: "South Africa",
    countryCode: "ZA",
    full: "32 Haven Side, Durban, South Africa",
  },
  phone: {
    display: "068 530 0475",
    tel: "+27685300475",
  },
  whatsapp: {
    display: "068 530 0475",
    number: "27685300475",
    message: "Hello Dr Nazeer, I would like to enquire about your services or make an appointment.",
  },
  hours: [
    { days: "Monday – Friday", time: "09:00 – 18:00" },
    { days: "Saturday & Sunday", time: "Open — please call to confirm hours" },
  ],
  highlights: ["Walk-ins Welcome", "Medical Aids Accepted", "Mon–Fri, 09:00–18:00"],
} as const;

export const whatsappLink = (message: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;

export const telLink = `tel:${site.phone.tel}`;

const mapsQuery = encodeURIComponent(site.address.full);
export const directionsLink = `https://www.google.com/maps/dir/?api=1&destination=${mapsQuery}`;
export const mapsSearchLink = `https://www.google.com/maps/search/?api=1&query=${mapsQuery}`;

export const mapEmbedSrc = () => {
  const key = process.env.NEXT_PUBLIC_GOOGLE_MAPS_EMBED_KEY;
  return key
    ? `https://www.google.com/maps/embed/v1/place?key=${key}&q=${mapsQuery}&zoom=15`
    : `https://www.google.com/maps?q=${mapsQuery}&z=15&output=embed`;
};

/** Navitas patient portal — set NEXT_PUBLIC_NAVITAS_PORTAL_URL in the environment. */
export const navitas = {
  portalUrl: process.env.NEXT_PUBLIC_NAVITAS_PORTAL_URL || "",
  allowIframe: process.env.NEXT_PUBLIC_NAVITAS_ALLOW_IFRAME === "true",
};

export const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Dr Nazeer" },
  { href: "/services", label: "Services" },
  { href: "/blog", label: "Blog" },
  { href: "/contact", label: "Contact" },
] as const;

/**
 * Doctor portrait. Place the supplied photograph at /public/images/dr-nazeer.jpg
 * and set this to "/images/dr-nazeer.jpg". While empty, a branded placeholder is shown.
 */
export const doctorPhoto: string = "";
