import { defineField, defineType } from "sanity";

export default defineType({
  name: "property",
  title: "Property",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "slug", title: "Slug", type: "slug", options: { source: "name" }, validation: (r) => r.required() }),
    defineField({
      name: "type",
      title: "Type",
      type: "string",
      options: { list: ["villa", "apartment"] },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "status",
      title: "Status",
      type: "string",
      options: { list: ["available", "sold", "reserved"] },
      initialValue: "available",
    }),
    defineField({ name: "bedrooms", title: "Bedrooms", type: "number" }),
    defineField({ name: "bathrooms", title: "Bathrooms", type: "number" }),
    defineField({ name: "size", title: "Size (sqm)", type: "number" }),
    defineField({ name: "features", title: "Features", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "neighbourhood", title: "Neighbourhood", type: "reference", to: [{ type: "neighbourhood" }] }),
    defineField({ name: "mapCoords", title: "Map coordinates", type: "geopoint" }),
    defineField({ name: "priceNaira", title: "Price (₦)", type: "number", validation: (r) => r.required() }),
    defineField({ name: "paymentPlan", title: "Payment plan", type: "array", of: [{ type: "block" }] }),
    defineField({
      name: "gallery",
      title: "Gallery",
      type: "array",
      of: [{ type: "image", options: { hotspot: true } }],
    }),
    defineField({ name: "floorPlan", title: "Floor plan", type: "image" }),
    defineField({ name: "videoUrl", title: "Video walkthrough (YouTube URL)", type: "url" }),
    defineField({ name: "shortDescription", title: "Short description", type: "string" }),
    defineField({ name: "longDescription", title: "Long description", type: "array", of: [{ type: "block" }] }),
    defineField({ name: "featured", title: "Featured on home page", type: "boolean", initialValue: false }),
  ],
  preview: {
    select: { title: "name", subtitle: "status", media: "gallery.0" },
  },
});
