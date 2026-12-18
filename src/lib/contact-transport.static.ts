import { company } from "@/data/site";
import { buildMailto, readValues, validate, type ContactState } from "@/lib/contact-validation";

/**
 * Browser-only contact transport for static hosting (GitHub Pages).
 *
 * If NEXT_PUBLIC_FORM_ENDPOINT is set at build time (e.g. a Formspree, Getform or
 * Basin form URL), the enquiry is POSTed there. Otherwise the visitor's email app
 * opens with the message pre-filled, addressed to the company inbox.
 */
export async function sendContact(prev: ContactState, formData: FormData): Promise<ContactState> {
  const id = prev.id + 1;
  if (formData.get("company_website")) return { status: "success", id };

  const values = readValues(formData);
  const errors = validate(values);
  if (Object.keys(errors).length > 0) return { status: "invalid", id, errors, values };

  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (!endpoint) return { status: "fallback", id, mailto: buildMailto(company.email, values) };

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ ...values, _subject: `Website enquiry: ${values.subject}`, _replyto: values.email }),
    });
    return res.ok ? { status: "success", id } : { status: "error", id, values };
  } catch {
    return { status: "error", id, values };
  }
}
