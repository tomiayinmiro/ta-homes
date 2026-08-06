import { getTestimonials } from "@/lib/content";
import Container from "@/components/container";

export default function TestimonialSlot() {
  const testimonials = getTestimonials();
  if (testimonials.length === 0) return null;

  const testimonial = testimonials[0];

  return (
    <section className="py-16 md:py-20">
      <Container className="max-w-2xl text-center">
        <p className="font-display text-2xl italic text-ink md:text-3xl">&ldquo;{testimonial.quote}&rdquo;</p>
        <p className="label-caps mt-4 text-xs text-ink/50">
          {testimonial.buyerName} · {testimonial.buyerCity}
        </p>
      </Container>
    </section>
  );
}
