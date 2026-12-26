import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { clientProjects } from "@/lib/client-work";
import { products } from "@/lib/products";
import { Reveal } from "@/components/site/Reveal";
import { WorkSlideshow } from "@/components/site/WorkSlideshow";
import { SITE_NAME, SITE_SOCIAL_IMAGE_URL, SITE_URL } from "@/lib/site";

const WORK_DESCRIPTION = "Websites and software Privorn has built for clients.";

export const Route = createFileRoute("/work/")({
  head: () => ({
    meta: [
      { title: `Selected Work | ${SITE_NAME}` },
      { name: "description", content: WORK_DESCRIPTION },
      { property: "og:title", content: `Selected Work | ${SITE_NAME}` },
      { property: "og:description", content: WORK_DESCRIPTION },
      { property: "og:url", content: `${SITE_URL}/work` },
      { property: "og:image", content: SITE_SOCIAL_IMAGE_URL },
      { name: "twitter:title", content: `Selected Work | ${SITE_NAME}` },
      { name: "twitter:description", content: WORK_DESCRIPTION },
      { name: "twitter:image", content: SITE_SOCIAL_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/work` }],
  }),
  component: WorkIndex,
});

function WorkIndex() {
  return (
    <>
      <section className="border-b border-hairline pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            Selected work
          </p>
          <h1
            className="enter-up mt-6 max-w-[15ch] text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]"
            style={{ "--enter-delay": "60ms" } as React.CSSProperties}
          >
            Websites built for <span className="text-primary">real clients.</span>
          </h1>
          <div
            className="enter-up mt-8 grid gap-6 border-t border-hairline pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            style={{ "--enter-delay": "140ms" } as React.CSSProperties}
          >
            <p className="max-w-[54ch] text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
              A selection of client projects we have designed and delivered - each one shaped around
              the people who use it.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              {clientProjects.length} projects <span className="mx-2 text-primary">/</span> Built to
              last
            </p>
          </div>
        </div>
      </section>

      <section className="bg-primary py-14 text-primary-foreground lg:py-16">
        <div className="mx-auto grid max-w-7xl gap-6 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:px-8">
          <p className="max-w-[26ch] text-balance font-display text-2xl font-semibold leading-[1.2] tracking-tight sm:text-3xl">
            Good software should feel like it was always meant to be there.
          </p>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-primary-foreground/75">
            How we think about the work
          </p>
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-4 px-5 sm:px-6 md:grid-cols-2 xl:grid-cols-3">
          {clientProjects.map((project, i) => (
            <Reveal key={project.name + i} delay={(i % 3) * 70}>
              <article className="group overflow-hidden rounded-md border border-primary/15 bg-surface transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-[0_20px_40px_-34px_rgb(126_87_194_/_30%)]">
                <WorkSlideshow images={project.images} name={project.name} compact />
                <div className="flex items-start justify-between gap-3 border-t border-hairline px-4 py-4">
                  <div>
                    <h2 className="font-display text-base font-semibold tracking-tight text-foreground">
                      {project.name}
                    </h2>
                    <p className="mt-1 text-xs leading-5 text-muted-foreground">
                      {project.summary}
                    </p>
                  </div>
                  {project.href && (
                    <a
                      href={project.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group/link mt-0.5 inline-flex min-h-8 shrink-0 items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.12em] text-primary transition-colors hover:text-primary-deep"
                    >
                      Visit
                      <ArrowUpRight
                        className="size-3 transition-transform duration-300 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5"
                        aria-hidden="true"
                      />
                    </a>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="border-t border-hairline bg-surface-alt py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Privorn products
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Management systems built by Privorn.
            </h2>
            <p className="mt-4 max-w-[56ch] text-sm leading-7 text-muted-foreground sm:text-base">
              Looking for our POS, school, or pharmacy systems? See the full product details.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-4 sm:grid-cols-3">
            {products.map((product, i) => (
              <Reveal key={product.slug} delay={i * 70}>
                <Link
                  to="/products/$slug"
                  params={{ slug: product.slug }}
                  className="group flex h-full items-start justify-between gap-4 rounded-lg border border-primary/15 bg-surface px-5 py-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/35 hover:shadow-[0_24px_50px_-38px_rgb(126_87_194_/_24%)]"
                >
                  <div>
                    <p className="font-display text-base font-semibold tracking-tight text-foreground">
                      {product.name}
                    </p>
                    <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
                      {product.short}
                    </p>
                  </div>
                  <ArrowUpRight
                    className="mt-0.5 size-4 shrink-0 text-primary transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-surface py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-7 px-5 sm:px-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-center lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Your project
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl">
              Have something in mind?
            </h2>
          </div>
          <Link
            to="/contact"
            className="btn-cta inline-flex min-h-12 items-center justify-center gap-2 rounded-sm bg-primary px-6 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-foreground hover:bg-primary-hover"
          >
            Start a project
            <ArrowUpRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
      </section>
    </>
  );
}
