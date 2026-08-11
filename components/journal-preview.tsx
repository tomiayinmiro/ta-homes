import Link from "next/link";
import { getJournalPosts } from "@/lib/content";
import Container from "@/components/container";
import SmartImage from "@/components/smart-image";

export default function JournalPreview() {
  const posts = getJournalPosts().slice(0, 3);
  if (posts.length === 0) return null;

  return (
    <section className="py-16 md:py-20">
      <Container>
        <div className="flex items-end justify-between">
          <h2 className="font-display text-2xl text-ink md:text-3xl">From the journal</h2>
          <Link href="/journal" className="text-sm text-clay hover:underline">
            See all →
          </Link>
        </div>
        <div className="mt-8 grid grid-cols-1 gap-8 sm:grid-cols-3">
          {posts.map((post) => (
            <Link key={post.slug} href={`/journal/${post.slug}`} className="group block">
              <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand transition-transform duration-300 group-hover:scale-[1.02]">
                <SmartImage
                  src={post.coverImage.src}
                  alt={post.coverImage.alt}
                  fill
                  sizes="(min-width: 1024px) 357px, (min-width: 640px) 33vw, 100vw"
                  className="absolute inset-0 object-cover"
                  placeholderLabel={post.title}
                />
              </div>
              <p className="label-caps mt-3 text-[11px] text-ink/50">
                {new Date(post.publishDate).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" })}
              </p>
              <h3 className="mt-1 font-display text-lg text-ink">{post.title}</h3>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
