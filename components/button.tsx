import Link from "next/link";

type Variant = "clay" | "clay-outline" | "ink" | "ink-outline" | "bone-outline" | "whatsapp";

const variantClasses: Record<Variant, string> = {
  clay: "bg-clay text-bone hover:bg-clay/90",
  "clay-outline": "border border-clay text-clay hover:bg-clay/10",
  ink: "bg-ink text-bone hover:bg-ink/90",
  "ink-outline": "border border-ink/25 text-ink hover:bg-ink/5",
  "bone-outline": "border border-bone/30 text-bone hover:bg-bone/10",
  whatsapp: "bg-whatsapp text-white hover:bg-whatsapp/90",
};

export default function Button({
  href,
  variant = "clay",
  className = "",
  children,
  onClick,
  type,
}: {
  href?: string;
  variant?: Variant;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit";
}) {
  const classes = `inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-medium tracking-wide transition-colors ${variantClasses[variant]} ${className}`;

  if (!href) {
    return (
      <button type={type ?? "button"} onClick={onClick} className={classes}>
        {children}
      </button>
    );
  }

  const isExternal = /^(https?:|mailto:|tel:)/.test(href);

  if (isExternal) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith("http") ? "_blank" : undefined}
        rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
      >
        {children}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {children}
    </Link>
  );
}
