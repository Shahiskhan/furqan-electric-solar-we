export type CategoryId =
  | "solar-inverters"
  | "vfd-drives"
  | "led-lighting"
  | "electrical-products"
  | "solar-accessories"
  | "industrial-equipment";

export interface ProductCategory {
  id: CategoryId;
  name: string;
  shortName: string;
  description: string;
  icon: "sun" | "activity" | "lightbulb" | "plug" | "panel" | "cpu";
  image: string;
  imageAlt: string;
}

export interface Specification {
  label: string;
  value: string;
}

export interface Product {
  slug: string;
  name: string;
  category: CategoryId;
  model: string;
  shortDescription: string;
  description: string;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  features: string[];
  specifications: Specification[];
  applications: string[];
  featured?: boolean;
}

export const categories: ProductCategory[] = [
  {
    id: "solar-inverters",
    name: "Solar Inverters",
    shortName: "Inverters",
    description:
      "Hybrid and on-grid inverters for residential, commercial and industrial solar systems.",
    icon: "sun",
    image: "/images/products/hybrid-inverter-sorotec.webp",
    imageAlt: "Sorotec hybrid solar inverter shown as an illustrative product reference",
  },
  {
    id: "vfd-drives",
    name: "VFD Drives",
    shortName: "VFD Drives",
    description:
      "Variable frequency drives for motor speed control, energy savings and soft starting.",
    icon: "activity",
    image: "/images/products/vfd-drive-standard.webp",
    imageAlt: "Industrial variable frequency drive shown as an illustrative product reference",
  },
  {
    id: "led-lighting",
    name: "LED Bulbs & Lighting",
    shortName: "LED Lighting",
    description:
      "Energy-efficient LED bulbs, floodlights, street lights and industrial high-bay luminaires.",
    icon: "lightbulb",
    image: "/images/products/led-bulbs.webp",
    imageAlt: "LED bulbs shown as an illustrative product reference",
  },
  {
    id: "electrical-products",
    name: "Electrical Products",
    shortName: "Electrical",
    description:
      "Distribution boards, breakers, contactors, cables and everyday electrical essentials.",
    icon: "plug",
    image: "/images/products/distribution-board.webp",
    imageAlt: "Electrical distribution board shown as an illustrative product reference",
  },
  {
    id: "solar-accessories",
    name: "Solar Accessories",
    shortName: "Solar Accessories",
    description:
      "Mounting structures, DC cables, connectors, combiner boxes, batteries and monitoring kits.",
    icon: "panel",
    image: "/images/products/solar-mounting-structure.webp",
    imageAlt: "Solar mounting hardware and accessories shown as an illustrative product reference",
  },
  {
    id: "industrial-equipment",
    name: "Industrial Electrical Equipment",
    shortName: "Industrial",
    description:
      "Panel accessories, motor protection, starters and control gear for demanding plants.",
    icon: "cpu",
    image: "/images/products/industrial-control-panel.webp",
    imageAlt: "Industrial electrical control panel shown as an illustrative product reference",
  },
];

