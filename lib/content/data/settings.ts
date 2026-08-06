// FX rate is a placeholder — Tomi updates this weekly in Sanity once connected.
import type { Settings } from "../types";

export const settings: Settings = {
  fxRate: 1600,
  whatsappNumber: "2348103525153",
  defaultWhatsappMessage: "Hi Tomi, I'm interested in a TA Homes property.",
  instagramHandle: "tomi.praise.9",
  featuredInstagramPosts: Array.from({ length: 6 }, (_, i) => ({
    image: { src: `/images/instagram/insta-${i + 1}.jpg`, alt: `TA Homes on Instagram — post ${i + 1}` },
    url: "https://instagram.com/tomi.praise.9",
  })),
  contactEmail: "tomiayinmiro@gmail.com",
  phones: ["07075511070", "08103525153"],
  officeAddress: "Pipeline, Kubwa, Abuja",
  rcNumber: "1501943",
};
