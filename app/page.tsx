import Image from "next/image";
import Link from "next/link";
import Container from "@/components/container";
import Button from "@/components/button";
import PropertyCard from "@/components/property-card";
import SmartImage from "@/components/smart-image";
import TestimonialSlot from "@/components/testimonial-slot";
import JournalPreview from "@/components/journal-preview";
import { getFeaturedProperties, getSettings } from "@/lib/content";

export default function HomePage() {
  const featured = getFeaturedProperties().slice(0, 3);
  const settings = getSettings();

  return (
    <div>
      <section className="relative flex min-h-[85vh] items-end overflow-hidden">
        <Image
          src="/images/hero/hero.jpg"
          alt="A TA Homes property at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
        <Container className="relative pb-16 pt-32 text-bone md:pb-24">
          <p className="label-caps text-xs text-bone/70">Abuja, Nigeria</p>
          <h1 className="mt-4 max-w-2xl font-display text-4xl leading-tight md:text-6xl">
            Homes to come home to.
          </h1>
          <p className="mt-4 max-w-md text-bone/80">
            Completed apartments and luxury villas in Abuja, built for families settling down and for Nigerians
            coming home from abroad.
          </p>
          <div className="mt-8">
            <Button href="/properties" variant="clay">
              See current homes →
            </Button>
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container>
          <div className="flex items-end justify-between">
            <h2 className="font-display text-2xl text-ink md:text-3xl">Currently building</h2>
            <Link href="/properties" className="text-sm text-clay hover:underline">
              See all →
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((p) => (
              <PropertyCard key={p.slug} property={p} fxRate={settings.fxRate} />
            ))}
          </div>
        </Container>
      </section>

      <section className="py-16 md:py-20">
        <Container className="max-w-2xl">
          <p className="text-lg leading-relaxed text-ink/80">
            TA Homes designs and builds homes that feel like luxury without pricing like it — for young families
            settling down, and for Nigerians abroad coming home.
          </p>
          <Link href="/about" className="mt-4 inline-block text-sm text-clay hover:underline">
            About TA Homes →
          </Link>
        </Container>
      </section>

      <section className="bg-sand py-16 md:py-20">
        <Container className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl text-ink md:text-3xl">Buying from abroad?</h2>
            <p className="mt-2 text-ink/70">You don&apos;t need to fly in to find your home.</p>
          </div>
          <Button href="/for-diaspora" variant="ink">
            See how it works →
          </Button>
        </Container>
      </section>

      <TestimonialSlot />
      <JournalPreview />

      <section className="py-16 md:py-20">
        <Container>
          <h2 className="font-display text-2xl text-ink md:text-3xl">On Instagram</h2>
          <div className="mt-8 grid grid-cols-3 gap-2 sm:gap-4">
            {settings.featuredInstagramPosts.map((post, i) => (
              <a
                key={i}
                href={post.url}
                target="_blank"
                rel="noopener noreferrer"
                className="relative block aspect-square overflow-hidden rounded-lg bg-sand"
              >
                <SmartImage
                  src={post.image.src}
                  alt={post.image.alt}
                  fill
                  sizes="(min-width: 1200px) 380px, 33vw"
                  className="absolute inset-0 object-cover"
                  placeholderCaption={`Post ${i + 1}`}
                />
              </a>
            ))}
          </div>
        </Container>
      </section>
    </div>
  );
}
