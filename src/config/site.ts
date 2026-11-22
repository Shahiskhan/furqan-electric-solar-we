export const site = {
  name: "Furqan Electric and Solar Energy System",
  legalName: "Furqan Electric and Solar Energy System (SMC) Private Limited",
  shortName: "Furqan Electric & Solar",
  tagline: "Powering Industry with Solar Intelligence",
  description:
    "Supplier and manufacturer of solar inverters, VFD drives, LED lighting and industrial electrical equipment — engineered, assembled and tested in-house.",
  url: "https://furqanelectric.com",
  contact: {
    // TODO: replace placeholder contact details with verified company details.
    phonePrimary: "+92 308 2338012",
    phoneSecondary: "+92 308 2338012",
    whatsappNumber: "923082338012", // international format, digits only
    email: "info@furqanelectric.com",
    salesEmail: "sales@furqanelectric.com",
    addressLine1: "Plot # —, Industrial Estate",
    addressLine2: "Lahore, Punjab, Pakistan",
    hours: "Mon – Sat · 9:00 AM – 6:00 PM",
    mapsUrl: "https://maps.google.com/?q=Lahore,Pakistan",
  },
  social: {
    linkedin: "#",
    facebook: "#",
    instagram: "#",
  },
} as const;
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Why Choose Us", href: "/why-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const announcement = {
  enabled: true,
  text: "Solar and electrical solutions for projects across Pakistan.",
  ctaLabel: "Request a quote",
  ctaHref: "/contact",
} as const;
