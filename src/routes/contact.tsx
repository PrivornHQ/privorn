import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent } from "react";

export const Route = createFileRoute("/contact")({
  head: () => ({
    meta: [
      { title: "Contact Privorn Technologies — Start a Project" },
      {
        name: "description",
        content: "Tell Privorn Technologies about your project: custom software, websites, AI chatbots, automation or integrations.",
      },
      { property: "og:title", content: "Contact Privorn Technologies" },
      { property: "og:description", content: "Start a project with the Privorn Technologies team." },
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
  "mt-2 w-full rounded-sm bg-surface px-4 py-3 text-sm text-foreground ring-1 ring-border outline-none transition-colors placeholder:text-muted-foreground focus:ring-primary";
const labelClass = "block text-xs font-medium uppercase tracking-widest text-muted-foreground";

function Contact() {
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSent(true);
  };

  return (
    <>
      <section className="border-b border-hairline py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="font-display text-sm font-medium uppercase tracking-widest text-primary">Contact</p>
          <h1 className="mt-6 max-w-[20ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Tell us about your project.
          </h1>
        </div>
      </section>

      <section className="py-20">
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
              className="rounded-sm bg-primary px-8 py-4 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Submit
            </button>
            {sent && (
              <p className="text-sm text-primary" role="status">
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
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  Twitter
                </a>
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
                  LinkedIn
                </a>
                <a href="#" className="text-sm text-muted-foreground transition-colors hover:text-primary">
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
