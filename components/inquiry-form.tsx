"use client";

import { useState, type FormEvent } from "react";

const subjects = ["General enquiry", "Property enquiry", "Diaspora buying process", "Other"];

export default function InquiryForm({
  showSubject = false,
  propertyName,
  dark = false,
}: {
  showSubject?: boolean;
  propertyName?: string;
  dark?: boolean;
}) {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("sending");
    const formData = new FormData(e.currentTarget);
    const payload = Object.fromEntries(formData.entries());

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, propertyName }),
      });
      if (!res.ok) throw new Error("Request failed");
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  if (status === "sent") {
    return (
      <p className={dark ? "text-bone" : "text-ink"}>
        Thanks — your message is on its way to Tomi. Expect a reply within a day.
      </p>
    );
  }

  const fieldClasses = dark
    ? "w-full rounded-lg border border-bone/25 bg-transparent px-4 py-3 text-sm text-bone placeholder:text-bone/40 focus:border-brass focus:outline-none"
    : "w-full rounded-lg border border-ink/20 bg-bone px-4 py-3 text-sm text-ink placeholder:text-ink/40 focus:border-clay focus:outline-none";
  const labelClasses = dark ? "text-xs text-bone/60" : "text-xs text-ink/60";

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className={labelClasses} htmlFor="name">Name</label>
        <input id="name" name="name" required className={`${fieldClasses} mt-1`} />
      </div>
      <div>
        <label className={labelClasses} htmlFor="email">Email</label>
        <input id="email" name="email" type="email" required className={`${fieldClasses} mt-1`} />
      </div>
      {showSubject && (
        <div>
          <label className={labelClasses} htmlFor="subject">Subject</label>
          <select id="subject" name="subject" defaultValue={subjects[0]} className={`${fieldClasses} mt-1`}>
            {subjects.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
      )}
      <div>
        <label className={labelClasses} htmlFor="message">Message</label>
        <textarea
          id="message"
          name="message"
          required
          rows={4}
          defaultValue={propertyName ? `Hi Tomi, I'm interested in ${propertyName}.` : undefined}
          className={`${fieldClasses} mt-1`}
        />
      </div>
      <button
        type="submit"
        disabled={status === "sending"}
        className="w-full rounded-full bg-clay px-6 py-3 text-sm font-medium text-bone transition-colors hover:bg-clay/90 disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Send enquiry"}
      </button>
      {status === "error" && (
        <p className="text-sm text-red-600">Something went wrong — please try WhatsApp instead.</p>
      )}
    </form>
  );
}
