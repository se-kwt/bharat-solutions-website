import { LineReveal } from "@/components/ui/line-reveal";
import { ContactForm } from "@/components/contact-form";
import { Icon } from "@/components/icons";
import { Photo } from "@/components/ui/photo";
import type { Photo as PhotoData } from "@/data/images";
import { company, contact } from "@/data/site";

/** Contact details + form. `compact` drops the section heading for the Contact page, whose hero already has one. */
export function Contact({ photo, compact = false }: { photo?: PhotoData; compact?: boolean } = {}) {
  const whatsapp = company.whatsappEnabled ? `https://wa.me/${company.phoneHref.replace(/\D/g, "")}` : null;
  return (
    <section
      id="contact"
      aria-labelledby={compact ? undefined : "contact-title"}
      aria-label={compact ? "Contact details and enquiry form" : undefined}
      className="section-y"
    >
      <div className="container-site grid gap-12 lg:grid-cols-12 lg:gap-5">
        <div className="flex flex-col gap-6 lg:col-span-5" data-reveal-group>
          {!compact && (
            <>
              <p data-reveal className="eyebrow">
                {contact.eyebrow}
              </p>
              <h2 id="contact-title" data-lines className="font-display text-display-2 font-[350]">
                <LineReveal segments={[{ text: contact.title }]} />
              </h2>
              <p data-reveal className="text-muted-foreground">
                {contact.description}
              </p>
            </>
          )}
          <ul data-reveal className={compact ? "divide-y divide-hairline border-y border-hairline" : "mt-2 divide-y divide-hairline border-y border-hairline"}>
            {contact.details.map((d) => (
              <li key={d.label} className="flex items-center gap-4 py-5">
                <span className="grid size-10 shrink-0 place-items-center rounded-md bg-tint-orange text-accent">
                  <Icon name={d.icon} className="size-5" />
                </span>
                <div className="min-w-0">
                  <p className="eyebrow text-xs text-muted-foreground">{d.label}</p>
                  {d.href ? (
                    <a href={d.href} className="link-redraw link-redraw-accent break-words text-body-l">
                      {d.value}
                    </a>
                  ) : (
                    <p className="text-body-l">{d.value}</p>
                  )}
                </div>
              </li>
            ))}
            {whatsapp && (
              <li className="py-5">
                <a href={whatsapp} target="_blank" rel="noopener noreferrer" className="link-redraw link-redraw-accent text-body-m">
                  Message us on WhatsApp<span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            )}
          </ul>
          {photo && (
            <div data-reveal className="mt-4 hidden lg:block">
              <Photo photo={photo} sizes="(min-width: 1024px) 520px, 0px" className="aspect-[4/3]" />
            </div>
          )}
        </div>
        <div className="lg:col-span-6 lg:col-start-7" data-reveal>
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
