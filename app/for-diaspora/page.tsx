import type { Metadata } from "next";
import Container from "@/components/container";
import Button from "@/components/button";
import DiasporaHero from "@/components/diaspora-hero";
import PropertyCard from "@/components/property-card";
import FaqAccordion from "@/components/faq-accordion";
import TestimonialSlot from "@/components/testimonial-slot";
import WhatsAppIcon from "@/components/whatsapp-icon";
import { getFeaturedProperties, getSettings, getFaqs } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "For diaspora buyers",
  description: "Buy a home in Abuja from London, Houston, Toronto, or anywhere — without flying in.",
};

const steps = [
  {
    number: "01",
    title: "Browse",
    description: "Look through current homes online. Save the ones you love.",
  },
  {
    number: "02",
    title: "WhatsApp",
    description: "Message Tomi. He replies personally within a day.",
  },
  {
    number: "03",
    title: "Virtual tour",
    description: "Live video walkthrough at your convenience — any time zone.",
  },
  {
    number: "04",
    title: "Handover",
    description: "We handle documentation, payment, and keys — remotely, end to end.",
  },
];

export default function ForDiasporaPage() {
  const settings = getSettings();
  const featured = getFeaturedProperties().slice(0, 3);
  const faqs = getFaqs("diaspora");
  const waHref = whatsappLink(settings.whatsappNumber, settings.defaultWhatsappMessage);

  return (
    <div>
      <DiasporaHero />

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="font-display text-2xl text-ink md:text-3xl">How it works</h2>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((step) => (
              <div key={step.number}>
                <p className="font-display text-4xl text-clay">{step.number}</p>
                <h3 className="mt-3 font-display text-lg text-ink">{step.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/65">{step.description}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="font-display text-2xl text-ink md:text-3xl">Available now</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.slug} property={p} fxRate={settings.fxRate} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="max-w-3xl">
          <h2 className="font-display text-2xl text-ink md:text-3xl">Questions people ask</h2>
          <div className="mt-8">
            <FaqAccordion items={faqs} />
          </div>
        </Container>
      </section>

      <TestimonialSlot />

      <section className="bg-sand py-16 md:py-20">
        <Container className="max-w-lg text-center">
          <h2 className="font-display text-2xl text-ink md:text-3xl">Start a conversation.</h2>
          <p className="mt-3 text-ink/70">Tell Tomi what you&apos;re looking for — he&apos;ll take it from there.</p>
          <div className="mt-8 flex justify-center">
            <Button href={waHref} variant="whatsapp">
              <WhatsAppIcon className="h-4 w-4" />
              Message Tomi on WhatsApp
            </Button>
          </div>
        </Container>
      </section>
    </div>
  );
}
