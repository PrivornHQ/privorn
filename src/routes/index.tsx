import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-schematic.jpg";
import { ProductRail } from "@/components/site/ProductRail";
import { services } from "@/lib/services";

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
      <section className="relative overflow-hidden py-20 lg:py-28">
        <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 glow-field" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-12 lg:grid-cols-[1fr_auto] lg:items-center">
            <div className="max-w-[56ch] lg:max-w-[42ch]">
              <span className="inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-muted-foreground ring-1 ring-border">
                <span className="size-1.5 rounded-full bg-primary" />
                Privorn · Software &amp; Solutions
              </span>
              <h1 className="mt-7 text-balance font-display text-5xl font-semibold leading-[1.05] tracking-tight text-foreground lg:text-7xl">
                Technology Built for Growth.
              </h1>
              <p className="mt-6 text-pretty text-lg leading-relaxed text-muted-foreground">
                Privorn builds powerful software, intelligent automation, websites, AI solutions, and custom digital systems
                that help businesses operate smarter and grow.
              </p>
              <div className="mt-10 flex flex-wrap gap-4">
                <Link
                  to="/products"
                  className="inline-flex items-center gap-2 rounded-sm bg-primary px-6 py-3 text-sm font-medium text-primary-foreground ring-1 ring-primary transition-colors hover:bg-primary/90"
                >
                  Explore Our Products <span aria-hidden="true">→</span>
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center rounded-sm px-6 py-3 text-sm font-medium text-foreground ring-1 ring-border transition-colors hover:bg-white/5"
                >
                  Start a Project
                </Link>
              </div>
            </div>
            <div className="relative hidden lg:block">
              <img
                src={heroImage}
                alt="Abstract technical schematic of glowing circuits and machined components"
                width={1024}
                height={1024}
                className="h-[480px] w-[480px] rounded-lg object-cover ring-1 ring-border"
              />
            </div>
          </div>

          <div className="mt-16 grid gap-6 border-t border-hairline pt-8 sm:grid-cols-3">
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


      <section className="border-y border-hairline bg-surface/30 py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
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
          </div>

          <dl className="mt-14 grid gap-8 border-t border-hairline pt-10 sm:grid-cols-4">
            {[
              { value: "3", label: "Products in the line" },
              { value: "6", label: "Service capabilities" },
              { value: "100%", label: "Deployments with training" },
              { value: "24/7", label: "Support after launch" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="font-display text-3xl font-semibold tracking-tight text-primary">{stat.value}</dt>
                <dd className="mt-2 text-sm text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>


      <ProductRail />

      <section className="border-t border-hairline py-24">
        <div className="mx-auto mb-16 max-w-7xl px-6 lg:px-8">
          <h2 className="text-center font-display text-3xl font-medium text-foreground">What We Do</h2>
        </div>
        <div className="no-scrollbar rail-gutter flex snap-x snap-mandatory gap-6 overflow-x-auto pb-4">
          {services.map((service) => (
            <div
              key={service.title}
              className="w-[300px] shrink-0 snap-start rounded-md bg-surface p-8 ring-1 ring-border transition-all duration-300 hover:-translate-y-1 hover:ring-primary/40 sm:w-[340px]"
            >
              <div className="mb-6 flex size-10 items-center justify-center rounded bg-primary/10 text-primary">
                <span className={service.glyph} />
              </div>
              <h3 className="font-medium text-foreground">{service.title}</h3>
              <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">{service.short}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="relative bg-surface py-24">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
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
              className="rounded-sm bg-primary px-8 py-4 text-sm font-medium text-primary-foreground ring-1 ring-primary transition-colors hover:bg-primary/90"
            >
              Start a Project
            </Link>
            <Link
              to="/contact"
              className="rounded-sm px-8 py-4 text-sm font-medium text-foreground ring-1 ring-border transition-colors hover:bg-white/5"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
