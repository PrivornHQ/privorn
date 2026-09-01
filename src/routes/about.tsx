import { createFileRoute, Link } from "@tanstack/react-router";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "About Privorn Technologies — Software Products & Custom Solutions" },
      {
        name: "description",
        content:
          "Privorn Technologies is a technology company building its own software products and custom digital solutions for businesses and organizations.",
      },
      { property: "og:title", content: "About Privorn Technologies" },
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
      <section className="border-b border-hairline py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="font-display text-sm font-medium uppercase tracking-widest text-primary">About Privorn Technologies</p>
          <h1 className="mt-6 max-w-[22ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Who we are.
          </h1>
          <p className="mt-6 max-w-[60ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            Privorn Technologies is a technology company that develops its own software products and delivers custom digital solutions for
            businesses and organizations. We combine product thinking with engineering rigor, building systems that stay
            reliable as our clients scale.
          </p>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface/30 py-20">
        <div className="mx-auto grid max-w-7xl gap-px bg-hairline px-6 lg:grid-cols-3 lg:px-8">
          {blocks.map((b) => (
            <div key={b.heading} className="bg-background p-10">
              <h2 className="font-display text-lg font-medium text-foreground">{b.heading}</h2>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">{b.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Why businesses choose Privorn Technologies</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-2">
            {reasons.map((r) => (
              <div key={r.title}>
                <div className="mb-4 flex size-8 items-center justify-center rounded bg-primary/10 text-primary">
                  <span className="size-4 border-2 border-current rounded-sm" />
                </div>
                <h3 className="font-medium text-foreground">{r.title}</h3>
                <p className="mt-3 max-w-[46ch] text-pretty text-sm leading-relaxed text-muted-foreground">{r.body}</p>
              </div>
            ))}
          </div>
          <Link
            to="/contact"
            className="mt-14 inline-flex rounded-sm bg-primary px-6 py-3 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Start a Project
          </Link>
        </div>
      </section>
    </>
  );
}
