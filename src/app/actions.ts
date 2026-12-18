"use server";

import { company } from "@/data/site";
import { buildMailto, readValues, validate, type ContactState } from "@/lib/contact-validation";

/**
 * Contact form Server Action.
 *
 * Sends the enquiry through Resend (https://resend.com) when RESEND_API_KEY is set.
 * Without a key it returns a mailto: fallback so no enquiry is silently lost.
 *
 * Env:
 *   RESEND_API_KEY       — required to send from the server
 *   CONTACT_TO_EMAIL     — inbox that receives enquiries (default: contact@bharateksolutions.com)
 *   CONTACT_FROM_EMAIL   — verified sender, e.g. "Bharat Solutions <website@bharateksolutions.com>"
 */
export async function sendContact(prev: ContactState, formData: FormData): Promise<ContactState> {
  const id = prev.id + 1;

  // Honeypot: real visitors never fill this hidden field.
  if (typeof formData.get("company_website") === "string" && formData.get("company_website") !== "") {
    return { status: "success", id };
  }

  const values = readValues(formData);
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", id, errors, values };

  const to = process.env.CONTACT_TO_EMAIL || company.email;
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) {
    return { status: "fallback", id, mailto: buildMailto(to, values) };
  }

  const from = process.env.CONTACT_FROM_EMAIL || "Bharat Solutions Website <onboarding@resend.dev>";
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: values.email,
        subject: `Website enquiry: ${values.subject}`,
        text: [
          `Name: ${values.name}`,
          `Email: ${values.email}`,
          `Subject: ${values.subject}`,
          "",
          values.message,
        ].join("\n"),
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) {
      console.error("Contact form: Resend responded", res.status, await res.text().catch(() => ""));
      return { status: "error", id, values };
    }
    return { status: "success", id };
  } catch (err) {
    console.error("Contact form: send failed", err);
    return { status: "error", id, values };
  }
}
