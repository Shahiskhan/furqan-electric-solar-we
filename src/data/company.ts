import type { PhotoKey } from "@/data/photos";

export interface Capability {
  title: string;
  description: string;
  icon: "factory" | "settings" | "shield-check" | "gauge" | "layers" | "workflow";
}

export const capabilities: Capability[] = [
  {
    title: "In-house Assembly",
    description:
      "Panels, drivers and luminaires are assembled at our facility so quality checks happen at every stage rather than only on arrival.",
    icon: "factory",
  },
  {
    title: "Component Inspection",
    description:
      "Incoming components are inspected and matched to the load profile of each project before assembly begins.",
    icon: "layers",
  },
  {
    title: "Functional Testing",
    description:
      "Every assembled unit runs a functional test — load, protection and control behaviour — before dispatch.",
    icon: "gauge",
  },
  {
    title: "Quality Documentation",
    description:
      "Test results, wiring schedules and technical datasheets accompany commercial and industrial dispatches.",
    icon: "shield-check",
  },
  {
    title: "Project Engineering",
    description:
      "We help size inverters, drives and protection equipment to actual site conditions instead of catalogue defaults.",
    icon: "settings",
  },
  {
    title: "After-Sales Support",
    description:
      "Technical guidance for installers and maintenance teams, including commissioning support where required.",
    icon: "workflow",
  },
];

export interface Value {
  title: string;
  description: string;
  icon: "badge-check" | "wrench" | "cpu" | "truck" | "headset" | "shield";
}

export const values: Value[] = [
  {
    title: "Technically Correct Supply",
    description:
      "Equipment is selected against real load, duty cycle and site conditions — not simply matched to a catalogue page.",
    icon: "cpu",
  },
  {
    title: "Verified Quality",
    description:
      "Assembly and testing are handled in-house, so we can stand behind what leaves the facility.",
    icon: "badge-check",
  },
  {
    title: "Engineering Support",
    description:
      "Your team gets sizing guidance, wiring schedules and commissioning help from people who understand the equipment.",
    icon: "wrench",
  },
  {
    title: "Reliable Delivery",
    description:
      "Clear lead times, dispatch tracking and stocked fast-moving items so projects keep moving.",
    icon: "truck",
  },
  {
    title: "Responsive Communication",
    description:
      "Direct access by phone and WhatsApp — no ticket queues when an installation is waiting on an answer.",
    icon: "headset",
  },
  {
    title: "Long-Term Partnership",
    description:
      "Spares, replacements and upgrades are supported after the initial sale, for the life of the installation.",
    icon: "shield",
  },
];

export interface ProcessStep {
  step: string;
  title: string;
  description: string;
}

export const processSteps: ProcessStep[] = [
  {
    step: "01",
    title: "Requirement Review",
    description:
      "We review load data, site conditions and project timelines with your team.",
  },
  {
    step: "02",
    title: "Equipment Selection",
    description:
      "Inverters, drives, lighting and protection devices are matched to the actual duty profile.",
  },
  {
    step: "03",
    title: "Assembly & Testing",
    description:
      "Panels and luminaires are assembled in-house and functionally tested before dispatch.",
  },
  {
    step: "04",
    title: "Delivery & Support",
    description:
      "Equipment is dispatched with documentation, followed by commissioning and after-sales guidance.",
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
    answer:
      "Assembly, wiring and functional testing of our control panels and selected luminaires take place at our own facility. Other equipment is sourced from manufacturing partners and inspected before dispatch.",
  },
  {
    question: "Do you supply equipment outside your city?",
    answer:
      "Yes. We dispatch across Pakistan through freight and courier partners. Share your project location and we will confirm lead time and delivery terms.",
  },
  {
    question: "Can you help size a solar or VFD system?",
    answer:
      "Yes. Send us load details, motor ratings or your electricity bill and our team will recommend a suitable configuration before you commit.",
  },
  {
    question: "How do I get a quotation?",
    answer:
      "Message us on WhatsApp or call directly. Include the product, quantity and site details so we can respond with accurate pricing.",
  },
];
