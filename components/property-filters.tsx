"use client";

import { useMemo, useState } from "react";
import type { Property, Neighbourhood } from "@/lib/content/types";
import PropertyCard from "@/components/property-card";
import EmptyState from "@/components/empty-state";

const priceBands = [
  { label: "Any price", min: 0, max: Infinity },
  { label: "₦50M – ₦70M", min: 50_000_000, max: 70_000_000 },
  { label: "₦70M – ₦90M", min: 70_000_000, max: 90_000_000 },
  { label: "₦90M – ₦100M", min: 90_000_000, max: 100_000_000 },
];

const selectClasses =
  "rounded-full border border-ink/15 bg-bone px-4 py-2 text-sm text-ink/80 focus:border-clay focus:outline-none";

export default function PropertyFilters({
  properties,
  neighbourhoods,
  fxRate,
}: {
  properties: Property[];
  neighbourhoods: Neighbourhood[];
  fxRate: number;
}) {
  const [type, setType] = useState("all");
  const [bedrooms, setBedrooms] = useState("all");
  const [priceBand, setPriceBand] = useState(0);
  const [area, setArea] = useState("all");

  const filtered = useMemo(() => {
    const band = priceBands[priceBand];
    return properties.filter((p) => {
      if (type !== "all" && p.type !== type) return false;
      if (area !== "all" && p.neighbourhood !== area) return false;
      if (bedrooms !== "all") {
        const min = Number(bedrooms);
        if (bedrooms === "5") {
          if (p.bedrooms < 5) return false;
        } else if (p.bedrooms !== min) {
          return false;
        }
      }
      if (p.priceNaira < band.min || p.priceNaira > band.max) return false;
      return true;
    });
  }, [properties, type, bedrooms, priceBand, area]);

  function resetFilters() {
    setType("all");
    setBedrooms("all");
    setPriceBand(0);
    setArea("all");
  }

  return (
    <div>
      <div className="flex flex-wrap gap-3">
        <select value={type} onChange={(e) => setType(e.target.value)} className={selectClasses} aria-label="Filter by type">
          <option value="all">All types</option>
          <option value="villa">Villa</option>
          <option value="apartment">Apartment</option>
        </select>

        <select value={bedrooms} onChange={(e) => setBedrooms(e.target.value)} className={selectClasses} aria-label="Filter by bedrooms">
          <option value="all">Any bedrooms</option>
          <option value="2">2 bedrooms</option>
          <option value="3">3 bedrooms</option>
          <option value="4">4 bedrooms</option>
          <option value="5">5+ bedrooms</option>
        </select>

        <select
          value={priceBand}
          onChange={(e) => setPriceBand(Number(e.target.value))}
          className={selectClasses}
          aria-label="Filter by price"
        >
          {priceBands.map((band, i) => (
            <option key={band.label} value={i}>{band.label}</option>
          ))}
        </select>

        <select value={area} onChange={(e) => setArea(e.target.value)} className={selectClasses} aria-label="Filter by area">
          <option value="all">All areas</option>
          {neighbourhoods.map((n) => (
            <option key={n.slug} value={n.slug}>{n.name}</option>
          ))}
        </select>
      </div>

      {filtered.length === 0 ? (
        <EmptyState message="No homes match those filters." actionLabel="See all →" onAction={resetFilters} />
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((p) => (
            <PropertyCard key={p.slug} property={p} fxRate={fxRate} />
          ))}
        </div>
      )}
    </div>
  );
}
