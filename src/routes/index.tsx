import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-schematic.jpg";
import { ProductRail } from "@/components/site/ProductRail";
import { services } from "@/lib/services";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Privorn — Technology Built for Growth" },
      {
        name: "description",
        content:
          "Privorn builds software products, custom development, websites, AI solutions and business automation for organizations that want to operate smarter.",
      },
      { property: "og:title", content: "Privorn — Technology Built for Growth" },
      {
        property: "og:description",
        content: "Software products, custom development, AI solutions and automation for growing businesses.",
      },
    ],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative overflow-hidden py-14 lg:py-20">
        <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 glow-field" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-[56ch] lg:max-w-[42ch]">
              <span style={{ "--enter-delay": "0ms" } as React.CSSProperties} className="enter-up inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground ring-1 ring-border">
                <span className="size-1.5 rounded-full bg-primary" />
                Privorn · Software &amp; Solutions
              </span>
              <h1 style={{ "--enter-delay": "90ms" } as React.CSSProperties} className="enter-up mt-7 text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-7xl">
                Technology Built for Growth.
              </h1>
              <p style={{ "--enter-delay": "180ms" } as React.CSSProperties} className="enter-up mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
                Privorn builds powerful software, intelligent automation, websites, AI solutions, and custom digital systems
                that help businesses operate smarter and grow.
              </p>
              <div style={{ "--enter-delay": "270ms" } as React.CSSProperties} className="enter-up mt-10 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="btn-motion btn-glow group inline-flex items-center gap-2 rounded-sm bg-foreground px-6 py-3 text-sm font-medium text-background ring-1 ring-foreground hover:bg-foreground/90"
                >
                  Explore Our Products <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  to="/contact"
                  className="btn-motion inline-flex items-center rounded-sm bg-surface px-6 py-3 text-sm font-medium text-primary ring-1 ring-primary hover:bg-primary/10"
                >
                  Start a Project
                </Link>
              </div>
            </div>
            <div style={{ "--enter-delay": "260ms" } as React.CSSProperties} className="enter-soft relative hidden lg:block">
              <img
                src={heroImage}
                alt="Abstract technical schematic of glowing circuits and machined components"
                width={1024}
                height={1024}
                className="h-[480px] w-[480px] rounded-lg object-cover ring-1 ring-border transition-transform duration-700 hover:scale-[1.02]"
              />
            </div>
          </div>

          <div style={{ "--enter-delay": "360ms" } as React.CSSProperties} className="enter-up mt-16 grid gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
            {[
              "Products in production use today",
              "Custom systems built around your workflow",
              "Deployment, training and support included",
            ].map((item) => (
              <div key={item} className="flex gap-3">
                <span className="mt-1.5 size-2 shrink-0 rotate-45 border border-primary" />
                <p className="text-sm text-muted-foreground">{item}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      <section className="light-section border-y border-hairline bg-surface/30 py-16">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-[56ch] lg:max-w-[48ch]">
              <h2 className="font-display text-sm font-medium uppercase tracking-widest text-primary">About Privorn</h2>
              <p className="mt-6 text-pretty text-2xl leading-snug text-foreground">
                We develop our own innovative software products while engineering custom solutions tailored to how each
                business and organization actually operates.
              </p>
            </div>
            <Link
              to="/about"
              className="inline-flex w-fit items-center gap-2 rounded-sm border-b border-primary/30 pb-1 text-sm font-medium text-foreground transition-colors hover:border-primary"
            >
              Learn More About Us
              <span className="flex size-4 shrink-0 items-center justify-center rounded-full bg-primary/20">
                <span className="size-1.5 rounded-full bg-primary" />
              </span>
            </Link>
          </Reveal>

          <dl className="mt-14 grid gap-8 border-t border-hairline pt-10 sm:grid-cols-4">
            {[
              { value: "3", label: "Products in the line" },
              { value: "6", label: "Service capabilities" },
              { value: "100%", label: "Deployments with training" },
              { value: "24/7", label: "Support after launch" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80}>
                <dt className="font-display text-3xl font-semibold tracking-tight text-primary">{stat.value}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>


      <ProductRail />

      <section className="light-section border-t border-hairline py-16">
        <div className="mx-auto mb-10 max-w-7xl px-6 lg:px-8">
          <Reveal as="h2" className="text-center font-display text-3xl font-medium text-foreground">What We Do</Reveal>
        </div>
        <div className="no-scrollbar scroll-smooth-x rail-gutter flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {services.map((service, i) => (
            <Reveal
              key={service.title}
              delay={Math.min(i, 4) * 70}
              className="lift-card group w-[300px] shrink-0 snap-start rounded-md border border-border bg-surface p-8 sm:w-[340px]"
            >
              <div className="mb-6 flex size-10 items-center justify-center rounded bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110">
                <span className={service.glyph} />
              </div>
              <h3 className="font-medium text-foreground">{service.title}</h3>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">{service.short}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="light-section relative bg-surface py-16">
        <Reveal className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-foreground">
            Let's Build Something Powerful.
          </h2>
          <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-lg text-muted-foreground">
            Whether you need custom software, a professional website, an AI chatbot, business automation, or a complete
            technology solution, Privorn is ready to help.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="btn-motion btn-glow rounded-sm bg-foreground px-8 py-4 text-sm font-medium text-background ring-1 ring-foreground hover:bg-foreground/90"
            >
              Start a Project
            </Link>
            <Link
              to="/contact"
              className="btn-motion rounded-sm bg-surface px-8 py-4 text-sm font-medium text-primary ring-1 ring-primary hover:bg-primary/10"
            >
              Contact Us
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
