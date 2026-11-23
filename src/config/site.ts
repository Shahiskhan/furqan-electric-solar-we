export const site = {
  name: "Furqan Electric and Solar Energy System",
  legalName: "Furqan Electric and Solar Energy System (SMC) Private Limited",
  urduLegalName: "فرقان الیکٹرک اینڈ سولر انرجی سسٹم (ایس ایم سی) پرائیویٹ لمیٹڈ",
  ceo: "Ameer Abdullah Paracha",
  ceoUrdu: "امیر عبداللہ پراچہ",
  locationUrdu: "کمرمشانی، میانوالی، پنجاب، پاکستان",
  shortName: "Furqan Electric & Solar",
  description:
    "Solar, electrical and industrial products, agricultural machinery and customer support from Furqan Electric and Solar Energy System.",
  url: "https://furqanelectric.com",
  contact: {
    phonePrimary: "+92 308 2338012",
    phoneSecondary: "+92 346 2439570",
    whatsappNumber: "923082338012", // international format, digits only
    addressLine1: "Kamar Mushani",
    addressLine2: "Mianwali, Punjab, Pakistan",
    hours: "Contact us for current business hours.",
    mapsUrl: "https://maps.google.com/?q=Kamar+Mushani,+Mianwali,+Punjab,+Pakistan",
    mapLocationConfirmed: false,
  },
} as const;
export const navigation = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Products", href: "/products" },
  { label: "Repairing & Services", href: "/services" },
  { label: "Manufacturing", href: "/manufacturing" },
  { label: "Why Choose Us", href: "/why-us" },
  { label: "Gallery", href: "/gallery" },
  { label: "Contact", href: "/contact" },
] as const;

export const announcement = {
  enabled: true,
  text: "Explore solar, electrical and industrial product categories.",
  ctaLabel: "Request a quote",
  ctaHref: "/contact",
} as const;
