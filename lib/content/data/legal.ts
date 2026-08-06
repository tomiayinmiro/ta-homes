// Standard boilerplate templates — pending Tomi's legal review before launch (§9).
import type { LegalPage } from "../types";

export const legalPages: LegalPage[] = [
  {
    title: "Privacy policy",
    slug: "privacy",
    body: [
      "TA Homes ('we', 'us', 'our') respects your privacy. This policy explains what information we collect through this website, why we collect it, and how it's used.",
      "Information we collect: when you send an enquiry, message us on WhatsApp, or submit a contact form, we collect the details you provide — typically your name, email address, phone number, and the content of your message.",
      "How we use it: we use this information only to respond to your enquiry, share property details, and, where you've agreed, follow up about homes that may interest you. We do not sell or rent your information to third parties.",
      "Data sharing: we share information only where necessary to complete a transaction you've requested (for example, with legal counsel during a property closing), or where required by law.",
      "Your rights: you can ask us at any time what information we hold about you, ask us to correct it, or ask us to delete it, by emailing tomiayinmiro@gmail.com.",
      "Changes to this policy: we'll update this page if our practices change. This is a standard template pending final legal review and may be revised before launch.",
    ],
  },
  {
    title: "Terms of use",
    slug: "terms",
    body: [
      "By using this website, you agree to these terms. If you don't agree, please don't use the site.",
      "Property listings: every property shown on this site is described to the best of our knowledge at the time of publishing. Availability, pricing, and specifications can change without notice — always confirm current details with Tomi directly before making a decision.",
      "No binding offer: nothing on this website constitutes a binding offer to sell. A sale is only agreed once both parties sign a formal contract.",
      "Intellectual property: all photography, copy, and branding on this site belong to TA Homes (RC 1501943) unless otherwise credited, and may not be reproduced without permission.",
      "Limitation of liability: TA Homes is not liable for decisions made solely on the basis of information found on this website without independent verification.",
      "Governing law: these terms are governed by the laws of the Federal Republic of Nigeria.",
      "This is a standard template pending final legal review and may be revised before launch.",
    ],
  },
];

export function getLegalPageBySlug(slug: string): LegalPage | undefined {
  return legalPages.find((p) => p.slug === slug);
}
