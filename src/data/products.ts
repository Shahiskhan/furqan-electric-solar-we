export type CategoryId =
  | "solar-inverters"
  | "vfd-drives"
  | "led-lighting"
  | "electrical-products"
  | "solar-accessories"
  | "industrial-equipment"
  | "solar-panels"
  | "batteries"
  | "agricultural-machinery"
  | "cables"
  | "circuit-breakers"
  | "electrical-protectors"
  | "current-filters"
  | "motors";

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

const unsplashImage = (photoId: string) =>
  `https://images.unsplash.com/${photoId}?auto=format&fit=crop&w=1280&q=85`;

// Free, illustrative stock photography. These images are not Furqan inventory.
// Unsplash License: https://unsplash.com/license
// Pexels License: https://www.pexels.com/license/
const stockImages = {
  solarPanels: unsplashImage("photo-1770068511771-7c146210a55b"),
  inverterStorage: unsplashImage("photo-1780445392417-68b9dccc45f2"),
  electricalControls: unsplashImage("photo-1780034766295-43db0f2a0fb7"),
  breakers: unsplashImage("photo-1544724569-5f546fd6f2b5"),
  cables: unsplashImage("photo-1687038520563-2310e8b06ed2"),
  motor: unsplashImage("photo-1563456020111-f02d832ae94c"),
  led: unsplashImage("photo-1563647214-2bedb91e306a"),
  grainMill: "https://images.pexels.com/photos/40786519/pexels-photo-40786519.jpeg?auto=compress&cs=tinysrgb&w=1280&h=960&dpr=1",
  grainSieving: "https://images.pexels.com/photos/2496592/pexels-photo-2496592.jpeg?auto=compress&cs=tinysrgb&w=1280&h=960&dpr=1",
} as const;

const illustrativeCaption = "Illustrative reference image; exact supplied model may differ.";

