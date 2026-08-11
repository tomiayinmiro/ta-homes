import type { JournalPost } from "../types";

export const journalPosts: JournalPost[] = [
  {
    title: "Buying a home in Abuja without flying in",
    slug: "buying-a-home-in-abuja-without-flying-in",
    // NOTE: aerial photo of an existing Abuja development, source/rights unconfirmed —
    // published at Tomi's explicit direction. Replace with owned photography if unlicensed.
    coverImage: { src: "/images/journal/journal-1.webp", alt: "An aerial view of a residential development in Abuja" },
    publishDate: "2026-07-15",
    excerpt:
      "Most of our diaspora buyers never see the house in person until they land with the keys. Here's what that process actually looks like.",
    body: [
      "The question we hear most from London, Houston, Toronto, and Dubai is some version of: how do I trust a house I haven't stood inside?",
      "The honest answer is that you don't skip the trust part — you just build it differently. A video call instead of a viewing. A recorded walkthrough instead of an open house. Documentation reviewed line by line over a screen share instead of across a table.",
      "What doesn't change is who you're dealing with. Tomi takes every diaspora buyer through the same steps he'd walk a family through in person: browse the current homes, get on a call, see the property live on video, and only then talk numbers.",
      "By the time you're ready to pay, you've seen more of the house than most in-person buyers do — because the walkthrough is unhurried, and you can ask to see anything twice.",
    ],
  },
  {
    title: "Why Katampe is Abuja's quietest new address",
    slug: "why-katampe-is-abujas-quietest-new-address",
    // NOTE: source image has a "Katampe Extension" title card baked in, consistent with a
    // screenshot from a third party's drone-tour video rather than TA Homes' own footage —
    // published at Tomi's explicit direction. Replace with owned photography if unlicensed.
    coverImage: { src: "/images/journal/journal-2.jpg", alt: "An aerial view of the Katampe Extension area, Abuja" },
    publishDate: "2026-06-02",
    excerpt:
      "Katampe doesn't announce itself. That's exactly why young families and returning professionals keep choosing it.",
    body: [
      "Katampe sits high enough above the city that the traffic noise thins out before it reaches you. It's not gated in the estate sense — it's just quiet, in the way a neighbourhood gets quiet when nobody's in a hurry to leave.",
      "The families moving here now are mostly the same profile: young, working, often with one parent commuting to Maitama or the CBD and the other keeping the household running. They want space without the isolation of the far outskirts.",
      "New builds in Katampe still have room to breathe — bigger plots, room for a garden, sometimes space to add a second structure later. That's getting harder to find closer to the centre.",
      "It won't stay this quiet forever. But for now, it's one of the few places in Abuja where a family can get real space at a price that still makes sense.",
    ],
  },
];

export function getJournalPostBySlug(slug: string): JournalPost | undefined {
  return journalPosts.find((p) => p.slug === slug);
}
