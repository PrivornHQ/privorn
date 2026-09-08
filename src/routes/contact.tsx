import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Privorn — Start a Project" },
      {
        name: "description",
        content: "Tell Privorn about your project: custom software, websites, AI chatbots, automation or integrations.",
      },
      { property: "og:title", content: "Contact Privorn" },
      { property: "og:description", content: "Start a project with the Privorn team." },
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
  "mt-2 w-full rounded-md border border-border bg-surface px-4 py-3 text-sm text-foreground outline-none transition-colors placeholder:text-muted-foreground focus:ring-1 focus:ring-primary";
const labelClass = "block text-xs font-medium uppercase tracking-widest text-muted-foreground";

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="border-b border-hairline py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            Contact
          </p>
          <h1 className="mt-6 max-w-[20ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Tell us about your project.
          </h1>
        </div>
      </section>

      <section className="light-section py-14">
        <div className="mx-auto grid max-w-7xl gap-16 px-6 lg:grid-cols-[1.4fr_1fr] lg:px-8">
          <form onSubmit={onSubmit} className="space-y-6">
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="name">
                  Name
                </label>
                <input id="name" name="name" required placeholder="Your full name" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="email">
                  Email
                </label>
                <input id="email" name="email" type="email" required placeholder="you@company.com" className={fieldClass} />
              </div>
            </div>
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <label className={labelClass} htmlFor="company">
                  Company name
                </label>
                <input id="company" name="company" placeholder="Company or organization" className={fieldClass} />
              </div>
              <div>
                <label className={labelClass} htmlFor="service">
                  Type of service needed
                </label>
                <select id="service" name="service" defaultValue={serviceOptions[0]} className={fieldClass}>
                  {serviceOptions.map((option) => (
                    <option key={option} value={option} className="bg-surface">
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div>
              <label className={labelClass} htmlFor="description">
                Project description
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
            <button
              type="submit"
              className="btn-cta rounded-sm bg-nav-bg px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3efe6] hover:bg-[#121c1e]"
            >
              Submit
            </button>
            {sent && (
              <p className="text-sm text-success" role="status">
                Thanks — your message has been recorded. Our team will be in touch.
              </p>
            )}
          </form>

          <aside className="space-y-10">
            <div>
              <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Email</h2>
              <p className="mt-2 text-foreground">hello@privorn.com</p>
            </div>
            <div>
              <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Phone</h2>
              <p className="mt-2 text-foreground">+1 (555) 019-2840</p>
            </div>
            <div>
              <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Business location</h2>
              <p className="mt-2 text-foreground">Business address, City, Country</p>
            </div>
            <div>
              <h2 className="text-xs font-medium uppercase tracking-widest text-muted-foreground">Social</h2>
              <div className="mt-3 flex gap-6">
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  Twitter
                </a>
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  LinkedIn
                </a>
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-foreground">
                  GitHub
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </>
  );
}
