// Demo launch inventory. Specs, pricing, and descriptions are placeholder
// content pending Tomi's real property data (see §9 of the build spec).
// Photography is AI-generated placeholder — swap for the real shoot before launch.
import type { Property } from "../types";

export const properties: Property[] = [
  {
    name: "Katampe Rise",
    slug: "katampe-rise",
    type: "villa",
    status: "available",
    bedrooms: 4,
    bathrooms: 5,
    size: 420,
    features: [
      "24hr power",
      "Borehole & water treatment",
      "Fitted kitchen",
      "CCTV",
      "Gated compound",
      "2 covered parking spaces",
      "Hardwood floors",
      "Private garden",
    ],
    neighbourhood: "katampe",
    mapCoords: { lat: 9.1, lng: 7.4667 },
    priceNaira: 100_000_000,
    paymentPlan: "40% down, balance over 12 months",
    gallery: [
      { src: "/images/properties/katampe-rise/gallery-1.png", alt: "Katampe Rise — exterior and pool at dusk" },
      { src: "/images/properties/katampe-rise/gallery-2.png", alt: "Katampe Rise — living room" },
      { src: "/images/properties/katampe-rise/gallery-3.png", alt: "Katampe Rise — kitchen" },
      { src: "/images/properties/katampe-rise/gallery-4.png", alt: "Katampe Rise — bathroom" },
      { src: "/images/properties/katampe-rise/gallery-5.png", alt: "Katampe Rise — entrance hall and staircase" },
    ],
    floorPlan: { src: "/images/properties/katampe-rise/floorplan.jpg", alt: "Katampe Rise floor plan" },
    shortDescription:
      "Four bedrooms on a quiet street in Katampe, with long views over the city and room to grow.",
    longDescription: [
      "Katampe Rise sits above the everyday rush, on a quiet street with long views over Abuja. The compound is gated and shares the hillside calm the neighbourhood is known for.",
      "Inside: four bedrooms, hardwood floors throughout, and a fitted kitchen built for a family that cooks together. The living room opens onto a private garden that catches the evening light.",
      "Move-in ready, with space in the compound for a second building if you choose to build later. A short drive to Maitama and the airport road, but the pace here is unhurried.",
    ],
    featured: true,
  },
  {
    name: "Jabi Waterview",
    slug: "jabi-waterview",
    type: "apartment",
    status: "available",
    bedrooms: 3,
    bathrooms: 3,
    size: 180,
    features: [
      "24hr power (mains + generator)",
      "Secure parking",
      "Balcony",
      "Fitted kitchen",
      "CCTV",
      "Estate security",
      "Study nook",
    ],
    neighbourhood: "jabi",
    mapCoords: { lat: 9.0765, lng: 7.4165 },
    priceNaira: 62_000_000,
    paymentPlan: "30% down, balance over 9 months",
    gallery: [
      { src: "/images/properties/jabi-waterview/gallery-1.png", alt: "Jabi Waterview — aerial view over Jabi Lake at dusk" },
      { src: "/images/properties/jabi-waterview/gallery-2.png", alt: "Jabi Waterview — living room" },
      { src: "/images/properties/jabi-waterview/gallery-3.png", alt: "Jabi Waterview — kitchen" },
      { src: "/images/properties/jabi-waterview/gallery-4.png", alt: "Jabi Waterview — bedroom" },
      { src: "/images/properties/jabi-waterview/gallery-5.png", alt: "Jabi Waterview — bathroom" },
    ],
    // NOTE: identical source file to Wuse Central's floor plan (same upload, two names) —
    // published at Tomi's explicit direction. Replace with the correct distinct plan later.
    floorPlan: { src: "/images/properties/jabi-waterview/floorplan.jpg", alt: "Jabi Waterview floor plan" },
    shortDescription:
      "Three bedrooms minutes from Jabi Lake, close to schools, the mall, and the gym you'll actually use.",
    longDescription: [
      "Jabi Waterview puts you in the middle of the neighbourhood the city lives in every day. Jabi Lake Mall, restaurants, and good schools are all a short walk or drive away.",
      "The apartment is on the third floor, with a balcony that looks out toward the lake. Three bedrooms, a study nook, and a kitchen with enough counter space to actually cook.",
      "The building has 24hr power, a backup generator, and secure parking. Well connected to the airport road for early flights.",
    ],
    featured: true,
  },
  {
    name: "Guzape Hill House",
    slug: "guzape-hill-house",
    type: "villa",
    status: "available",
    bedrooms: 5,
    bathrooms: 6,
    size: 560,
    features: [
      "24hr power",
      "Borehole",
      "Staff quarters",
      "2-car garage",
      "CCTV & perimeter fence",
      "Fitted kitchen",
      "Family lounge",
      "Panoramic terrace",
    ],
    neighbourhood: "guzape",
    mapCoords: { lat: 9.0402, lng: 7.5222 },
    priceNaira: 100_000_000,
    paymentPlan: "50% down, balance over 12 months",
    gallery: [
      { src: "/images/properties/guzape-hill-house/gallery-1.png", alt: "Guzape Hill House — aerial exterior at dusk" },
      { src: "/images/properties/guzape-hill-house/gallery-2.png", alt: "Guzape Hill House — living room" },
      { src: "/images/properties/guzape-hill-house/gallery-3.png", alt: "Guzape Hill House — kitchen" },
      { src: "/images/properties/guzape-hill-house/gallery-4.png", alt: "Guzape Hill House — bedroom" },
      { src: "/images/properties/guzape-hill-house/gallery-5.png", alt: "Guzape Hill House — bathroom" },
    ],
    // NOTE: source file is a watermarked Dreamstime stock comp (image ID 354107454, © Hashir
    // Hussain), not a licensed asset. Published at Tomi's explicit direction — replace with a
    // licensed or custom-drawn floor plan before real launch.
    floorPlan: { src: "/images/properties/guzape-hill-house/floorplan.webp", alt: "Guzape Hill House floor plan" },
    shortDescription:
      "Five bedrooms on the Guzape hillside, with panoramic views and the kind of privacy that's hard to find in the city.",
    longDescription: [
      "Guzape rewards buyers who like a little distance. This house sits on the hillside on the edge of Asokoro, with panoramic views and low traffic.",
      "Five bedrooms across two floors, a family lounge upstairs separate from the main living room, and a kitchen designed for entertaining. Staff quarters and a two-car garage complete the compound.",
      "Close enough to the Central Business District that the drive still feels short, quiet enough that you won't notice the city at all.",
    ],
    featured: false,
  },
  {
    name: "Maitama Court",
    slug: "maitama-court",
    type: "villa",
    status: "available",
    bedrooms: 4,
    bathrooms: 5,
    size: 310,
    features: [
      "24hr power",
      "Imported kitchen fittings",
      "Study / 5th bedroom",
      "Formal dining room",
      "CCTV",
      "2 covered parking spaces",
      "High ceilings",
    ],
    neighbourhood: "maitama",
    mapCoords: { lat: 9.0932, lng: 7.4898 },
    priceNaira: 88_000_000,
    paymentPlan: "40% down, balance over 12 months",
    gallery: [
      { src: "/images/properties/maitama-court/gallery-1.png", alt: "Maitama Court — street exterior at dusk" },
      { src: "/images/properties/maitama-court/gallery-2.png", alt: "Maitama Court — bedroom" },
      { src: "/images/properties/maitama-court/gallery-3.png", alt: "Maitama Court — study" },
      { src: "/images/properties/maitama-court/gallery-4.png", alt: "Maitama Court — kitchen" },
      { src: "/images/properties/maitama-court/gallery-5.png", alt: "Maitama Court — formal dining room" },
    ],
    floorPlan: { src: "/images/properties/maitama-court/floorplan.jpg", alt: "Maitama Court floor plan" },
    shortDescription: "Four bedrooms on a tree-lined Maitama street — the address that holds its value.",
    longDescription: [
      "Maitama sets the standard. Wide, tree-lined streets, discreet gates, and neighbours who've been here a generation.",
      "This townhouse has four bedrooms, a formal dining room, and a study that doubles as a fifth bedroom. Hardwood floors, high ceilings, and a kitchen fitted with imported cabinetry.",
      "Buy this one to hold. Properties in Maitama don't come up often, and they don't lose their footing.",
    ],
    featured: true,
  },
  {
    name: "Wuse Central",
    slug: "wuse-central",
    type: "villa",
    status: "available",
    bedrooms: 5,
    bathrooms: 6,
    size: 480,
    features: [
      "24hr power",
      "Private pool",
      "Outdoor kitchen & dining deck",
      "Home library / study",
      "CCTV & gated entrance",
      "3-car driveway",
      "Primary suite with pool view",
      "Fitted kitchen",
    ],
    neighbourhood: "wuse",
    mapCoords: { lat: 9.0643, lng: 7.483 },
    priceNaira: 97_000_000,
    paymentPlan: "40% down, balance over 12 months",
    gallery: [
      { src: "/images/properties/wuse-central/gallery-1.png", alt: "Wuse Central — entrance and driveway" },
      { src: "/images/properties/wuse-central/gallery-2.png", alt: "Wuse Central — home library and study" },
      { src: "/images/properties/wuse-central/gallery-3.png", alt: "Wuse Central — kitchen overlooking the pool" },
      { src: "/images/properties/wuse-central/gallery-4.png", alt: "Wuse Central — primary suite with pool view" },
      { src: "/images/properties/wuse-central/gallery-5.png", alt: "Wuse Central — outdoor kitchen and dining deck" },
    ],
    // NOTE: identical source file to Jabi Waterview's floor plan (same upload, two names) —
    // published at Tomi's explicit direction. Replace with the correct distinct plan later.
    floorPlan: { src: "/images/properties/wuse-central/floorplan.jpg", alt: "Wuse Central floor plan" },
    shortDescription: "Five bedrooms in the heart of Wuse, with a private pool and an outdoor kitchen built for entertaining.",
    longDescription: [
      "Wuse puts you at Abuja's centre, and this villa still finds room to breathe — a private pool, a covered outdoor kitchen, and a gated driveway with space for three cars.",
      "Inside: a double-height library, a kitchen with two islands that opens onto the pool deck, and a primary suite that looks out over the water. Five bedrooms in total, six bathrooms, finished top to bottom.",
      "For a buyer who wants villa space without leaving the centre of the city — minutes from the banks, restaurants, and the business district that make Wuse what it is.",
    ],
    featured: false,
  },
];

export function getPropertyBySlug(slug: string): Property | undefined {
  return properties.find((p) => p.slug === slug);
}
