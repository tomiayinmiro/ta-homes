import { defineField, defineType } from "sanity";

export default defineType({
  name: "settings",
  title: "Settings",
  type: "document",
  __experimental_formPreviewTitle: false,
  fields: [
    defineField({ name: "fxRate", title: "FX rate (₦ per $1)", type: "number", validation: (r) => r.required() }),
    defineField({ name: "whatsappNumber", title: "WhatsApp number (intl, no +)", type: "string" }),
    defineField({ name: "defaultWhatsappMessage", title: "Default WhatsApp message", type: "string" }),
    defineField({ name: "instagramHandle", title: "Instagram handle", type: "string" }),
    defineField({
      name: "featuredInstagramPosts",
      title: "Featured Instagram posts",
      type: "array",
      of: [
        {
          type: "object",
          fields: [
            { name: "image", type: "image", title: "Image" },
            { name: "url", type: "url", title: "Instagram URL" },
          ],
        },
      ],
      validation: (r) => r.max(6),
    }),
    defineField({ name: "contactEmail", title: "Contact email", type: "string" }),
    defineField({ name: "phones", title: "Phone numbers", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "officeAddress", title: "Office address", type: "string" }),
    defineField({ name: "rcNumber", title: "RC number", type: "string" }),
  ],
});
