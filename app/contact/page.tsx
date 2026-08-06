import type { Metadata } from "next";
import Container from "@/components/container";
import Button from "@/components/button";
import InquiryForm from "@/components/inquiry-form";
import WhatsAppIcon from "@/components/whatsapp-icon";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";

export const metadata: Metadata = {
  title: "Contact",
  description: "Get in touch with TA Homes in Kubwa, Abuja.",
};

const OFFICE_COORDS = { lat: 9.1536, lng: 7.3167 };

export default function ContactPage() {
  const settings = getSettings();
  const waHref = whatsappLink(settings.whatsappNumber, settings.defaultWhatsappMessage);
  const mapSrc = `https://www.google.com/maps?q=${OFFICE_COORDS.lat},${OFFICE_COORDS.lng}&z=14&output=embed`;

  return (
    <Container className="py-12 md:py-16">
      <h1 className="font-display text-3xl text-ink md:text-4xl">Come and see.</h1>

      <div className="mt-10 grid grid-cols-1 gap-12 md:grid-cols-2">
        <div>
          <InquiryForm showSubject />
        </div>

        <div>
          <dl className="space-y-4 text-sm text-ink/75">
            <div>
              <dt className="label-caps text-xs text-ink/45">Office</dt>
              <dd className="mt-1">{settings.officeAddress}</dd>
            </div>
            <div>
              <dt className="label-caps text-xs text-ink/45">Phone</dt>
              <dd className="mt-1 space-y-1">
                {settings.phones.map((phone) => (
                  <p key={phone}><a href={`tel:${phone}`} className="hover:text-clay">{phone}</a></p>
                ))}
              </dd>
            </div>
            <div>
              <dt className="label-caps text-xs text-ink/45">Email</dt>
              <dd className="mt-1"><a href={`mailto:${settings.contactEmail}`} className="hover:text-clay">{settings.contactEmail}</a></dd>
            </div>
            <div>
              <dt className="label-caps text-xs text-ink/45">Hours</dt>
              <dd className="mt-1">Monday – Saturday, 9am – 6pm WAT</dd>
            </div>
          </dl>

          <div className="mt-6">
            <Button href={waHref} variant="whatsapp">
              <WhatsAppIcon className="h-4 w-4" />
              Message us on WhatsApp
            </Button>
          </div>

          <div className="mt-8 aspect-[3/2] overflow-hidden rounded-xl">
            <iframe src={mapSrc} title="Map of TA Homes office" className="h-full w-full border-0" loading="lazy" />
          </div>
        </div>
      </div>
    </Container>
  );
}
