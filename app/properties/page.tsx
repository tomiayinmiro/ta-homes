import type { Metadata } from "next";
import Container from "@/components/container";
import PropertyFilters from "@/components/property-filters";
import { getProperties, getNeighbourhoods, getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "Current homes",
  description: "Completed apartments and villas available now in Abuja.",
};

export default function PropertiesPage() {
  const properties = getProperties();
  const neighbourhoods = getNeighbourhoods();
  const settings = getSettings();

  return (
    <Container className="py-12 md:py-16">
      <h1 className="font-display text-3xl text-ink md:text-4xl">Current homes</h1>
      <p className="mt-2 text-ink/60">{properties.length} properties available in Abuja</p>

      <div className="mt-8">
        <PropertyFilters properties={properties} neighbourhoods={neighbourhoods} fxRate={settings.fxRate} />
      </div>
    </Container>
  );
}
