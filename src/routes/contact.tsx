import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";
import { TikTokLink } from "@/components/site/TikTokLink";
import {
  SITE_EMAIL,
  SITE_NAME,
  SITE_ORG_ID,
  SITE_PHONE,
  SITE_PHONE_DISPLAY,
  SITE_SOCIAL_IMAGE_URL,
  SITE_URL,
  SITE_WEB_ID,
} from "@/lib/site";

const CONTACT_DESCRIPTION =
  "Contact Privorn about custom software, websites, AI chatbots, automation, or integrations.";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: `Contact - ${SITE_NAME}` },
      {
        name: "description",
        content: CONTACT_DESCRIPTION,
      },
      { property: "og:title", content: `Contact ${SITE_NAME}` },
      { property: "og:description", content: CONTACT_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/contact` },
      { property: "og:image", content: SITE_SOCIAL_IMAGE_URL },
      { name: "twitter:title", content: `Contact ${SITE_NAME}` },
      { name: "twitter:description", content: CONTACT_DESCRIPTION },
      { name: "twitter:image", content: SITE_SOCIAL_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/contact` }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ContactPage",
          "@id": `${SITE_URL}/contact#webpage`,
          url: `${SITE_URL}/contact`,
          name: `Contact ${SITE_NAME}`,
          description: CONTACT_DESCRIPTION,
          isPartOf: { "@id": SITE_WEB_ID },
          about: { "@id": SITE_ORG_ID },
          publisher: { "@id": SITE_ORG_ID },
          mainEntity: { "@id": SITE_ORG_ID },
        }),
      },
    ],
  }),
  component: Contact,
});

const serviceOptions = [
  "Custom Software Development",
  "Websites & Web Applications",
  "AI & Chatbots",
  "Business Automation",
  "System Integration",
  "Technology Consulting",
];

const fieldClass =
  "mt-2 w-full rounded-sm border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground/80 focus:border-primary";
const labelClass =
  "block text-[11px] font-semibold uppercase tracking-[0.16em] text-muted-foreground";

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="border-b border-hairline pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Contact
          </p>
          <h1
            className="enter-up mt-6 max-w-[16ch] text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]"
            style={{ "--enter-delay": "60ms" } as React.CSSProperties}
          >
            Tell us what you're <span className="text-primary">building.</span>
          </h1>
          <div
            className="enter-up mt-8 grid gap-6 border-t border-hairline pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            style={{ "--enter-delay": "140ms" } as React.CSSProperties}
          >
            <p className="max-w-[54ch] text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
              A short note is enough. Tell us what you're trying to solve and we'll reply with
              practical next steps.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Accra, Ghana <span className="mx-2 text-primary">/</span> Remote-friendly
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-primary py-12 sm:py-14 lg:py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-pretty font-display text-2xl font-semibold leading-[1.28] tracking-tight text-primary-foreground sm:text-3xl lg:text-4xl">
            Direct conversation, honest advice, no runaround.
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-14 px-5 sm:px-6 lg:grid-cols-[minmax(0,1.25fr)_minmax(0,0.75fr)] lg:gap-20 lg:px-8">
          <form onSubmit={onSubmit} className="space-y-7">
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="name">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  placeholder="Your full name"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="email">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  placeholder="you@company.com"
                  className={fieldClass}
                />
              </div>
            </div>
            <div className="grid gap-7 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="company">
                  Company
                </label>
                <input
                  id="company"
                  name="company"
                  placeholder="Company or organization"
                  className={fieldClass}
                />
              </div>
              <div>
                <label className={labelClass} htmlFor="service">
                  Service
                </label>
                <select
                  id="service"
                  name="service"
                  defaultValue={serviceOptions[0]}
                  className={fieldClass}
                >
                  {serviceOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="description">
                Project details
              </label>
              <textarea
                id="description"
                name="description"
                rows={6}
                required
                placeholder="What are you trying to build or improve?"
                className={fieldClass}
              />
            </div>
            <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="btn-cta min-h-12 rounded-sm bg-primary px-8 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary-hover"
              >
                Send message
              </button>
              {sent && (
                <p className="text-sm text-success" role="status">
                  Thanks — your message has been recorded. Our team will be in touch.
                </p>
              )}
            </div>
          </form>

          <aside className="border-t border-hairline pt-8 lg:border-l lg:border-t-0 lg:pl-12 lg:pt-0">
            <div className="divide-y divide-hairline">
              <div className="py-6 first:pt-0">
                <h2 className={labelClass}>Email</h2>
                <a
                  href={`mailto:${SITE_EMAIL}`}
                  className="mt-3 inline-block text-base font-medium text-foreground transition-colors hover:text-primary"
                >
                  {SITE_EMAIL}
                </a>
              </div>
              <div className="py-6">
                <h2 className={labelClass}>Phone</h2>
                <a
                  href={`tel:${SITE_PHONE}`}
                  className="mt-3 inline-block text-base font-medium text-foreground transition-colors hover:text-primary"
                >
                  {SITE_PHONE_DISPLAY}
                </a>
              </div>
              <div className="py-6">
                <h2 className={labelClass}>Location</h2>
                <p className="mt-3 text-base font-medium text-foreground">Nungua, Accra</p>
              </div>
              <div className="py-6">
                <h2 className={labelClass}>Working hours</h2>
                <p className="mt-3 text-base font-medium text-foreground">
                  Mon – Fri, 9am – 6pm GMT
                </p>
              </div>
              <div className="py-6">
                <h2 className={labelClass}>Follow</h2>
                <div className="mt-3">
                  <TikTokLink className="inline-flex items-center gap-2 text-base font-medium text-foreground transition-colors hover:text-primary" />
                </div>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
