import Link from "next/link";
import Container from "@/components/container";
import AkaraPreferencesLink from "@/components/akara-preferences-link";
import { getSettings } from "@/lib/content";
import { whatsappLink } from "@/lib/whatsapp";

export default function Footer() {
  const settings = getSettings();
  const year = new Date().getFullYear();
  const waHref = whatsappLink(settings.whatsappNumber, settings.defaultWhatsappMessage);

  return (
    <footer className="bg-ink text-bone">
      <Container className="py-16 md:py-20">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-[1.3fr_1fr_1fr_1fr]">
          <div>
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-brass font-display text-sm text-bone">
                TA
              </span>
              <span className="wordmark font-display text-lg text-bone">TA HOMES</span>
            </div>
            <div className="mt-4 flex items-center gap-3">
              <span className="h-px w-10 bg-clay" aria-hidden="true" />
              <span className="font-display text-sm italic text-bone/70">Homes to come home to.</span>
            </div>
          </div>

          <div>
            <p className="label-caps text-xs text-bone/50">Explore</p>
            <ul className="mt-4 space-y-3 text-sm text-bone/80">
              <li><Link href="/properties" className="hover:text-bone">Properties</Link></li>
              <li><Link href="/for-diaspora" className="hover:text-bone">For diaspora</Link></li>
              <li><Link href="/about" className="hover:text-bone">About</Link></li>
              <li><Link href="/journal" className="hover:text-bone">Journal</Link></li>
              <li><Link href="/contact" className="hover:text-bone">Contact</Link></li>
            </ul>
          </div>

          <div>
            <p className="label-caps text-xs text-bone/50">Contact</p>
            <ul className="mt-4 space-y-3 text-sm text-bone/80">
              <li>{settings.officeAddress}</li>
              {settings.phones.map((phone) => (
                <li key={phone}>
                  <a href={`tel:${phone}`} className="hover:text-bone">{phone}</a>
                </li>
              ))}
              <li>
                <a href={`mailto:${settings.contactEmail}`} className="hover:text-bone">{settings.contactEmail}</a>
              </li>
              <li>
                <a href={waHref} target="_blank" rel="noopener noreferrer" className="hover:text-bone">
                  WhatsApp Tomi
                </a>
              </li>
            </ul>
          </div>

          <div>
            <p className="label-caps text-xs text-bone/50">Follow</p>
            <ul className="mt-4 space-y-3 text-sm text-bone/80">
              <li>
                <a
                  href={`https://instagram.com/${settings.instagramHandle}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-bone"
                >
                  @{settings.instagramHandle}
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col gap-2 border-t border-bone/15 pt-6 text-xs text-bone/50 sm:flex-row sm:items-center sm:justify-between">
          <p>RC {settings.rcNumber} · © TA Homes {year}</p>
          <div className="flex gap-4">
            <Link href="/legal/privacy" className="hover:text-bone/80">Privacy</Link>
            <Link href="/legal/terms" className="hover:text-bone/80">Terms</Link>
            <AkaraPreferencesLink />
          </div>
        </div>
      </Container>
    </footer>
  );
}
