import { createFileRoute, Link } from "@tanstack/react-router";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Privorn — Software Products & Custom Solutions" },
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

const blocks = [
  {
    heading: "Our mission",
    body: "To give businesses and organizations dependable technology — products and custom systems that remove friction, reduce cost, and make growth possible.",
  },
  {
    heading: "Our vision",
    body: "A market where quality software is not reserved for large enterprises, and where every organization runs on systems designed around how it actually works.",
  },
  {
    heading: "Our approach",
    body: "We start with the operation, not the technology. Requirements are mapped, scope is agreed, and delivery happens in clear stages with working software at every step.",
  },
];

const reasons = [
  { title: "Product experience", body: "We run our own software in production, so we understand what it takes to maintain a system beyond launch." },
  { title: "Engineering discipline", body: "Clean architecture, documented decisions and code your team or ours can extend for years." },
  { title: "Direct communication", body: "You work with the people building your system — no layers between decision and delivery." },
  { title: "End-to-end capability", body: "Software, web, AI, automation and integrations delivered by one accountable team." },
];

function About() {
  return (
    <>
      <section className="border-b border-hairline py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal as="p" className="inline-flex items-center gap-3 font-display text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
            <span className="h-px w-8 bg-primary" aria-hidden="true" />
            About Privorn
          </Reveal>
          <h1 className="mt-6 max-w-[22ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Who we are.
          </h1>
          <p className="mt-6 max-w-[60ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            Privorn is a technology company that develops its own software products and delivers custom digital solutions for
            businesses and organizations. We combine product thinking with engineering rigor, building systems that stay
            reliable as our clients scale.
          </p>
        </div>
      </section>

      <section className="light-section border-b border-hairline bg-muted py-14">
        <div className="mx-auto grid max-w-7xl gap-px bg-hairline px-6 lg:grid-cols-3 lg:px-8">
          {blocks.map((b, i) => (
            <Reveal key={b.heading} delay={i * 90} className="bg-surface p-10">
              <h2 className="font-display text-lg font-medium text-foreground">{b.heading}</h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">{b.body}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="light-section py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Why businesses choose Privorn</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {reasons.map((r, i) => (
              <Reveal key={r.title} delay={i * 80} className="group">
                <div className="mb-4 flex size-8 items-center justify-center rounded-md bg-muted text-foreground transition-transform duration-300 group-hover:scale-110">
                  <span className="size-4 border-2 border-current rounded-sm" />
                </div>
                <h3 className="font-medium text-foreground">{r.title}</h3>
                <p className="mt-3 max-w-[46ch] text-pretty text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </Reveal>
            ))}
          </div>
          <Link
            to="/contact"
            className="btn-cta mt-14 inline-flex rounded-sm bg-nav-bg px-6 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#f3efe6] hover:bg-[#121c1e]"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
