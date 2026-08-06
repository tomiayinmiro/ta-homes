import type { Metadata } from "next";
import Container from "@/components/container";
import { getLegalPageBySlug } from "@/lib/content";

export const metadata: Metadata = { title: "Privacy policy" };

export default function PrivacyPage() {
  const page = getLegalPageBySlug("privacy")!;

  return (
    <Container className="max-w-[640px] py-12 md:py-16">
      <h1 className="font-display text-3xl text-ink md:text-4xl">{page.title}</h1>
      <div className="mt-8 space-y-5 text-[16px] leading-relaxed text-ink/75">
        {page.body.map((paragraph, i) => (
          <p key={i}>{paragraph}</p>
        ))}
      </div>
    </Container>
  );
}
