import type { Neighbourhood } from "../types";

export const neighbourhoods: Neighbourhood[] = [
  {
    name: "Katampe",
    slug: "katampe",
    description: [
      "Elevated terrain, quiet streets, and long views over Abuja. Katampe has become the address young professionals and returning families choose when they want breathing room without leaving the city. A short drive to Maitama and the airport road, but the pace here is unhurried. New builds still have space to spread out.",
    ],
  },
  {
    name: "Jabi",
    slug: "jabi",
    description: [
      "The neighbourhood the city lives in every day. Jabi Lake anchors it — mall, restaurants, and gyms within walking distance, good schools nearby, and enough green to raise a family. Central enough to matter, calm enough to relax into. Well connected to the airport road.",
    ],
  },
  {
    name: "Guzape",
    slug: "guzape",
    description: [
      "Guzape rewards those who like a little distance. A hillside neighbourhood on the edge of Asokoro, it has quietly become one of Abuja's most private luxury enclaves — panoramic views, low traffic, and a growing cluster of smart estates. Close enough to the Central Business District that the drive still feels short.",
    ],
  },
  {
    name: "Maitama",
    slug: "maitama",
    description: [
      "Maitama sets the standard. Abuja's original prestige address, home to embassies, senior officials, and a generation of established families. Wide tree-lined streets, discreet gates, and the certainty that a property here holds its value. If you're buying to hold long-term, Maitama is where a home settles into being an heirloom.",
    ],
  },
  {
    name: "Wuse",
    slug: "wuse",
    description: [
      "Wuse puts you at Abuja's centre — banks, restaurants, and the city's business rhythm within a few blocks. For buyers who prefer being at the heart of things over the quiet of the outskirts, a home here means you're minutes from everywhere. Well located for a fast-moving family.",
    ],
  },
];

export function getNeighbourhoodBySlug(slug: string): Neighbourhood | undefined {
  return neighbourhoods.find((n) => n.slug === slug);
}
