import type { Property } from "@/lib/content/types";

export default function SpecsStrip({ property }: { property: Property }) {
  const specs = [
    { label: "Bedrooms", value: property.bedrooms },
    { label: "Bathrooms", value: property.bathrooms },
    { label: "Sqm", value: property.size },
    { label: "Type", value: property.type },
  ];

  return (
    <div className="hairline-t hairline-b border-t border-b py-8">
      <div className="grid grid-cols-2 gap-6 sm:grid-cols-4">
        {specs.map((spec) => (
          <div key={spec.label} className="text-center sm:text-left">
            <p className="font-display text-3xl text-ink capitalize">{spec.value}</p>
            <p className="label-caps mt-1 text-[11px] text-ink/50">{spec.label}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
