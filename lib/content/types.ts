export interface ImageAsset {
  src: string;
  alt: string;
}

export interface Neighbourhood {
  name: string;
  slug: string;
  description: string[];
}

export interface Property {
  name: string;
  slug: string;
  type: "villa" | "apartment";
  status: "available" | "sold" | "reserved";
  bedrooms: number;
  bathrooms: number;
  size: number;
  features: string[];
  neighbourhood: string;
  mapCoords: { lat: number; lng: number };
  priceNaira: number;
  paymentPlan: string;
  gallery: ImageAsset[];
  floorPlan: ImageAsset;
  videoUrl?: string;
  shortDescription: string;
  longDescription: string[];
  featured: boolean;
}

export interface Settings {
  fxRate: number;
  whatsappNumber: string;
  defaultWhatsappMessage: string;
  instagramHandle: string;
  featuredInstagramPosts: { image: ImageAsset; url: string }[];
  contactEmail: string;
  phones: string[];
  officeAddress: string;
  rcNumber: string;
}

export interface Testimonial {
  quote: string;
  buyerName: string;
  buyerCity: string;
  propertySlug?: string;
}

export interface JournalPost {
  title: string;
  slug: string;
  coverImage: ImageAsset;
  publishDate: string;
  excerpt: string;
  body: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  section: "diaspora" | "general";
  order: number;
}

export interface LegalPage {
  title: string;
  slug: string;
  body: string[];
}
