import { defineField, defineType } from "sanity";

export default defineType({
  name: "testimonial",
  title: "Testimonial",
  type: "document",
  fields: [
    defineField({ name: "quote", title: "Quote", type: "text", validation: (r) => r.required() }),
    defineField({ name: "buyerName", title: "Buyer name", type: "string", validation: (r) => r.required() }),
    defineField({ name: "buyerCity", title: "Buyer city", type: "string" }),
    defineField({ name: "property", title: "Related property", type: "reference", to: [{ type: "property" }] }),
  ],
});
