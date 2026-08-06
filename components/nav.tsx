"use client";

import { useState } from "react";
import Link from "next/link";
import Container from "@/components/container";
import Button from "@/components/button";
import WhatsAppIcon from "@/components/whatsapp-icon";
import { whatsappLink } from "@/lib/whatsapp";

const links = [
  { href: "/properties", label: "Properties" },
  { href: "/for-diaspora", label: "For diaspora" },
  { href: "/about", label: "About" },
  { href: "/journal", label: "Journal" },
  { href: "/contact", label: "Contact" },
];

export default function Nav({
  whatsappNumber,
  message,
}: {
  whatsappNumber: string;
  message: string;
}) {
  const [open, setOpen] = useState(false);
  const waHref = whatsappLink(whatsappNumber, message);

  return (
    <>
      <header className="hairline-b sticky top-0 z-50 border-b bg-bone/95 backdrop-blur">
        <Container className="flex h-16 items-center justify-between md:h-20">
          <Link href="/" className="wordmark font-display text-lg text-ink md:text-xl">
            TA HOMES
          </Link>

          <nav className="hidden items-center gap-8 md:flex">
            {links.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="text-sm text-ink/80 transition-colors hover:text-ink"
              >
                {link.label}
              </Link>
            ))}
          </nav>

          <div className="hidden md:block">
            <Button href={waHref} variant="clay">
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </Button>
          </div>

          <button
            type="button"
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="flex h-10 w-10 items-center justify-center rounded-full text-ink md:hidden"
          >
            {open ? (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M6 6l12 12M18 6L6 18" strokeLinecap="round" />
              </svg>
            ) : (
              <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="1.5">
                <path d="M4 7h16M4 12h16M4 17h16" strokeLinecap="round" />
              </svg>
            )}
          </button>
        </Container>

        {open && (
          <div className="hairline-t border-t bg-bone md:hidden">
            <Container className="flex flex-col gap-1 py-4">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="rounded-lg px-2 py-3 text-base text-ink/85 hover:bg-sand/60"
                >
                  {link.label}
                </Link>
              ))}
              <div className="pt-2">
                <Button href={waHref} variant="clay" className="w-full">
                  <WhatsAppIcon className="h-4 w-4" />
                  Message us on WhatsApp
                </Button>
              </div>
            </Container>
          </div>
        )}
      </header>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        className="fixed inset-x-0 bottom-0 z-40 flex items-center justify-center gap-2 bg-whatsapp px-4 py-3 text-sm font-medium text-white shadow-[0_-2px_8px_rgba(0,0,0,0.08)] md:hidden"
      >
        <WhatsAppIcon className="h-4 w-4" />
        Chat with Tomi on WhatsApp
      </a>
    </>
  );
}
