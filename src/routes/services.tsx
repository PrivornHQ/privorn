import { createFileRoute, Link, useLocation } from "@tanstack/react-router";
import { useEffect } from "react";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/lib/services";
import { SITE_NAME, SITE_ORG_ID, SITE_SOCIAL_IMAGE_URL, SITE_URL } from "@/lib/site";
import { Reveal } from "@/components/site/Reveal";

const SERVICES_DESCRIPTION =
  "Custom software development, websites and web applications, AI and chatbots, business automation, system integration and technology consulting by Privorn.";

export const Route = createFileRoute("/services")({
  head: () => ({
    meta: [
      { title: `Services - ${SITE_NAME}` },
      {
        name: "description",
        content: SERVICES_DESCRIPTION,
      },
      { property: "og:title", content: `${SITE_NAME} Services` },
      {
        property: "og:description",
        content: SERVICES_DESCRIPTION,
      },
      { property: "og:url", content: `${SITE_URL}/services` },
      { property: "og:image", content: SITE_SOCIAL_IMAGE_URL },
      { name: "twitter:title", content: `${SITE_NAME} Services` },
      { name: "twitter:description", content: SERVICES_DESCRIPTION },
      { name: "twitter:image", content: SITE_SOCIAL_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/services` }],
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
              provider: { "@id": SITE_ORG_ID },
              url: `${SITE_URL}/services`,
            },
          })),
        }),
      },
    ],
  }),

  component: Services,
});

function Services() {
  const hash = useLocation({ select: (s) => s.hash });
  useEffect(() => {
    if (!hash) return;
    const el = document.getElementById(hash);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [hash]);

  return (
    <>
      <section className="border-b border-hairline pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            What we do
          </p>
          <h1
            className="enter-up mt-6 max-w-[16ch] text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]"
            style={{ "--enter-delay": "60ms" } as React.CSSProperties}
          >
            Technology built around <span className="text-primary">your operation.</span>
          </h1>
          <div
            className="enter-up mt-8 grid gap-6 border-t border-hairline pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            style={{ "--enter-delay": "140ms" } as React.CSSProperties}
          >
            <p className="max-w-[54ch] text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
              From a single integration to a complete platform, we plan, build, and support the
              technology your organization depends on.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Six capabilities <span className="mx-2 text-primary">/</span> One team
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-primary py-14 sm:py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-pretty font-display text-2xl font-semibold leading-[1.28] tracking-tight text-primary-foreground sm:text-4xl lg:text-[2.9rem] lg:leading-[1.2]">
              "We shape the work around your business, not your business around a template."
            </p>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              How we approach every project
            </p>
          </Reveal>
        </div>
      </section>

      <section className="py-6 lg:py-10">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          {services.map((service, i) => (
            <Reveal key={service.title} delay={(i % 2) * 60}>
              <article
                id={service.slug}
                className="grid scroll-mt-24 gap-6 border-b border-hairline py-10 last:border-b-0 lg:grid-cols-[64px_minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-12 lg:py-12"
              >
                <span className="text-xs font-semibold tracking-[0.18em] text-primary">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h2 className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
                    {service.title}
                  </h2>
                  <p className="mt-3 max-w-[36ch] text-pretty text-sm leading-7 text-muted-foreground">
                    {service.short}
                  </p>
                </div>
                <div>
                  <p className="max-w-[58ch] text-pretty text-sm leading-7 text-muted-foreground">
                    {service.detail}
                  </p>
                  <ul className="mt-6 grid gap-3 sm:grid-cols-2">
                    {service.points.map((point) => (
                      <li key={point} className="flex items-start gap-3 text-sm text-foreground/85">
                        <span
                          className="mt-2 h-2 w-2 shrink-0 rounded-full bg-primary"
                          aria-hidden="true"
                        />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-hairline bg-surface-alt py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Let's talk
            </p>
            <h2 className="mt-3 max-w-[20ch] font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Not sure where to start?
            </h2>
          </div>
          <Link
            to="/contact"
            className="btn-cta group inline-flex min-h-12 items-center gap-2 rounded-sm bg-primary px-7 text-xs font-semibold uppercase tracking-[0.14em] text-primary-foreground hover:bg-primary-hover"
          >
            Start a project
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </section>
    </>
  );
}
