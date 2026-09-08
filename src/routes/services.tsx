import { createFileRoute, Link } from "@tanstack/react-router";
import { services } from "@/lib/services";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: "Services — Custom Software, AI & Automation | Privorn" },
      {
        name: "description",
        content:
          "Custom software development, websites and web applications, AI and chatbots, business automation, system integration and technology consulting.",
      },
      { property: "og:title", content: "Privorn Services" },
      {
        property: "og:description",
        content: "Software, web, AI, automation, integration and consulting delivered by one accountable team.",
      },
      { property: "og:url", content: "https://privorn.lovable.app/services" },
    ],
    links: [{ rel: "canonical", href: "https://privorn.lovable.app/services" }],
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Privorn Services",
          itemListElement: services.map((service, index) => ({
            "@type": "ListItem",
            position: index + 1,
            item: {
              "@type": "Service",
              name: service.title,
              description: service.short,
              provider: { "@type": "Organization", name: "Privorn" },
              url: "https://privorn.lovable.app/services",
            },
          })),
        }),
      },
    ],
  }),

  component: Services,
});

function Services() {
  return (
    <>
      <section className="border-b border-hairline py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="inline-flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            What we do
          </p>
          <h1 className="mt-6 max-w-[20ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Services built around your operation.
          </h1>
          <p className="mt-6 max-w-[60ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            From a single integration to a complete platform, we plan, build and support the technology your organization
            depends on.
          </p>
        </div>
      </section>

      <section className="light-section py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-px bg-hairline sm:grid-cols-2">
            {services.map((service, i) => (
              <Reveal key={service.title} delay={(i % 2) * 90} className="group bg-surface p-10">
                <div className="mb-6 flex size-8 items-center justify-center rounded-md bg-muted text-foreground transition-transform duration-300 group-hover:scale-110">
                  <span className={service.glyph} />
                </div>
                <h2 className="font-display text-xl font-medium text-foreground">{service.title}</h2>
                <p className="mt-4 max-w-[52ch] text-pretty text-sm leading-relaxed text-muted-foreground">
                  {service.detail}
                </p>
                <ul className="mt-6 space-y-2">
                  {service.points.map((point) => (
                    <li key={point} className="flex gap-3 text-sm text-muted-foreground">
                      <span className="mt-2 size-1 shrink-0 rounded-full bg-primary" />
                      {point}
                    </li>
                  ))}
                </ul>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-nav-bg py-16 text-nav-text">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="font-display text-3xl font-semibold tracking-tight text-nav-text">
            Not sure where to start?
          </h2>
          <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-nav-muted">
            Tell us what your business needs and we'll recommend the right approach, scope and timeline.
          </p>
          <Link
            to="/contact"
            className="btn-cta mt-10 inline-flex rounded-sm bg-[#f3efe6] px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0c1415] hover:bg-white"
          >
            Contact Us
          </Link>
        </div>
      </section>
    </>
  );
}
