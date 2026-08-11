import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Container from "@/components/container";
import SmartImage from "@/components/smart-image";
import { getJournalPosts, getJournalPostBySlug } from "@/lib/content";

type Params = { slug: string };

export function generateStaticParams() {
  return getJournalPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.excerpt,
  };
}

export default async function JournalPostPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const post = getJournalPostBySlug(slug);
  if (!post) notFound();

  return (
    <article className="py-12 md:py-16">
      <Container className="max-w-[640px]">
        <p className="label-caps text-xs text-ink/45">
          {new Date(post.publishDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
        </p>
        <h1 className="mt-3 font-display text-3xl leading-tight text-ink md:text-4xl">{post.title}</h1>

        <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-xl bg-sand">
          <SmartImage
            src={post.coverImage.src}
            alt={post.coverImage.alt}
            fill
            priority
            sizes="(min-width: 640px) 640px, 100vw"
            className="absolute inset-0 object-cover"
            placeholderLabel={post.title}
          />
        </div>

        <div className="mt-10 space-y-6 text-[18px] leading-[1.7] text-ink/80">
          {post.body.map((paragraph, i) => (
            <p key={i}>{paragraph}</p>
          ))}
        </div>
      </Container>
    </article>
  );
}
