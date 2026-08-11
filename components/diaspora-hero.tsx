"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Container from "@/components/container";

const MAX_SHIFT = 18;

// Right-hand layer fades in from transparent starting at 30% width to fully
// opaque by 65%, so it blends into the left-hand layer beneath rather than
// meeting it at a hard seam.
const BLEND_MASK = "linear-gradient(to right, transparent 0%, transparent 30%, black 65%, black 100%)";

export default function DiasporaHero() {
  const sectionRef = useRef<HTMLElement>(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });

  function handleMouseMove(e: React.MouseEvent<HTMLElement>) {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    const relX = (e.clientX - rect.left) / rect.width - 0.5;
    const relY = (e.clientY - rect.top) / rect.height - 0.5;
    setOffset({ x: relX * MAX_SHIFT, y: relY * MAX_SHIFT });
  }

  function handleMouseLeave() {
    setOffset({ x: 0, y: 0 });
  }

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden py-20 text-bone md:py-28"
    >
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.12) translate(${offset.x}px, ${offset.y}px)` }}
      >
        <Image
          src="/images/for-diaspora/london.avif"
          alt="Tower Bridge, London, at night"
          fill
          sizes="100vw"
          className="object-cover"
          style={{ objectPosition: "left center" }}
        />
        <Image
          src="/images/for-diaspora/texas.webp"
          alt="Aerial view of downtown Houston, Texas"
          fill
          sizes="100vw"
          className="object-cover"
          style={{
            objectPosition: "right center",
            maskImage: BLEND_MASK,
            WebkitMaskImage: BLEND_MASK,
          }}
        />
      </div>
      <div className="absolute inset-0 bg-ink/65" />

      <Container className="relative max-w-2xl">
        <p className="label-caps text-xs text-brass">For diaspora buyers</p>
        <h1 className="mt-4 font-display text-3xl leading-tight md:text-5xl">
          Buying a home in Abuja from London, Houston, or anywhere.
        </h1>
        <p className="mt-4 text-bone/75">
          You don&apos;t need to fly in to find your home. We handle every step — Tomi personally walks you
          through, from first video call to keys in hand.
        </p>
      </Container>
    </section>
  );
}
