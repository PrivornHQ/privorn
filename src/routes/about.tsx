import { createFileRoute, Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import ceoImage from "@/assets/ceo.jpeg";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About | Privorn" },
      {
        name: "description",
        content:
          "Privorn is a technology company building its own software products and custom digital solutions for businesses and organizations.",
      },
      { property: "og:title", content: "About Privorn" },
      {
        property: "og:description",
        content: "Who we are, our mission, our vision and how we build technology that lasts.",
      },
    ],
  }),
  component: About,
});

const pillars = [
  {
    n: "01",
    heading: "Mission",
    body: "Dependable technology that removes friction, reduces cost, and makes growth possible.",
  },
  {
    n: "02",
    heading: "Vision",
    body: "Quality software for every organization, built around how it actually works.",
  },
  {
    n: "03",
    heading: "Approach",
    body: "Start with the operation, agree on scope, and deliver working software at every step.",
  },
];

const reasons = [
  {
    title: "Product experience",
    body: "We run our own software in production, so we know what it takes to maintain a system beyond launch.",
  },
  {
    title: "Engineering discipline",
    body: "Clean architecture and documented decisions that your team or ours can extend for years.",
  },
  {
    title: "Direct communication",
    body: "You work with the people building your system, with no layers between decision and delivery.",
  },
  {
    title: "End-to-end capability",
    body: "Software, web, AI, automation and integrations from one accountable team.",
  },
];

function About() {
  return (
    <>
      <section className="border-b border-hairline pt-8 pb-16 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
            About Privorn
          </p>
          <h1
            className="enter-up mt-6 max-w-[16ch] text-balance font-display text-4xl font-bold leading-[1.06] tracking-tight text-foreground sm:text-6xl lg:text-[4.5rem]"
            style={{ "--enter-delay": "60ms" } as React.CSSProperties}
          >
            Software that fits, <span className="text-primary">not forces.</span>
          </h1>
          <div
            className="enter-up mt-8 grid gap-6 border-t border-hairline pt-8 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end"
            style={{ "--enter-delay": "140ms" } as React.CSSProperties}
          >
            <p className="max-w-[54ch] text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
              We are an independent technology company in Accra. We build our own products and
              custom systems for organizations that want dependable software shaped around the way
              they work.
            </p>
            <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
              Accra, Ghana <span className="mx-2 text-primary">/</span> Independent
            </p>
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-10 px-5 sm:px-6 lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] lg:items-center lg:gap-16 lg:px-8">
          <Reveal>
            <figure className="mx-auto max-w-[28rem] lg:mx-0">
              <div className="overflow-hidden rounded-sm border border-primary/15 bg-primary-soft/40 p-2">
                <img
                  src={ceoImage}
                  alt="Portrait of the CEO of Privorn"
                  width={960}
                  height={1200}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/5] w-full rounded-[2px] object-cover object-[center_20%] grayscale-[12%]"
                />
              </div>
              <figcaption className="mt-4 border-l border-primary/30 pl-4">
                <p className="font-display text-lg font-semibold tracking-tight text-foreground">
                  Chief Executive Officer
                </p>
                <p className="mt-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-primary">
                  Privorn
                </p>
              </figcaption>
            </figure>
          </Reveal>

          <Reveal delay={80}>
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              Leadership
            </p>
            <h2 className="mt-4 max-w-[16ch] font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Built with care, led with purpose.
            </h2>
            <p className="mt-6 max-w-[52ch] text-pretty text-base leading-8 text-muted-foreground">
              Privorn is led with a clear focus: build software that solves real problems, respects
              the people who use it, and stays dependable long after launch.
            </p>
            <p className="mt-5 max-w-[52ch] text-pretty text-base leading-8 text-muted-foreground">
              That means listening first, making practical decisions, and taking responsibility for
              the quality of every product and client system we put our name on.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-hairline bg-primary py-16 sm:py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal>
            <p className="text-pretty font-display text-2xl font-semibold leading-[1.28] tracking-tight text-primary-foreground sm:text-4xl lg:text-[2.9rem] lg:leading-[1.2]">
              "Good software should feel like it was always meant to be there."
            </p>
            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-foreground/70">
              How we think about the work
            </p>
          </Reveal>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface py-16 lg:py-24">
        <div className="mx-auto grid max-w-7xl gap-px bg-hairline sm:grid-cols-3 lg:px-8">
          {pillars.map((p, i) => (
            <Reveal key={p.heading} delay={i * 80} className="bg-surface px-6 py-10 sm:px-8">
              <span className="text-xs font-semibold tracking-[0.18em] text-primary">{p.n}</span>
              <h2 className="mt-8 font-display text-2xl font-semibold tracking-tight text-foreground">
                {p.heading}
              </h2>
              <p className="mt-4 max-w-[34ch] text-pretty text-sm leading-7 text-muted-foreground">
                {p.body}
              </p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="max-w-[24ch]">
            <h2 className="font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Why teams choose us
            </h2>
          </Reveal>
          <div className="mt-10 grid gap-x-14 gap-y-0 border-t border-hairline sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 60} className="border-b border-hairline py-7">
                <div className="flex items-start gap-4">
                  <span
                    className="mt-1 h-2 w-2 shrink-0 rounded-full bg-primary"
                    aria-hidden="true"
                  />
                  <div>
                    <h3 className="font-display text-lg font-semibold text-foreground">
                      {r.title}
                    </h3>
                    <p className="mt-2 max-w-[46ch] text-pretty text-sm leading-7 text-muted-foreground">
                      {r.body}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-t border-hairline bg-surface-alt py-16 lg:py-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 px-5 sm:px-6 lg:flex-row lg:items-center lg:px-8">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
              Let's talk
            </p>
            <h2 className="mt-3 max-w-[18ch] font-display text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              Have something in mind?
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
