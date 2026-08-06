import { NextResponse } from "next/server";

// Local stub: validates the enquiry and logs it server-side.
// TO GO LIVE: forward `payload` to Formspree (POST to
// https://formspree.io/f/{FORM_ID} with an env var for the ID) or write it
// as a Sanity document once the CMS is connected — low volume, WhatsApp is
// the primary channel per the build spec.
export async function POST(request: Request) {
  const payload = await request.json().catch(() => null);

  if (!payload || typeof payload.name !== "string" || typeof payload.email !== "string" || typeof payload.message !== "string") {
    return NextResponse.json({ error: "Missing required fields" }, { status: 400 });
  }

  console.log("[contact enquiry]", {
    name: payload.name,
    email: payload.email,
    subject: payload.subject,
    propertyName: payload.propertyName,
    message: payload.message,
  });

  return NextResponse.json({ ok: true });
}
