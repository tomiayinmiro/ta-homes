import type { Metadata } from "next";
import Container from "@/components/container";
import { getSettings } from "@/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "TA Homes is a Nigerian real estate company based in Abuja — quieter luxury, real comfort.",
};

const values = [
  {
    title: "Resilience",
    body: "Built to last — structurally and financially. A TA Homes property is built with materials and workmanship that hold up long after the paint dries, in a neighbourhood that holds its value.",
  },
  {
    title: "Comfort",
    body: "Homes that feel good to come back to. Not showrooms — places where the light falls right in the evening and the kitchen actually gets used.",
  },
  {
    title: "Endurance",
    body: "Built to still make sense in twenty years. For the family living in it, and for the one that inherits it after.",
  },
];

export default function AboutPage() {
  const settings = getSettings();

  return (
    <div>
      <section className="py-20 md:py-28">
        <Container className="max-w-2xl">
          <h1 className="font-display text-3xl text-ink md:text-5xl">About TA Homes</h1>
          <p className="mt-4 text-lg text-ink/75">
            A quieter kind of luxury — homes to come home to.
          </p>
        </Container>
      </section>

      <section className="pb-16 md:pb-20">
        <Container className="max-w-2xl space-y-6 text-[17px] leading-relaxed text-ink/80">
          <p>
            TA Homes is a Nigerian real estate company based in Abuja. We design and build homes that feel like
            luxury without pricing like it — for young families settling down, and for Nigerians abroad coming
            home.
          </p>
          <p>
            The work is guided by three ideas: resilience, comfort, and endurance. We build houses that last, feel
            good to come back to, and still make sense to the family living in them in twenty years.
          </p>
          <p className="font-display text-xl italic text-ink">
            Quieter luxury. Real comfort. Homes to come home to.
          </p>
        </Container>
      </section>

      <section className="hairline-t border-t py-16 md:py-20">
        <Container className="max-w-2xl">
          <div className="flex items-center gap-4">
            <span className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full border border-brass bg-ink font-display text-lg text-bone">
              TA
            </span>
            <div>
              <h2 className="font-display text-xl text-ink">Tomi Ayinmiro</h2>
              <p className="text-sm text-ink/50">Founder, TA Homes</p>
            </div>
          </div>
          <p className="mt-6 text-[15px] leading-relaxed text-ink/75">
            Tomi founded TA Homes to build the kind of homes he&apos;d want his own family to live in — well-built,
            quietly finished, and priced without ceremony. He handles every buyer relationship personally, from the
            first WhatsApp message to the day the keys change hands.
          </p>
        </Container>
      </section>

      <section className="hairline-t border-t py-16 md:py-20">
        <Container>
          <h2 className="font-display text-2xl text-ink md:text-3xl">What we build for</h2>
          <div className="mt-8 grid grid-cols-1 gap-10 sm:grid-cols-3">
            {values.map((value) => (
              <div key={value.title}>
                <h3 className="font-display text-lg text-clay">{value.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink/70">{value.body}</p>
              </div>
            ))}
          </div>
        </Container>
      </section>

      <section className="hairline-t border-t py-16 md:py-20">
        <Container className="max-w-2xl">
          <h2 className="font-display text-xl text-ink">Company details</h2>
          <dl className="mt-4 space-y-2 text-sm text-ink/70">
            <div><dt className="inline text-ink/45">RC number </dt><dd className="inline">{settings.rcNumber}</dd></div>
            <div><dt className="inline text-ink/45">Office </dt><dd className="inline">{settings.officeAddress}</dd></div>
            <div><dt className="inline text-ink/45">Email </dt><dd className="inline">{settings.contactEmail}</dd></div>
            <div><dt className="inline text-ink/45">Phone </dt><dd className="inline">{settings.phones.join(" · ")}</dd></div>
          </dl>
        </Container>
      </section>
    </div>
  );
}
