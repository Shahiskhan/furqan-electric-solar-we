import type { PhotoKey } from "@/data/photos";

export interface Capability {
  title: string;
  description: string;
  icon: "factory" | "settings" | "shield-check" | "gauge" | "layers" | "workflow";
}

export const capabilities: Capability[] = [
  {
    title: "Manufactured",
    description: "Manufacturing status is confirmed for each specific product before quotation.",
    icon: "factory",
  },
  {
    title: "Assembled",
    description: "Assembly scope and location are confirmed for each product or project.",
    icon: "layers",
  },
  {
    title: "Distributed",
    description: "Distribution arrangements are confirmed for the specific brand and product.",
    icon: "gauge",
  },
  {
    title: "Supplied",
    description: "Current availability, supplied configuration and terms are confirmed on inquiry.",
    icon: "shield-check",
  },
];

export interface Value {
  title: string;
  description: string;
  icon: "badge-check" | "wrench" | "cpu" | "truck" | "headset" | "shield";
}

export const values: Value[] = [
  {
    title: "Verified Product Information",
    description: "Ask us for the current datasheet and exact product details before ordering.",
    icon: "cpu",
  },
  {
    title: "Availability Confirmed",
    description: "Current stock, lead time and supply options are confirmed for each inquiry.",
    icon: "badge-check",
  },
  {
    title: "Clear Supply Status",
    description: "Manufacturing, assembly, distribution or supply status is confirmed product by product.",
    icon: "wrench",
  },
  {
    title: "Direct Contact",
    description: "Contact the team by the listed phone numbers or WhatsApp to discuss your requirement.",
    icon: "headset",
  },
];

export const galleryItems: {
  photo: PhotoKey;
  alt: string;
  title: string;
  category: string;
}[] = [
    {
      photo: "assemblyBench",
      alt: "Illustrative close-up photograph of hands working on an electronics circuit board",
      title: "Electronics Assembly Detail",
      category: "Facility",
    },
    {
      photo: "workshopFloor",
      alt: "Illustrative photograph of an engineer reviewing electrical project drawings",
      title: "Engineering Planning",
      category: "Facility",
    },
    {
      photo: "warehouse",
      alt: "Illustrative photograph of organized warehouse shelving",
      title: "Warehouse Storage",
      category: "Facility",
    },
    {
      photo: "productInverter",
      alt: "Illustrative close-up photograph of an electrician working at a wall-mounted electrical control",
      title: "Electrical Maintenance",
      category: "Industrial",
    },
    {
      photo: "productElectrical",
      alt: "Illustrative close-up photograph of a technician wiring a solar panel installation",
      title: "Solar Installation Work",
      category: "Solar",
    },
    {
      photo: "solarInstallation",
      alt: "Illustrative photograph of a ground-mounted solar array",
      title: "Solar Array",
      category: "Solar",
    },
  ];

export const galleryCategories = [
  "All",
  ...Array.from(new Set(galleryItems.map((item) => item.category))),
];

export interface Faq {
  question: string;
  answer: string;
}

export const faqs: Faq[] = [
  {
    question: "Are your products manufactured in-house?",
    answer: "Manufacturing, assembly, distribution or supply status depends on the product. Please confirm the status of the specific item with our team.",
  },
  {
    question: "How do I confirm product availability?",
    answer: "Contact us with the product name and quantity. We will confirm current availability and applicable terms for your inquiry.",
  },
  {
    question: "Where can I find product specifications?",
    answer: "Specifications are not published where verified product data is unavailable. Ask us for the current datasheet and confirmed ratings.",
  },
  {
    question: "How do I get a quotation?",
    answer: "Call or message us on WhatsApp with the product or service, quantity and location. The team will confirm pricing and terms for your inquiry.",
  },
];
