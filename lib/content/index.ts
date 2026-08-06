// Local content layer. Every function here reads the seed data in ./data,
// shaped identically to the Sanity schemas in /sanity/schemas.
//
// TO CONNECT LIVE SANITY LATER:
//   1. `sanity init` inside /sanity, set NEXT_PUBLIC_SANITY_PROJECT_ID /
//      SANITY_DATASET in .env.local, and deploy the schemas in /sanity/schemas.
//   2. Install `next-sanity`, create lib/sanity/client.ts with a configured
//      `createClient`.
//   3. Replace each function body below with the matching GROQ query (a
//      starting point for each is left commented out beneath it). Because the
//      return shapes already match, no page or component needs to change.

import { properties, getPropertyBySlug as _getPropertyBySlug } from "./data/properties";
import { neighbourhoods, getNeighbourhoodBySlug as _getNeighbourhoodBySlug } from "./data/neighbourhoods";
import { settings } from "./data/settings";
import { faqs } from "./data/faqs";
import { journalPosts, getJournalPostBySlug as _getJournalPostBySlug } from "./data/journal";
import { getLegalPageBySlug as _getLegalPageBySlug } from "./data/legal";
import { testimonials } from "./data/testimonials";
import type { Property } from "./types";

export function getProperties() {
  return properties;
}
// GROQ: `*[_type == "property"] | order(name asc)`

export function getFeaturedProperties(excludeSlug?: string) {
  return properties.filter((p) => p.featured && p.slug !== excludeSlug);
}
// GROQ: `*[_type == "property" && featured == true && slug.current != $excludeSlug]`

export function getRelatedProperties(currentSlug: string, count = 3) {
  return properties.filter((p) => p.slug !== currentSlug).slice(0, count);
}

export function getPropertyBySlug(slug: string): Property | undefined {
  return _getPropertyBySlug(slug);
}
// GROQ: `*[_type == "property" && slug.current == $slug][0]`

export function getNeighbourhoods() {
  return neighbourhoods;
}

export function getNeighbourhoodBySlug(slug: string) {
  return _getNeighbourhoodBySlug(slug);
}

export function getSettings() {
  return settings;
}
// GROQ: `*[_type == "settings"][0]`

export function getFaqs(section?: "diaspora" | "general") {
  const list = section ? faqs.filter((f) => f.section === section) : faqs;
  return [...list].sort((a, b) => a.order - b.order);
}

export function getJournalPosts() {
  return [...journalPosts].sort(
    (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
  );
}

export function getJournalPostBySlug(slug: string) {
  return _getJournalPostBySlug(slug);
}

export function getLegalPageBySlug(slug: string) {
  return _getLegalPageBySlug(slug);
}

export function getTestimonials() {
  return testimonials;
}
