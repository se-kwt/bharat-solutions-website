"use client";

import { useActionState, useEffect, useRef, useState, type FormEvent } from "react";
import { sendContact } from "@/lib/contact-transport";
import { Icon } from "@/components/icons";
import { PREFILL_EVENT } from "@/components/prefill-link";
import { Button } from "@/components/ui/button";
import { contact } from "@/data/site";
import {
  LIMITS,
  readValues,
  validate,
  type ContactErrors,
  type ContactField,
  type ContactState,
  type ContactValues,
} from "@/lib/contact-validation";
import { cn } from "@/lib/cn";

const initial: ContactState = { status: "idle", id: 0 };
const order: ContactField[] = ["name", "email", "subject", "message"];

export function ContactForm() {
  const [state, formAction, pending] = useActionState(sendContact, initial);
  const [clientErrors, setClientErrors] = useState<ContactErrors>({});
  const formRef = useRef<HTMLFormElement>(null);
  const subjectRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLDivElement>(null);
  const f = contact.form;

  const serverErrors = state.status === "invalid" ? state.errors : {};
  const errors: ContactErrors = { ...serverErrors, ...clientErrors };
  const values: Partial<ContactValues> =
    state.status === "invalid" || state.status === "error" ? state.values : {};

  // Pre-fill the subject when a service card's link is used.
  useEffect(() => {
    const onPrefill = (e: Event) => {
      const subject = (e as CustomEvent<string>).detail;
      if (subjectRef.current) subjectRef.current.value = `Enquiry about ${subject}`;
    };
    window.addEventListener(PREFILL_EVENT, onPrefill);
    return () => window.removeEventListener(PREFILL_EVENT, onPrefill);
  }, []);

  // Open the visitor's email app when the server has no email provider configured.
  useEffect(() => {
    if (state.status === "fallback") window.location.href = state.mailto;
    if (state.status !== "idle") statusRef.current?.focus();
  }, [state]);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    const found = validate(readValues(new FormData(e.currentTarget)));
    setClientErrors(found);
    if (Object.keys(found).length > 0) {
      e.preventDefault();
      const first = order.find((k) => found[k]);
      if (first) e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
    }
  };

  const clearError = (field: ContactField) => {
    if (!clientErrors[field]) return;
    setClientErrors((prev) => {
      const next = { ...prev };
      delete next[field];
      return next;
    });
  };

  if (state.status === "success" || state.status === "fallback") {
    const success = state.status === "success";
    return (
      <div
        ref={statusRef}
        tabIndex={-1}
        role="status"
        className="flex min-h-[420px] flex-col items-start justify-center gap-5 rounded-lg border border-border bg-card p-7 shadow-sm outline-none sm:p-10"
      >
        <span className="grid size-12 place-items-center rounded-full bg-accent-strong text-[#0e223e]">
          <Icon name={success ? "check" : "mail"} className="size-6" strokeWidth={2} />
        </span>
        <p className="font-display text-display-3 font-[350]">{success ? f.success : f.fallbackTitle}</p>
        <p className="max-w-md text-muted-foreground">{success ? f.successDetail : f.fallback}</p>
        {!success && (
          <a
            href={state.mailto}
            className="font-medium underline decoration-accent-strong underline-offset-4 hover:opacity-80"
          >
            {f.fallbackReopen}
          </a>
        )}
      </div>
    );
  }

  const fieldIds = (name: ContactField) => ({
    id: `contact-${name}`,
    errorId: `contact-${name}-error`,
  });

  const inputClass = (name: ContactField) =>
    cn(
      "w-full rounded-lg border bg-background px-4 py-3 text-body-m text-foreground transition-[border-color,box-shadow] duration-150 ease-linear",
      "placeholder:text-muted-foreground/80 hover:border-foreground/50",
      "focus-visible:border-foreground focus-visible:outline-none focus-visible:ring-3 focus-visible:ring-ring/30",
      errors[name] ? "border-destructive" : "border-input",
    );

  const renderField = ({ name, as = "input", type = "text", autoComplete, inputRef }: {
    name: ContactField;
    as?: "input" | "textarea";
    type?: string;
    autoComplete?: string;
    inputRef?: React.Ref<HTMLInputElement>;
  }) => {
    const { id, errorId } = fieldIds(name);
    const meta = f.fields[name];
    const common = {
      id,
      name,
      placeholder: meta.placeholder,
      defaultValue: values[name],
      maxLength: LIMITS[name].max,
      "aria-invalid": errors[name] ? true : undefined,
      "aria-describedby": errors[name] ? errorId : undefined,
      "aria-required": true,
      onInput: () => clearError(name),
      className: inputClass(name),
    } as const;
    return (
      <div className={cn("flex flex-col gap-2", (name === "subject" || name === "message") && "sm:col-span-2")}>
        <label htmlFor={id} className="text-body-m font-book">
          {meta.label}
        </label>
        {as === "textarea" ? (
          <textarea {...common} rows={5} className={cn(common.className, "min-h-36 resize-y")} />
        ) : (
          <input {...common} ref={inputRef} type={type} autoComplete={autoComplete} />
        )}
        {errors[name] && (
          <p id={errorId} className="flex items-center gap-1.5 text-sm text-destructive">
            <Icon name="close" className="size-3.5" strokeWidth={2} />
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  const errorCount = Object.keys(errors).length;

  return (
    <form
      key={state.id}
      ref={formRef}
      action={formAction}
      onSubmit={onSubmit}
      noValidate
      aria-describedby="contact-form-status"
      className="rounded-lg border border-border bg-card p-6 shadow-sm sm:p-8"
    >
      <div
        id="contact-form-status"
        ref={statusRef}
        tabIndex={-1}
        aria-live="polite"
        className="outline-none empty:hidden"
      >
        {state.status === "error" && (
          <p role="alert" className="mb-6 rounded-md border border-destructive/40 bg-destructive/5 px-4 py-3 text-body-m text-destructive">
            {f.error}
          </p>
        )}
        {errorCount > 0 && state.status !== "error" && (
          <p className="sr-only">
            {errorCount === 1 ? "1 field needs attention." : `${errorCount} fields need attention.`}
          </p>
        )}
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        {renderField({ name: "name", autoComplete: "name" })}
        {renderField({ name: "email", type: "email", autoComplete: "email" })}
        {renderField({ name: "subject", inputRef: subjectRef })}
        {renderField({ name: "message", as: "textarea" })}
      </div>

      {/* Honeypot — hidden from people and assistive tech */}
      <div aria-hidden="true" className="absolute -left-[9999px] size-px overflow-hidden">
        <label>
          Company website
          <input type="text" name="company_website" tabIndex={-1} autoComplete="off" />
        </label>
      </div>

      <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted-foreground">{f.privacyNote}</p>
        <Button type="submit" disabled={pending} aria-disabled={pending} className="self-start sm:self-auto">
          {pending ? f.submitting : f.submit}
        </Button>
      </div>
    </form>
  );
}
