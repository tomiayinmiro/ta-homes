"use client";

export default function AkaraPreferencesLink() {
  return (
    <button
      type="button"
      onClick={() => window.dispatchEvent(new Event("open-akara-preferences"))}
      className="hover:text-bone/80"
    >
      Akara preferences
    </button>
  );
}
