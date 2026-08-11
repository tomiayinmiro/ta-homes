import type { Metadata } from "next";
import Link from "next/link";
import Container from "@/components/container";
import SmartImage from "@/components/smart-image";
import { getJournalPosts } from "@/lib/content";

export const metadata: Metadata = {
  title: "Journal",
  description: "Notes on buying, building, and living in Abuja.",
};

export default function JournalIndexPage() {
  const posts = getJournalPosts();

  return (
    <Container className="py-12 md:py-16">
      <h1 className="font-display text-3xl text-ink md:text-4xl">Journal</h1>

      <div className="mt-10 divide-y divide-ink/10">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/journal/${post.slug}`}
            className="flex flex-col gap-4 py-8 sm:flex-row sm:items-center sm:gap-8"
          >
            <div className="relative aspect-[4/3] w-full shrink-0 overflow-hidden rounded-xl bg-sand sm:w-56">
              <SmartImage
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                fill
                sizes="(min-width: 640px) 224px, 100vw"
                className="absolute inset-0 object-cover"
                placeholderLabel={post.title}
              />
            </div>
            <div>
              <p className="label-caps text-xs text-ink/45">
                {new Date(post.publishDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
              <h2 className="mt-2 font-display text-2xl text-ink">{post.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-ink/65">{post.excerpt}</p>
            </div>
          </Link>
        ))}
      </div>
    </Container>
  );
}
