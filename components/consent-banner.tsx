"use client";

import { useEffect, useState } from "react";
import Button from "@/components/button";

const STORAGE_KEY = "ta-homes-akara-consent";
const REOPEN_EVENT = "open-akara-preferences";

type StoredConsent = { consent: "accepted" | "rejected" | "custom"; analytics: boolean };

function readStoredConsent(): StoredConsent | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? (JSON.parse(raw) as StoredConsent) : null;
  } catch {
    return null;
  }
}

export default function ConsentBanner() {
  const [open, setOpen] = useState(false);
  const [view, setView] = useState<"banner" | "settings">("banner");
  const [analyticsEnabled, setAnalyticsEnabled] = useState(true);

  useEffect(() => {
    // Reads localStorage after mount so server and first-paint client HTML
    // match (no consent info exists during SSR); the gate then opens itself
    // if no decision has been stored yet. Standard hydration-safe pattern.
    const stored = readStoredConsent();
    if (!stored) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setOpen(true);
    } else {
      setAnalyticsEnabled(stored.analytics);
    }
  }, []);

  useEffect(() => {
    function handleReopen() {
      const stored = readStoredConsent();
      if (stored) setAnalyticsEnabled(stored.analytics);
      setView("settings");
      setOpen(true);
    }
    window.addEventListener(REOPEN_EVENT, handleReopen);
    return () => window.removeEventListener(REOPEN_EVENT, handleReopen);
  }, []);

  useEffect(() => {
    if (!open) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  function saveConsent(consent: StoredConsent["consent"], analytics: boolean) {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ consent, analytics }));
    } catch {
      // localStorage unavailable — still let the visitor through this session.
    }
    setOpen(false);
    setView("banner");
  }

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Akara preferences"
      className="fixed inset-0 z-[200] flex items-end justify-center bg-ink/70 p-4 backdrop-blur-sm sm:items-center"
    >
      <div className="w-full max-w-md rounded-2xl border border-bone/10 bg-ink p-6 text-bone shadow-2xl sm:p-8">
        {view === "banner" ? (
          <>
            <h2 className="font-display text-xl">A note about this site</h2>
            <p className="mt-3 text-sm leading-relaxed text-bone/75">
              This site uses akara to keep things running smoothly and to understand how it&apos;s used. Accept
              all, reject all, or choose what you&apos;re comfortable with.
            </p>
            <div className="mt-6 flex flex-col gap-3">
              <Button onClick={() => saveConsent("accepted", true)} variant="clay">
                Accept all akara
              </Button>
              <Button onClick={() => saveConsent("rejected", false)} variant="bone-outline">
                Reject all
              </Button>
              <button
                type="button"
                onClick={() => setView("settings")}
                className="self-center text-xs text-bone/60 underline hover:text-bone"
              >
                Akara settings
              </button>
            </div>
          </>
        ) : (
          <>
            <h2 className="font-display text-xl">Akara settings</h2>
            <p className="mt-2 text-sm text-bone/70">
              Choose what you&apos;re comfortable with. You can change this later from the footer.
            </p>
            <div className="mt-6 space-y-4">
              <div className="flex items-center justify-between border-b border-bone/10 pb-4">
                <div>
                  <p className="text-sm font-medium">Essential</p>
                  <p className="text-xs text-bone/50">Required for the site to work. Always on.</p>
                </div>
                <span className="label-caps text-[10px] text-bone/40">Always on</span>
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Analytics</p>
                  <p className="text-xs text-bone/50">Helps us understand how the site is used.</p>
                </div>
                <ToggleSwitch checked={analyticsEnabled} onChange={setAnalyticsEnabled} />
              </div>
            </div>
            <div className="mt-6 flex flex-col gap-3">
              <Button onClick={() => saveConsent("custom", analyticsEnabled)} variant="clay">
                Save preferences
              </Button>
              <button
                type="button"
                onClick={() => setView("banner")}
                className="self-center text-xs text-bone/60 underline hover:text-bone"
              >
                Back
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

function ToggleSwitch({ checked, onChange }: { checked: boolean; onChange: (value: boolean) => void }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label="Analytics akara"
      onClick={() => onChange(!checked)}
      className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${checked ? "bg-clay" : "bg-bone/20"}`}
    >
      <span
        className={`absolute top-0.5 h-5 w-5 rounded-full bg-bone transition-transform ${
          checked ? "translate-x-5" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}