export const products: Product[] = [
  {
    slug: "hybrid-solar-inverter-5kw",
    name: "Hybrid Solar Inverter",
    category: "solar-inverters",
    model: "FES-INV-H5K",
    shortDescription:
      "Single-phase hybrid inverter with battery backup and grid export support.",
    description:
      "A compact hybrid inverter designed for homes and small commercial rooftops. It manages solar input, battery storage and grid supply, switching automatically to backup power during outages. (Specifications are illustrative and confirmed against the final product datasheet.)",
    image: "/images/products/hybrid-inverter-sorotec.webp",
    imageAlt: "Sorotec hybrid solar inverter shown as a reference; exact offered model may differ",
    imageCaption: "Reference photo: Sorotec inverter. Confirm supplied brand and model with sales.",
    features: [
      "Pure sine wave output for sensitive appliances",
      "MPPT charge controller for maximum harvest",
      "Automatic battery and grid changeover",
      "LCD status display with fault indicators",
    ],
    specifications: [
      { label: "Rated Output", value: "5 kW" },
      { label: "Phase", value: "Single phase" },
      { label: "Max PV Input", value: "6.5 kWp" },
      { label: "Cooling", value: "Intelligent fan cooling" },
    ],
    applications: ["Residential rooftops", "Retail outlets", "Small offices"],
    featured: true,
  },
  {
    slug: "on-grid-solar-inverter-10kw",
    name: "On-Grid Solar Inverter",
    category: "solar-inverters",
    model: "FES-INV-G10K",
    shortDescription: "Three-phase grid-tied inverter for commercial solar systems.",
    description:
      "Three-phase on-grid inverter aimed at commercial rooftops and light industrial loads. Dual MPPT inputs handle differently oriented arrays while grid monitoring keeps the system safe. (Specifications are illustrative.)",
    image: "/images/products/three-phase-inverter-deye.webp",
    imageAlt: "Deye three-phase hybrid solar inverter shown as a reference; exact offered model may differ",
    imageCaption: "Reference photo: Deye three-phase inverter. Confirm supplied brand and model with sales.",
    features: [
      "Dual MPPT for flexible string layouts",
      "Anti-islanding and grid protection",
      "IP65 rated enclosure for outdoor installs",
      "Remote monitoring ready",
    ],
    specifications: [
      { label: "Rated Output", value: "10 kW" },
      { label: "Phase", value: "Three phase" },
      { label: "Max PV Input", value: "13 kWp" },
      { label: "Protection", value: "IP65" },
    ],
    applications: ["Commercial rooftops", "Warehouses", "Factories"],
    featured: true,
  },
  {
    slug: "industrial-vfd-drive-7-5kw",
    name: "Industrial VFD Drive",
    category: "vfd-drives",
    model: "FES-VFD-7R5",
    shortDescription: "General-purpose variable frequency drive for AC motor control.",
    description:
      "Designed for pumps, fans and conveyors, this drive delivers smooth acceleration, torque control and energy savings at part-load operation. Built-in protection reduces maintenance downtime. (Specifications are illustrative.)",
    image: "/images/products/vfd-drive-standard.webp",
    imageAlt: "Industrial variable frequency drive shown as an illustrative product reference",
    features: [
      "Sensorless vector and V/F control",
      "Motor overload and short-circuit protection",
      "Built-in PID for pressure and flow loops",
      "RS-485 Modbus communication",
    ],
    specifications: [
      { label: "Power Range", value: "0.75 – 7.5 kW" },
      { label: "Input", value: "380 – 440 V, 3-phase" },
      { label: "Control", value: "Sensorless vector / V/F" },
      { label: "Communication", value: "RS-485 Modbus" },
    ],
    applications: ["Pumps and fans", "HVAC", "Textile machinery", "Conveyor systems"],
    featured: true,
  },
  {
    slug: "high-power-vfd-drive-45kw",
    name: "High Power VFD Drive",
    category: "vfd-drives",
    model: "FES-VFD-4500",
    shortDescription: "Heavy-duty drive for large pumps, compressors and blowers.",
    description:
      "A robust drive for heavy industrial loads where continuous operation matters. Extended overload capability supports demanding start profiles. (Specifications are illustrative.)",
    image: "/images/products/vfd-drive-industrial.webp",
    imageAlt: "Industrial variable frequency drive and motor-control equipment shown as an illustrative reference",
    features: [
      "Heavy-duty overload rating",
      "Programmable multi-speed presets",
      "Braking unit compatibility",
      "Alarm logging and fault history",
    ],
    specifications: [
      { label: "Power Range", value: "11 – 45 kW" },
      { label: "Input", value: "380 – 440 V, 3-phase" },
      { label: "Overload", value: "150% for 60 seconds" },
      { label: "Enclosure", value: "IP20 panel mount" },
    ],
    applications: ["Water treatment", "Compressors", "Cement and steel plants"],
  },
  {
    slug: "led-bulb-range",
    name: "LED Bulb Range",
    category: "led-lighting",
    model: "FES-LED-B10W",
    shortDescription: "Wide-voltage LED bulbs with low power consumption and long life.",
    description:
      "Everyday LED bulbs for homes, shops and offices. Wide input voltage tolerance and consistent colour temperature make them suitable for unstable supply areas. (Specifications are illustrative.)",
    image: "/images/products/led-bulbs.webp",
    imageAlt: "LED bulbs shown as an illustrative product reference",
    features: [
      "Wide voltage input protection",
      "Available in warm and cool white",
      "Low heat output",
      "Long rated service life",
    ],
    specifications: [
      { label: "Wattage Options", value: "9 W, 12 W, 18 W" },
      { label: "Luminous Efficacy", value: "Up to 100 lm/W" },
      { label: "Base Type", value: "E27 / B22" },
      { label: "Colour Temperature", value: "3000 K / 6500 K" },
    ],
    applications: ["Homes", "Shops", "Offices"],
    featured: true,
  },
  {
    slug: "led-floodlight-industrial",
    name: "Industrial LED Floodlight",
    category: "led-lighting",
    model: "FES-LED-FL100",
    shortDescription: "Weatherproof floodlight for outdoor areas and industrial yards.",
    description:
      "High-output floodlight with a die-cast housing and sealed driver compartment for outdoor and industrial installations. (Specifications are illustrative.)",
    image: "/images/products/led-floodlight.webp",
    imageAlt: "Industrial LED floodlight shown as an illustrative product reference",
    features: [
      "IP66 weather protection",
      "Die-cast aluminium body",
      "Surge protection for outdoor installs",
      "Adjustable mounting bracket",
    ],
    specifications: [
      { label: "Wattage Options", value: "50 W, 100 W, 200 W" },
      { label: "Protection", value: "IP66" },
      { label: "Beam", value: "120° asymmetric" },
      { label: "Housing", value: "Die-cast aluminium" },
    ],
    applications: ["Factory yards", "Parking areas", "Warehouses"],
    featured: true,
  },
  {
    slug: "distribution-board-range",
    name: "Distribution Board Range",
    category: "electrical-products",
    model: "FES-DB-SERIES",
    shortDescription: "Surface and flush distribution boards with clean cable management.",
    description:
      "Distribution boards for residential and commercial distribution circuits, supplied with DIN rail mounting and removable gland plates. (Specifications are illustrative.)",
    image: "/images/products/distribution-board.webp",
    imageAlt: "Electrical distribution board shown as an illustrative product reference",
    features: [
      "Powder-coated sheet steel body",
      "DIN rail circuit mounting",
      "Removable top and bottom gland plates",
      "Neutral and earth link included",
    ],
    specifications: [
      { label: "Ways", value: "8, 12, 16, 24" },
      { label: "Mounting", value: "Surface / flush" },
      { label: "Enclosure", value: "Sheet steel, powder coated" },
      { label: "Rating", value: "To suit breaker range" },
    ],
    applications: ["Homes", "Commercial buildings", "Small workshops"],
  },
  {
    slug: "mcb-and-mccb-range",
    name: "MCB & MCCB Range",
    category: "electrical-products",
    model: "FES-MCB-SERIES",
    shortDescription: "Circuit protection devices for domestic and industrial circuits.",
    description:
      "Miniature and moulded case circuit breakers for overload and short-circuit protection across domestic and industrial distribution. (Specifications are illustrative.)",
    image: "/images/products/circuit-breakers.webp",
    imageAlt: "Circuit breakers shown as an illustrative product reference",
    features: [
      "Single, double and triple pole options",
      "Trip curve selection",
      "Din rail mountable",
      "Clear on/off indication",
    ],
    specifications: [
      { label: "Poles", value: "1P, 2P, 3P, 4P" },
      { label: "Breaking Capacity", value: "As per selected rating" },
      { label: "Mounting", value: "DIN rail 35 mm" },
      { label: "Trip Curves", value: "B / C / D" },
    ],
    applications: ["Final distribution", "Motor circuits", "Main incomers"],
  },
  {
    slug: "solar-mounting-structure",
    name: "Solar Mounting Structure",
    category: "solar-accessories",
    model: "FES-MNT-GALV",
    shortDescription: "Galvanised steel structures for rooftop and ground-mount arrays.",
    description:
      "Corrosion-resistant mounting structures engineered for high wind loads, with adjustable tilts for seasonal optimisation. (Specifications are illustrative.)",
    image: "/images/products/solar-mounting-structure.webp",
    imageAlt: "Solar mounting rails and hardware shown as an illustrative product reference",
    features: [
      "Hot-dip galvanised steel",
      "Wind-load engineered profiles",
      "Adjustable tilt options",
      "Compatible with standard module clamps",
    ],
    specifications: [
      { label: "Material", value: "Galvanised steel" },
      { label: "Tilt Range", value: "Fixed or adjustable" },
      { label: "Configurations", value: "Rooftop / ground mount" },
      { label: "Finish", value: "Hot-dip galvanised" },
    ],
    applications: ["Rooftop solar", "Ground-mount arrays", "Carport structures"],
  },
  {
    slug: "dc-cables-connectors",
    name: "DC Cables & Connectors",
    category: "solar-accessories",
    model: "FES-DC-KIT",
    shortDescription: "UV-resistant DC cabling and MC4-compatible connectors.",
    description:
      "Solar-specific DC cables and connectors rated for outdoor exposure, supplied in ready-to-install kits. (Specifications are illustrative.)",
    image: "/images/products/solar-dc-cables.webp",
    imageAlt: "Solar DC cables and connectors shown as an illustrative product reference",
    features: [
      "UV and ozone resistant insulation",
      "Double insulation for DC circuits",
      "IP67 connected rating",
      "Low contact resistance",
    ],
    specifications: [
      { label: "Cross Section", value: "4 mm² / 6 mm²" },
      { label: "Voltage Rating", value: "1500 V DC" },
      { label: "Connector Rating", value: "IP67" },
      { label: "Sheath", value: "XLPE, UV stabilised" },
    ],
    applications: ["String wiring", "Array to inverter runs"],
  },
  {
    slug: "industrial-control-panel",
    name: "Industrial Control Panel",
    category: "industrial-equipment",
    model: "FES-CP-CUSTOM",
    shortDescription: "Custom assembled panels with starters, protection and controls.",
    description:
      "Assembled control panels built to specification in our workshop, including contactors, overloads, indicators and terminal layouts. (Specifications are illustrative — final configuration is quoted per project.)",
    image: "/images/products/industrial-control-panel.webp",
    imageAlt: "Industrial electrical control panel shown as an illustrative product reference",
    features: [
      "Layout engineered per project",
      "Wired and labelled terminal blocks",
      "Quality tested before dispatch",
      "IP rated enclosure options",
    ],
    specifications: [
      { label: "Configuration", value: "Custom per project" },
      { label: "Components", value: "Contactors, relays, protection" },
      { label: "Enclosure", value: "IP54 / IP65 options" },
      { label: "Testing", value: "Pre-dispatch functional test" },
    ],
    applications: ["Plants and mills", "Water pumping stations", "Building services"],
    featured: true,
  },
  {
    slug: "motor-starter-range",
    name: "Motor Starter Range",
    category: "industrial-equipment",
    model: "FES-MS-SERIES",
    shortDescription: "DOL, star-delta and soft starters for industrial motors.",
    description:
      "Motor starting solutions for pumps, blowers and mixers, selected to match motor rating and duty. (Specifications are illustrative.)",
    image: "/images/products/motor-starter.webp",
    imageAlt: "Motor control components shown as an illustrative reference for a motor starter range",
    features: [
      "DOL, star-delta and soft start options",
      "Thermal overload protection",
      "Manual and automatic control modes",
      "Panel-ready assemblies",
    ],
    specifications: [
      { label: "Types", value: "DOL / Star-Delta / Soft" },
      { label: "Protection", value: "Thermal overload" },
      { label: "Control", value: "Manual / auto" },
      { label: "Mounting", value: "Panel mount" },
    ],
    applications: ["Pumps", "Blowers", "Mixers", "Compressors"],
  },
];

export const featuredProducts = products.filter((product) => product.featured);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategoryById(id: CategoryId) {
  return categories.find((category) => category.id === id);
}
