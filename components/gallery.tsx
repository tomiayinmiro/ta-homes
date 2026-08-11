"use client";

import { useState } from "react";
import type { ImageAsset } from "@/lib/content/types";
import SmartImage from "@/components/smart-image";

export default function Gallery({ images }: { images: ImageAsset[] }) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const thumbnails = images.slice(1, 6);
  const extraCount = images.length - 6;

  return (
    <>
      <div>
        <button
          type="button"
          onClick={() => setLightboxIndex(0)}
          className="relative block aspect-video w-full overflow-hidden rounded-xl bg-sand"
        >
          <SmartImage
            src={images[0]?.src ?? ""}
            alt={images[0]?.alt ?? ""}
            fill
            priority
            sizes="(min-width: 1024px) 1140px, 100vw"
            className="absolute inset-0 object-cover"
            placeholderLabel="Main photo"
            placeholderCaption={images[0]?.alt}
          />
        </button>

        {thumbnails.length > 0 && (
          <div className="mt-3 grid grid-cols-5 gap-3">
            {thumbnails.map((img, i) => {
              const isLast = i === thumbnails.length - 1 && extraCount > 0;
              return (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxIndex(i + 1)}
                  className="relative aspect-square overflow-hidden rounded-lg bg-sand"
                >
                  <SmartImage
                    src={img.src}
                    alt={img.alt}
                    fill
                    sizes="(min-width: 1024px) 220px, 20vw"
                    className="absolute inset-0 object-cover"
                    placeholderCaption={`Photo ${i + 2}`}
                  />
                  {isLast && (
                    <span className="absolute inset-0 flex items-center justify-center bg-ink/60 text-sm font-medium text-bone">
                      +{extraCount} more
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {lightboxIndex !== null && (
        <Lightbox images={images} index={lightboxIndex} onClose={() => setLightboxIndex(null)} onIndexChange={setLightboxIndex} />
      )}
    </>
  );
}

function Lightbox({
  images,
  index,
  onClose,
  onIndexChange,
}: {
  images: ImageAsset[];
  index: number;
  onClose: () => void;
  onIndexChange: (i: number) => void;
}) {
  const image = images[index];

  return (
    <div
      className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-ink/95 p-4"
      role="dialog"
      aria-modal="true"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close gallery"
        className="absolute right-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-bone/10 text-bone hover:bg-bone/20"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.5">
          <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
        </svg>
      </button>

      <div className="relative aspect-video w-full max-w-4xl overflow-hidden rounded-xl bg-ink/40">
        <SmartImage
          src={image.src}
          alt={image.alt}
          fill
          sizes="100vw"
          className="absolute inset-0 object-contain"
          placeholderCaption={image.alt}
        />
      </div>

      <div className="mt-4 flex items-center gap-6 text-bone">
        <button
          type="button"
          onClick={() => onIndexChange((index - 1 + images.length) % images.length)}
          aria-label="Previous photo"
          className="text-2xl"
        >
          ‹
        </button>
        <span className="text-sm text-bone/70">
          {index + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={() => onIndexChange((index + 1) % images.length)}
          aria-label="Next photo"
          className="text-2xl"
        >
          ›
        </button>
      </div>
    </div>
  );
}
