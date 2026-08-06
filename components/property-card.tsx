import Link from "next/link";
import type { Property } from "@/lib/content/types";
import { formatNaira, formatUsd, nairaToUsd } from "@/lib/currency";
import { getNeighbourhoodBySlug } from "@/lib/content";
import PlaceholderTile from "@/components/placeholder-tile";

export default function PropertyCard({ property, fxRate }: { property: Property; fxRate: number }) {
  const neighbourhood = getNeighbourhoodBySlug(property.neighbourhood);
  const usd = nairaToUsd(property.priceNaira, fxRate);

  return (
    <Link href={`/properties/${property.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-sand transition-transform duration-300 group-hover:scale-[1.02]">
        <PlaceholderTile label={property.name} caption={neighbourhood?.name} className="absolute inset-0" />
        {property.status !== "available" && (
          <span className="label-caps absolute left-3 top-3 rounded-full bg-ink/85 px-3 py-1 text-[10px] text-bone">
            {property.status}
          </span>
        )}
      </div>
      <div className="mt-3">
        <h3 className="font-display text-[15px] text-ink">{property.name}</h3>
        <p className="label-caps mt-1 text-[11px] text-ink/50">
          {neighbourhood?.name} · {property.bedrooms} bed
        </p>
        <p className="mt-1 text-xs text-ink/70">
          {formatNaira(property.priceNaira)} · ≈ {formatUsd(usd)}
        </p>
      </div>
    </Link>
  );
}
