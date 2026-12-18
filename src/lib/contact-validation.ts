/** Shared contact-form validation (runs in the browser and again on the server). */

export type ContactField = "name" | "email" | "subject" | "message";
export type ContactValues = Record<ContactField, string>;
export type ContactErrors = Partial<Record<ContactField, string>>;

export const LIMITS: Record<ContactField, { min: number; max: number }> = {
  name: { min: 2, max: 100 },
  email: { min: 5, max: 254 },
  subject: { min: 3, max: 150 },
  message: { min: 10, max: 5000 },
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function readValues(fd: FormData): ContactValues {
  const get = (k: string) => {
    const v = fd.get(k);
    return typeof v === "string" ? v.trim() : "";
  };
  return { name: get("name"), email: get("email"), subject: get("subject"), message: get("message") };
}

export function validate(v: ContactValues): ContactErrors {
  const e: ContactErrors = {};
  if (!v.name) e.name = "Please enter your name.";
  else if (v.name.length < LIMITS.name.min) e.name = "Your name looks too short.";
  else if (v.name.length > LIMITS.name.max) e.name = `Please keep your name under ${LIMITS.name.max} characters.`;

  if (!v.email) e.email = "Please enter your email address.";
  else if (!EMAIL_RE.test(v.email) || v.email.length > LIMITS.email.max)
    e.email = "Please enter a valid email address, like name@company.com.";

  if (!v.subject) e.subject = "Please add a subject.";
  else if (v.subject.length < LIMITS.subject.min) e.subject = "Please add a little more detail to the subject.";
  else if (v.subject.length > LIMITS.subject.max) e.subject = `Please keep the subject under ${LIMITS.subject.max} characters.`;

  if (!v.message) e.message = "Please tell us a little about your project.";
  else if (v.message.length < LIMITS.message.min)
    e.message = `Please write at least ${LIMITS.message.min} characters so we can help.`;
  else if (v.message.length > LIMITS.message.max)
    e.message = `Please keep your message under ${LIMITS.message.max} characters.`;

  return e;
}

export type ContactState =
  | { status: "idle"; id: number }
  | { status: "success"; id: number }
  | { status: "invalid"; id: number; errors: ContactErrors; values: ContactValues }
  | { status: "error"; id: number; values: ContactValues }
  | { status: "fallback"; id: number; mailto: string };

export function buildMailto(to: string, v: ContactValues) {
  const body = `${v.message}\n\n— ${v.name} (${v.email})`;
  return `mailto:${to}?subject=${encodeURIComponent(v.subject)}&body=${encodeURIComponent(body)}`;
}
