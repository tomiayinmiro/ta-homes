"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import Container from "@/components/container";
import Button from "@/components/button";

// Scroll-driven "image expansion, text blend" effect: the hero photo scales
// up and the headline block fades/blurs/lifts away as the visitor scrolls
// through roughly the first screen of the page.
export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const imageRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let ticking = false;

    function update() {
      ticking = false;
      const section = sectionRef.current;
      const image = imageRef.current;
      const text = textRef.current;
      if (!section || !image || !text) return;

      const range = Math.max(section.offsetHeight * 0.9, 1);
      const progress = Math.min(Math.max(window.scrollY / range, 0), 1);

      image.style.transform = `scale(${1 + progress * 0.18})`;
      text.style.opacity = `${1 - progress}`;
      text.style.transform = `translateY(${progress * -32}px)`;
      text.style.filter = `blur(${progress * 6}px)`;
      text.style.pointerEvents = progress > 0.85 ? "none" : "auto";
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section ref={sectionRef} className="relative flex min-h-[85vh] items-end overflow-hidden">
      <div ref={imageRef} className="absolute inset-0 will-change-transform">
        <Image
          src="/images/hero/hero.jpg"
          alt="A TA Homes property at dusk"
          fill
          priority
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent" />
      <Container className="relative pb-16 pt-32 text-bone md:pb-24">
        <div ref={textRef} className="will-change-transform">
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
        </div>
      </Container>
    </section>
  );
}
