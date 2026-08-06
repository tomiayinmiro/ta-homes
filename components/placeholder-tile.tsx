// Styled stand-in for real photography (§4.4's "sand — image placeholders" use).
// No property photos, floor plans, or journal covers exist yet — swap each
// usage for a real `<Image src={image.src} alt={image.alt} fill />` once
// Tomi's photos are uploaded to Sanity. `image.src` is kept in the content
// layer as the reserved path for that swap.
export default function PlaceholderTile({
  label,
  caption,
  className = "",
}: {
  label?: string;
  caption?: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={[label, caption].filter(Boolean).join(" — ") || "Placeholder photo"}
      className={`flex flex-col items-center justify-center gap-2 px-3 text-center ${className}`}
    >
      <svg viewBox="0 0 48 48" className="h-7 w-7 text-ink/25" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
        <path d="M8 22 24 9l16 13" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M12 20v17h24V20" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
      {label && <span className="label-caps text-[10px] text-ink/45">{label}</span>}
      {caption && <span className="text-[11px] text-ink/35">{caption}</span>}
    </div>
  );
}
