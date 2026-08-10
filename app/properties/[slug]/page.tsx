import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Container from "@/components/container";
import Gallery from "@/components/gallery";
import SpecsStrip from "@/components/specs-strip";
import SmartImage from "@/components/smart-image";
import Button from "@/components/button";
import InquiryForm from "@/components/inquiry-form";
import PropertyCard from "@/components/property-card";
import {
  getProperties,
  getPropertyBySlug,
  getNeighbourhoodBySlug,
  getSettings,
  getRelatedProperties,
} from "@/lib/content";
import { formatNaira, formatUsd, nairaToUsd } from "@/lib/currency";
import { propertyWhatsappLink } from "@/lib/whatsapp";
import { toYoutubeEmbedUrl } from "@/lib/youtube";
import WhatsAppIcon from "@/components/whatsapp-icon";

type Params = { slug: string };

export function generateStaticParams() {
  return getProperties().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) return {};
  return {
    title: property.name,
    description: property.shortDescription,
  };
}

export default async function PropertyDetailPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const property = getPropertyBySlug(slug);
  if (!property) notFound();

  const settings = getSettings();
  const neighbourhood = getNeighbourhoodBySlug(property.neighbourhood);
  const usd = nairaToUsd(property.priceNaira, settings.fxRate);
  const waHref = propertyWhatsappLink(settings.whatsappNumber, property.name);
  const embedUrl = property.videoUrl ? toYoutubeEmbedUrl(property.videoUrl) : null;
  const relatedProperties = getRelatedProperties(property.slug, 3);
  const mapSrc = `https://www.google.com/maps?q=${property.mapCoords.lat},${property.mapCoords.lng}&z=15&output=embed`;

  return (
    <div>
      <Container className="pt-8 md:pt-12">
        <Gallery images={property.gallery} />

        <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
          <div>
            <h1 className="font-display text-3xl text-ink md:text-4xl">{property.name}</h1>
            <p className="label-caps mt-2 text-xs text-ink/50">
              {neighbourhood?.name} · {property.status}
            </p>
          </div>
          <div className="sm:text-right">
            <p className="font-display text-3xl text-ink md:text-4xl">{formatNaira(property.priceNaira)}</p>
            <p className="mt-1 text-sm text-ink/60">≈ {formatUsd(usd)} · payment plan available</p>
          </div>
        </div>

        <div className="mt-8">
          <SpecsStrip property={property} />
        </div>

        {embedUrl && (
          <div className="mt-12">
            <div className="aspect-video overflow-hidden rounded-xl">
              <iframe
                src={embedUrl}
                title={`${property.name} video walkthrough`}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
              />
            </div>
          </div>
        )}

        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3">
          <div className="md:col-span-2">
            <h2 className="font-display text-xl text-ink">About this home</h2>
            <div className="mt-4 space-y-4 text-[15px] leading-relaxed text-ink/75">
              {property.longDescription.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>
            {property.paymentPlan && (
              <p className="mt-6 text-sm text-ink/60">
                <span className="label-caps text-ink/40">Payment plan </span>
                {property.paymentPlan}
              </p>
            )}
          </div>
          <div>
            <h2 className="font-display text-xl text-ink">Features</h2>
            <ul className="mt-4">
              {property.features.map((feature) => (
                <li key={feature} className="hairline-b border-b py-3 text-sm text-ink/75">
                  {feature}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div>
            <h2 className="font-display text-xl text-ink">Floor plan</h2>
            <a
              href={property.floorPlan.src}
              target="_blank"
              rel="noopener noreferrer"
              className="relative mt-4 block aspect-[3/2] overflow-hidden rounded-xl bg-sand"
            >
              <SmartImage
                src={property.floorPlan.src}
                alt={property.floorPlan.alt}
                fill
                sizes="(min-width: 768px) 570px, 100vw"
                className="absolute inset-0 object-cover"
                placeholderLabel="Floor plan"
                placeholderCaption="Coming soon"
              />
            </a>
          </div>
          <div>
            <h2 className="font-display text-xl text-ink">Location</h2>
            <div className="mt-4 aspect-[3/2] overflow-hidden rounded-xl">
              <iframe
                src={mapSrc}
                title={`Map of ${property.name}`}
                className="h-full w-full border-0"
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </Container>

      <section className="mt-16 bg-ink py-16 text-bone md:py-20">
        <Container className="max-w-xl text-center">
          <h2 className="font-display text-2xl md:text-3xl">Interested in {property.name}?</h2>
          <p className="mt-3 text-bone/70">
            Tomi replies personally, usually within a day. Send a WhatsApp message or leave your details below.
          </p>
          <div className="mt-8 flex flex-col items-center gap-3 sm:flex-row sm:justify-center">
            <Button href={waHref} variant="whatsapp">
              <WhatsAppIcon className="h-4 w-4" />
              Message Tomi on WhatsApp
            </Button>
            <details className="w-full sm:w-auto">
              <summary className="inline-flex w-full cursor-pointer list-none items-center justify-center rounded-full border border-bone/30 px-6 py-3 text-sm font-medium text-bone transition-colors hover:bg-bone/10 sm:w-auto">
                Send an enquiry
              </summary>
              <div className="mt-6 text-left">
                <InquiryForm propertyName={property.name} dark />
              </div>
            </details>
          </div>
        </Container>
      </section>

      <Container className="py-16 md:py-20">
        <h2 className="font-display text-2xl text-ink md:text-3xl">Related homes</h2>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {relatedProperties.map((p) => (
            <PropertyCard key={p.slug} property={p} fxRate={settings.fxRate} />
          ))}
        </div>
      </Container>
    </div>
  );
}