export const categories: ProductCategory[] = [
  { id: "solar-panels", name: "Solar Panels", shortName: "Solar Panels", description: "Contact us to confirm current panel models, specifications and availability.", icon: "sun", image: stockImages.solarPanels, imageAlt: "Solar panels in an illustrative stock photo" },
  { id: "solar-inverters", name: "Solar Inverters", shortName: "Inverters", description: "Contact us to confirm current inverter models, specifications and availability.", icon: "sun", image: stockImages.inverterStorage, imageAlt: "Wall-mounted solar inverter and battery storage in an illustrative stock photo" },
  { id: "batteries", name: "Lithium Batteries", shortName: "Batteries", description: "Contact us to confirm battery types, specifications and availability.", icon: "cpu", image: stockImages.inverterStorage, imageAlt: "Wall-mounted solar inverter and battery storage in an illustrative stock photo" },
  { id: "solar-accessories", name: "Solar Accessories", shortName: "Solar Accessories", description: "Ask us about solar accessories and confirm current specifications and availability.", icon: "sun", image: stockImages.cables, imageAlt: "Electrical cables in an illustrative stock photo" },
  { id: "cables", name: "DC & AC Cables", shortName: "Cables", description: "Contact us to confirm available cable types, ratings and specifications.", icon: "plug", image: stockImages.cables, imageAlt: "Electrical cables in an illustrative stock photo" },
  { id: "vfd-drives", name: "VFD Drives", shortName: "VFD Drives", description: "Ask us about VFD drives and confirm current models and ratings for your requirement.", icon: "activity", image: stockImages.electricalControls, imageAlt: "Industrial electrical controls in an illustrative stock photo" },
  { id: "circuit-breakers", name: "AC & DC Circuit Breakers", shortName: "Circuit Breakers", description: "Contact us to confirm current AC and DC circuit breaker options and ratings.", icon: "plug", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo" },
  { id: "electrical-protectors", name: "Electrical Protectors", shortName: "Protectors", description: "Ask us about electrical protection products and confirm suitable specifications.", icon: "plug", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo" },
  { id: "current-filters", name: "Current Filters", shortName: "Current Filters", description: "Contact us to confirm current filter options, specifications and availability.", icon: "activity", image: stockImages.electricalControls, imageAlt: "Industrial electrical controls in an illustrative stock photo" },
  { id: "motors", name: "Heavy-Duty Motors", shortName: "Motors", description: "Contact us to confirm available motor types, ratings and specifications.", icon: "activity", image: stockImages.motor, imageAlt: "Industrial motor in an illustrative stock photo" },
  { id: "industrial-equipment", name: "Industrial Electrical Equipment", shortName: "Industrial", description: "Ask us about industrial electrical equipment and confirm current availability.", icon: "cpu", image: stockImages.electricalControls, imageAlt: "Industrial electrical controls in an illustrative stock photo" },
  { id: "electrical-products", name: "Electrical Products", shortName: "Electrical", description: "Contact us to confirm current electrical product options, specifications and availability.", icon: "plug", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo" },
  { id: "led-lighting", name: "LED Bulbs & Lighting", shortName: "LED Lighting", description: "Ask us to confirm current LED lighting options and verified specifications.", icon: "lightbulb", image: stockImages.led, imageAlt: "LED light bulb in an illustrative stock photo" },
  { id: "agricultural-machinery", name: "Agricultural Machinery", shortName: "Agricultural", description: "Ask us about flour mills, wheat cleaning and sieving machines, and related equipment.", icon: "cpu", image: stockImages.grainSieving, imageAlt: "Grain sieving machine in an illustrative stock photo" },
];

export const products: Product[] = [
  { slug: "solar-panels", name: "Solar Panels", category: "solar-panels", model: "", shortDescription: "Contact us for current panel models, verified specifications and availability.", description: "Brands, models, technical ratings and availability are confirmed on inquiry.", image: stockImages.solarPanels, imageAlt: "Solar panels in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [], featured: true },
  { slug: "solar-inverters", name: "Solar Inverters", category: "solar-inverters", model: "", shortDescription: "Contact us for current inverter models, verified specifications and availability.", description: "Brands, models, technical ratings and availability are confirmed on inquiry.", image: stockImages.inverterStorage, imageAlt: "Wall-mounted solar inverter and battery storage in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [], featured: true },
  { slug: "lithium-batteries", name: "Lithium Batteries", category: "batteries", model: "", shortDescription: "Contact us for current battery types, verified specifications and availability.", description: "Battery chemistry, capacity, brands and availability are confirmed on inquiry.", image: stockImages.inverterStorage, imageAlt: "Wall-mounted solar inverter and battery storage in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [], featured: true },
  { slug: "solar-accessories", name: "Solar Accessories", category: "solar-accessories", model: "", shortDescription: "Ask us about available solar accessories and verified specifications.", description: "Product types, brands, specifications and availability are confirmed on inquiry.", image: stockImages.cables, imageAlt: "Electrical cables in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [], featured: true },
  { slug: "dc-cables", name: "DC Cables", category: "cables", model: "", shortDescription: "Contact us for available DC cable options and verified ratings.", description: "Cable construction, ratings, brands and availability are confirmed on inquiry.", image: stockImages.cables, imageAlt: "Electrical cables in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "ac-cables", name: "AC Cables", category: "cables", model: "", shortDescription: "Contact us for available AC cable options and verified ratings.", description: "Cable construction, ratings, brands and availability are confirmed on inquiry.", image: stockImages.cables, imageAlt: "Electrical cables in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "vfd-drives", name: "VFD Drives", category: "vfd-drives", model: "", shortDescription: "Ask us about current VFD models and suitability for your application.", description: "Brands, models, technical ratings and availability are confirmed on inquiry.", image: stockImages.electricalControls, imageAlt: "Industrial electrical controls in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [], featured: true },
  { slug: "dc-circuit-breakers", name: "DC Circuit Breakers", category: "circuit-breakers", model: "", shortDescription: "Contact us for current DC circuit breaker options and verified ratings.", description: "Brands, ratings and availability are confirmed on inquiry.", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "ac-circuit-breakers", name: "AC Circuit Breakers", category: "circuit-breakers", model: "", shortDescription: "Contact us for current AC circuit breaker options and verified ratings.", description: "Brands, ratings and availability are confirmed on inquiry.", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "electrical-protectors", name: "Electrical Protectors", category: "electrical-protectors", model: "", shortDescription: "Ask us about electrical protection products and verified specifications.", description: "Product types, ratings, brands and availability are confirmed on inquiry.", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "current-filters", name: "Current Filters", category: "current-filters", model: "", shortDescription: "Contact us for current filter options and verified specifications.", description: "Product types, ratings, brands and availability are confirmed on inquiry.", image: stockImages.electricalControls, imageAlt: "Industrial electrical controls in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "heavy-duty-motors", name: "Heavy-Duty Motors", category: "motors", model: "", shortDescription: "Contact us for available motor types, verified ratings and specifications.", description: "Motor type, ratings, brands and availability are confirmed on inquiry.", image: stockImages.motor, imageAlt: "Industrial motor in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "industrial-electrical-equipment", name: "Industrial Electrical Equipment", category: "industrial-equipment", model: "", shortDescription: "Ask us about industrial electrical equipment and current availability.", description: "Product types, ratings, brands and availability are confirmed on inquiry.", image: stockImages.electricalControls, imageAlt: "Industrial electrical controls in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "electrical-products", name: "Electrical Products", category: "electrical-products", model: "", shortDescription: "Contact us for current electrical product options and verified specifications.", description: "Product types, ratings, brands and availability are confirmed on inquiry.", image: stockImages.breakers, imageAlt: "Circuit breakers in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "led-lighting", name: "LED Bulbs & Lighting", category: "led-lighting", model: "", shortDescription: "Ask us to confirm current LED lighting options and specifications.", description: "Product types, ratings, brands and availability are confirmed on inquiry.", image: stockImages.led, imageAlt: "LED light bulb in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "flour-mills", name: "Flour Mills", category: "agricultural-machinery", model: "", shortDescription: "Ask us about flour mills (آٹا چکی), available models and specifications.", description: "Available machinery, models, specifications and suitability are confirmed on inquiry.", image: stockImages.grainMill, imageAlt: "Grain milling machine in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
  { slug: "wheat-cleaning-sieving-machines", name: "Wheat Cleaning and Sieving Machines", category: "agricultural-machinery", model: "", shortDescription: "Ask us about wheat cleaning and sieving machinery, availability and specifications.", description: "Available machinery, models, specifications and suitability are confirmed on inquiry.", image: stockImages.grainSieving, imageAlt: "Grain sieving machine in an illustrative stock photo", imageCaption: illustrativeCaption, features: [], specifications: [], applications: [] },
];
export const featuredProducts = products.filter((product) => product.featured);

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getCategoryById(id: CategoryId) {
  return categories.find((category) => category.id === id);
}
