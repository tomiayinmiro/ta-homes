"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import Container from "@/components/container";
import Button from "@/components/button";

const MAX_SHIFT = 22;

export default function DiasporaBanner() {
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
      className="relative overflow-hidden py-20 md:py-28"
    >
      <div
        className="absolute inset-0 transition-transform duration-300 ease-out"
        style={{ transform: `scale(1.12) translate(${offset.x}px, ${offset.y}px)` }}
      >
        <Image
          src="/images/diaspora/airplane.jpg"
          alt="View from an airplane window over a city, flying home"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-ink/60" />

      <Container className="relative flex flex-col items-start gap-4 text-bone sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="font-display text-2xl md:text-3xl">Buying from abroad?</h2>
          <p className="mt-2 text-bone/80">You don&apos;t need to fly in to find your home.</p>
        </div>
        <Button href="/for-diaspora" variant="clay">
          See how it works →
        </Button>
      </Container>
    </section>
  );
}
