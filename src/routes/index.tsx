import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-software.png";
import { ProductRail } from "@/components/site/ProductRail";
import { services } from "@/lib/services";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Privorn" },
      {
        name: "description",
        content:
          "Privorn builds software products, custom development, websites, AI solutions and business automation for organizations that want to operate smarter.",
      },
      { property: "og:title", content: "Privorn — Technology Built for Growth" },
      {
        property: "og:description",
        content:
          "Software products, custom development, AI solutions and automation for growing businesses.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-background py-12 sm:py-16 lg:py-20">
        <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 glow-field" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.92fr)] lg:items-center lg:gap-16">
            <div className="max-w-[56ch]">
              <span
                style={{ "--enter-delay": "0ms" } as React.CSSProperties}
                className="enter-up inline-flex items-center gap-3 text-[11px] font-semibold uppercase tracking-[0.22em] text-primary"
              >
                <span className="h-px w-8 bg-primary" aria-hidden="true" />
                Privorn · Est. software house
              </span>
              <h1
                style={{ "--enter-delay": "90ms" } as React.CSSProperties}
                className="enter-up mt-5 text-balance font-display text-[2.75rem] font-semibold leading-[1.02] tracking-tight text-foreground sm:text-5xl lg:mt-7 lg:text-7xl"
              >
                Technology built for <span className="text-primary">lasting growth.</span>
              </h1>
              <p
                style={{ "--enter-delay": "180ms" } as React.CSSProperties}
                className="enter-up mt-5 max-w-[49ch] text-pretty text-base leading-7 text-muted-foreground sm:text-lg lg:mt-7 lg:leading-relaxed"
              >
                We design proprietary products and custom systems — software, websites, AI, and
                automation — so organizations can operate with clarity and scale with confidence.
              </p>
              <div
                style={{ "--enter-delay": "270ms" } as React.CSSProperties}
                className="enter-up mt-8 flex flex-col items-stretch gap-3 sm:flex-row sm:flex-wrap sm:items-center sm:gap-4 lg:mt-10"
              >
                <Link
                  to="/products"
                  className="btn-motion btn-glow group inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-primary px-6 py-3.5 text-[13px] font-semibold text-primary-foreground hover:bg-primary-hover sm:w-auto"
                >
                  Explore our products{" "}
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
                <Link
                  to="/contact"
                  className="btn-motion inline-flex min-h-12 w-full items-center justify-center rounded-md border border-border bg-surface px-6 py-3.5 text-[13px] font-medium text-foreground hover:border-primary/25 hover:bg-primary/5 hover:text-primary sm:w-auto"
                >
                  Start a project
                </Link>
              </div>
            </div>
            <div
              style={{ "--enter-delay": "260ms" } as React.CSSProperties}
              className="enter-soft relative hidden lg:block"
            >
              <div
                className="absolute -left-4 top-8 hidden h-[calc(100%-4rem)] w-px bg-hairline xl:block"
                aria-hidden="true"
              />
              <figure
                className="overflow-hidden rounded-[20px] border border-primary/15 bg-surface"
                style={{
                  boxShadow:
                    "0 30px 76px -46px color-mix(in srgb, var(--primary) 38%, transparent)",
                }}
              >
                <img
                  src={heroImage}
                  alt="Privorn software dashboard showing sales, inventory and business analytics"
                  width={1024}
                  height={640}
                  className="aspect-[16/10] h-auto w-full object-cover transition-transform duration-700 hover:scale-[1.015]"
                />
                <figcaption className="flex items-center justify-between border-t border-primary/10 bg-primary-soft px-5 py-3 text-[11px] uppercase tracking-[0.16em] text-primary">
                  <span>Software in production</span>
                  <span>Privorn product suite</span>
                </figcaption>
              </figure>
            </div>
          </div>

          <div
            style={{ "--enter-delay": "360ms" } as React.CSSProperties}
            className="enter-up mt-12 grid gap-0 border-t border-hairline pt-0 sm:mt-16 sm:grid-cols-3"
          >
            {[
              {
                n: "01",
                t: "Products in production use today",
                d: "Focused tools that solve real operational problems.",
              },
              {
                n: "02",
                t: "Custom systems built around your workflow",
                d: "Technology shaped around how your organization actually works.",
              },
              {
                n: "03",
                t: "Deployment, training and support included",
                d: "A considered handover, with a partner still close after launch.",
              },
            ].map((item) => (
              <div
                key={item.n}
                className="border-b border-hairline py-6 first:border-t sm:border-b-0 sm:border-l sm:px-6 sm:py-8 sm:first:border-l-0 sm:first:pl-0"
              >
                <span className="inline-flex rounded-md bg-primary-light px-2 py-1 font-display text-xs tracking-[0.16em] text-primary">
                  {item.n}
                </span>
                <p className="mt-4 max-w-[25ch] text-sm font-medium leading-6 text-foreground">
                  {item.t}
                </p>
                <p className="mt-2 max-w-[30ch] text-sm leading-6 text-muted-foreground">
                  {item.d}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <ProductRail />

      <section className="light-section border-b border-hairline bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                About Privorn
              </p>
              <h2 className="mt-4 font-display text-3xl font-medium tracking-tight text-foreground lg:text-4xl">
                A studio for software that has to last.
              </h2>
            </div>
            <div>
              <p className="text-pretty text-lg leading-relaxed text-foreground/90">
                We develop our own products while engineering custom solutions around how each
                organization actually operates — not how a template assumes it should.
              </p>
              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary"
              >
                Learn more about us <span aria-hidden="true">→</span>
              </Link>
            </div>
          </Reveal>

          <dl className="mt-16 grid gap-8 border-t border-hairline pt-10 sm:grid-cols-4">
            {[
              { value: "03", label: "Products in the line" },
              { value: "06", label: "Service capabilities" },
              { value: "100%", label: "Deployments with training" },
              { value: "24/7", label: "Support after launch" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <dt className="font-display text-3xl font-semibold tracking-tight text-primary">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="light-section bg-background py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="mb-12 max-w-[40ch]">
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Practice
            </p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground lg:text-4xl">
              What we do, with care.
            </h2>
          </Reveal>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((service, i) => (
              <Reveal
                key={service.title}
                delay={Math.min(i, 5) * 60}
                className="group rounded-lg border border-primary/10 bg-surface p-8 shadow-[0_18px_44px_-40px_rgb(124_45_26_/_20%)] transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-primary/30 hover:shadow-[0_24px_54px_-38px_rgb(124_45_26_/_28%)]"
              >
                <div className="flex items-start justify-between gap-4">
                  <span className="font-display text-xs tracking-[0.16em] text-primary">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="mb-2 flex size-8 items-center justify-center rounded-md bg-primary-light text-primary transition-[transform,background-color] duration-300 group-hover:scale-105 group-hover:bg-primary group-hover:text-white">
                    <span className={service.glyph} />
                  </div>
                </div>
                <h3 className="mt-6 font-display text-lg font-medium text-foreground">
                  {service.title}
                </h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">
                  {service.short}
                </p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="light-section border-t border-primary/10 bg-primary-soft py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:items-start">
            <div>
              <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-primary">
                How we work
              </p>
              <h2 className="mt-4 max-w-[14ch] font-display text-3xl font-medium tracking-tight text-foreground lg:text-4xl">
                A clear path from first conversation to useful software.
              </h2>
            </div>
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                {
                  n: "01",
                  title: "Understand",
                  body: "We learn how your business works, where time is lost and what success should look like.",
                },
                {
                  n: "02",
                  title: "Shape",
                  body: "We turn the opportunity into a practical scope, interface and delivery plan before building.",
                },
                {
                  n: "03",
                  title: "Build",
                  body: "You see working software early, with decisions kept visible and feedback built into the process.",
                },
                {
                  n: "04",
                  title: "Stay close",
                  body: "After launch, we improve, support and extend the system as your business changes.",
                },
              ].map((step, i) => (
                <Reveal
                  key={step.n}
                  delay={i * 70}
                  className="rounded-lg border border-primary/10 bg-surface p-7 shadow-[0_18px_44px_-42px_rgb(124_45_26_/_22%)]"
                >
                  <span className="font-display text-xs tracking-[0.16em] text-primary">
                    {step.n}
                  </span>
                  <h3 className="mt-7 font-display text-lg font-medium text-foreground">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{step.body}</p>
                </Reveal>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      <section className="light-section border-t border-hairline bg-surface py-20">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:px-8">
          <Reveal>
            <p className="font-display text-sm font-semibold uppercase tracking-[0.22em] text-primary">
              Direct by design
            </p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl font-medium tracking-tight text-foreground lg:text-4xl">
              The people shaping the work stay close to the work.
            </h2>
          </Reveal>
          <Reveal delay={100} className="border-l-2 border-primary pl-6 lg:pl-8">
            <p className="text-pretty text-lg leading-relaxed text-foreground/90">
              Privorn is an independent software company, so you get direct communication,
              thoughtful decisions and one accountable partner from strategy through support.
            </p>
            <Link
              to="/about"
              className="mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary"
            >
              Why Privorn <span aria-hidden="true">→</span>
            </Link>
          </Reveal>
        </div>
      </section>

      <section
        className="relative overflow-hidden border-y border-primary/20 py-20 text-white"
        style={{
          background:
            "radial-gradient(circle at 78% 18%, rgb(216 162 58 / 22%), transparent 30%), linear-gradient(120deg, var(--primary-deep) 0%, #a43d23 58%, var(--primary) 100%)",
        }}
      >
        <Reveal className="relative mx-auto max-w-7xl px-6 text-center lg:px-8">
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-white/90">
            Begin a conversation
          </p>
          <h2 className="mt-4 font-display text-4xl font-semibold tracking-tight text-white">
            Let’s build something lasting.
          </h2>
          <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-lg leading-relaxed text-white/85">
            Whether you need custom software, a professional website, an AI chatbot, business
            automation, or a complete technology solution, Privorn is ready to help.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-cta inline-flex min-h-12 items-center rounded-md bg-white px-8 py-3.5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary-deep hover:bg-primary-light"
            >
              Start a Project
            </Link>
            <Link
              to="/contact"
              className="btn-motion inline-flex min-h-12 items-center rounded-md border border-white/30 bg-white/10 px-8 py-3.5 text-[13px] font-medium text-white backdrop-blur-sm hover:border-white/55 hover:bg-white/15"
            >
              Contact us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
