import { createFileRoute, Link } from "@tanstack/react-router";
import {
  ArrowRight,
  ArrowUpRight,
  BrainCircuit,
  Code2,
  PanelsTopLeft,
  ShieldCheck,
  Workflow,
} from "lucide-react";
import heroImage from "@/assets/hero-devices.jpg";
import { ProductRail } from "@/components/site/ProductRail";
import { WorkRail } from "@/components/site/WorkRail";
import { Reveal } from "@/components/site/Reveal";
import { SITE_SOCIAL_IMAGE_URL, SITE_URL } from "@/lib/site";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Privorn - Modern Software Solutions for a Smarter Tomorrow" },
      {
        name: "description",
        content:
          "Privorn builds custom software, web applications, AI solutions and business automation, alongside its own software products, for organizations that want to operate smarter.",
      },
      {
        property: "og:title",
        content: "Privorn - Modern Software Solutions for a Smarter Tomorrow",
      },
      {
        property: "og:description",
        content:
          "Custom software, web development, AI solutions and business automation from Privorn.",
      },
      { property: "og:url", content: `${SITE_URL}/` },
      { property: "og:image", content: SITE_SOCIAL_IMAGE_URL },
      {
        name: "twitter:title",
        content: "Privorn - Modern Software Solutions for a Smarter Tomorrow",
      },
      {
        name: "twitter:description",
        content:
          "Custom software, web development, AI solutions and business automation from Privorn.",
      },
      { name: "twitter:image", content: SITE_SOCIAL_IMAGE_URL },
    ],
    links: [{ rel: "canonical", href: `${SITE_URL}/` }],
  }),
  component: Home,
});

function Home() {
  return (
    <>
      <section className="relative overflow-hidden bg-gradient-to-br from-surface-alt via-surface to-surface pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pt-10 lg:pb-20">
        <div
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_72%_42%,rgb(49_197_217_/_10%),transparent_38%)]"
          aria-hidden="true"
        />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-12">
            <div className="min-w-0">
              <span
                style={{ "--enter-delay": "0ms" } as React.CSSProperties}
                className="enter-up inline-flex items-center gap-2.5 rounded-full bg-primary-light px-4 py-1.5 text-xs font-semibold text-primary sm:px-5 sm:text-sm"
              >
                Build <span className="size-1 rounded-full bg-primary" aria-hidden="true" />{" "}
                Automate <span className="size-1 rounded-full bg-primary" aria-hidden="true" /> Grow
              </span>
              <h1
                style={{ "--enter-delay": "90ms" } as React.CSSProperties}
                className="enter-up mt-5 text-balance font-display text-[2.15rem] font-bold leading-[1.12] tracking-tight text-ink min-[390px]:text-[2.4rem] sm:text-5xl lg:text-[3.4rem]"
              >
                Modern Software Solutions for a <span className="text-primary">Smarter</span>{" "}
                <span
                  className="bg-clip-text text-transparent"
                  style={{
                    backgroundImage:
                      "linear-gradient(90deg, var(--secondary-accent), color-mix(in srgb, var(--cyan) 60%, var(--ink)))",
                  }}
                >
                  Tomorrow
                </span>
              </h1>
              <p
                style={{ "--enter-delay": "180ms" } as React.CSSProperties}
                className="enter-up mt-5 max-w-[50ch] text-pretty text-base leading-7 text-muted-foreground sm:text-lg"
              >
                We help businesses and organizations solve practical problems through custom
                software, automation and digital products built around the way they work.
              </p>
              <div
                style={{ "--enter-delay": "270ms" } as React.CSSProperties}
                className="enter-up mt-8 flex flex-col items-stretch gap-3 min-[390px]:flex-row min-[390px]:flex-wrap min-[390px]:items-center sm:gap-4"
              >
                <Link
                  to="/contact"
                  className="btn-cta group inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  Get Started
                  <span
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1"
                  >
                    →
                  </span>
                </Link>
                <a
                  href="#services"
                  className="btn-motion inline-flex min-h-12 items-center justify-center rounded-xl border border-primary/50 bg-surface px-7 text-sm font-medium text-primary hover:border-primary hover:bg-primary-light focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  Our Services
                </a>
              </div>
              <div
                style={{ "--enter-delay": "360ms" } as React.CSSProperties}
                className="enter-up mt-10 grid gap-5 sm:grid-cols-3 sm:gap-0"
              >
                {[
                  { Icon: Code2, t: "Custom Software", d: "Built around your needs" },
                  { Icon: Workflow, t: "AI & Automation", d: "Simplify everyday work" },
                  { Icon: ShieldCheck, t: "Ongoing Support", d: "Support beyond launch" },
                ].map((f) => (
                  <div
                    key={f.t}
                    className="flex items-center gap-3 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 sm:first:pl-0"
                  >
                    <span
                      className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-light text-primary"
                      aria-hidden="true"
                    >
                      <f.Icon className="size-5" strokeWidth={1.8} />
                    </span>
                    <span>
                      <span className="block text-sm font-medium text-ink">{f.t}</span>
                      <span className="block text-xs text-muted-foreground">{f.d}</span>
                    </span>
                  </div>
                ))}
              </div>
            </div>
            <div
              style={{ "--enter-delay": "260ms" } as React.CSSProperties}
              className="enter-soft relative mx-auto w-full max-w-[36rem] lg:max-w-none"
            >
              <img
                src={heroImage}
                alt="Laptop and smartphone displaying software and analytics interfaces"
                width={1280}
                height={960}
                className="h-auto w-full rounded-2xl object-cover sm:rounded-3xl"
              />
              <div className="absolute right-[3%] top-[5%] hidden max-w-[13rem] items-start gap-3 rounded-xl border border-border/70 bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(31_41_55_/_35%)] sm:flex">
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary-light text-primary"
                  aria-hidden="true"
                >
                  <BrainCircuit className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink">Smarter Systems</span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                    Automate your workflow and save time.
                  </span>
                </span>
              </div>
              <div className="absolute bottom-[6%] left-[2%] hidden max-w-[13rem] items-start gap-3 rounded-xl border border-border/70 bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(31_41_55_/_35%)] sm:flex">
                <span
                  className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-secondary-accent"
                  aria-hidden="true"
                >
                  <ArrowRight className="size-5" />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink">Real Results</span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">
                    Technology that drives your business forward.
                  </span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="services" className="scroll-mt-20 bg-surface-alt py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Our Services
            </p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">
              What We Do
            </h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-6 text-muted-foreground">
              Practical software and digital services that help organizations work with greater
              clarity and confidence.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                Icon: Code2,
                title: "Custom Software Development",
                description:
                  "Web-based business systems and internal tools designed around your operation.",
                slug: "custom-software-development",
              },
              {
                Icon: BrainCircuit,
                title: "AI & Business Automation",
                description: "Useful AI assistants and automated workflows for repetitive work.",
                slug: "ai-and-chatbots",
              },
              {
                Icon: PanelsTopLeft,
                title: "Websites & Web Applications",
                description: "Fast, accessible websites, customer portals and dashboards.",
                slug: "websites-and-web-applications",
              },
              {
                Icon: Workflow,
                title: "Integration & Technology Consulting",
                description:
                  "Connected tools and practical technical guidance for your next steps.",
                slug: "technology-consulting",
              },
            ].map((s, i) => (
              <Reveal
                key={s.title}
                delay={i * 70}
                className="lift-card flex h-full flex-col rounded-xl border border-border bg-surface p-6"
              >
                <span
                  className={`grid size-11 place-items-center rounded-lg ${i % 2 === 0 ? "bg-primary-light text-primary" : "bg-accent text-secondary-accent"}`}
                  aria-hidden="true"
                >
                  <s.Icon className="size-5" strokeWidth={1.8} />
                </span>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">
                  {s.title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">
                  {s.description}
                </p>
                <Link
                  to="/services"
                  hash={s.slug}
                  className="group mt-5 inline-flex min-h-11 items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
                >
                  Learn more{" "}
                  <ArrowRight
                    className="size-4 transition-transform group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface py-14 sm:py-16">
        <div className="mx-auto grid max-w-7xl gap-8 px-5 sm:px-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">
              Why Privorn
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">
              Your Vision, Our Technology
            </h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              {
                Icon: Code2,
                t: "Product Experience",
                d: "We develop our own products and understand what it takes to support software beyond launch.",
              },
              {
                Icon: ShieldCheck,
                t: "Engineering Discipline",
                d: "Clear requirements and maintainable systems designed for long-term use.",
              },
              {
                Icon: Workflow,
                t: "Practical Solutions",
                d: "Technology choices follow your operation and goals rather than trends.",
              },
            ].map((w, i) => (
              <Reveal key={w.t} delay={i * 70} className="flex items-start gap-3">
                <span
                  className={`grid size-12 shrink-0 place-items-center rounded-full ${i === 1 ? "bg-accent text-secondary-accent" : "bg-primary-light text-primary"}`}
                  aria-hidden="true"
                >
                  <w.Icon className="size-5" strokeWidth={1.8} />
                </span>
                <span>
                  <span className="block text-sm font-medium text-ink">{w.t}</span>
                  <span className="mt-1 block text-xs leading-5 text-muted-foreground">{w.d}</span>
                </span>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ProductRail />

      <WorkRail />

      <section className="light-section border-b border-hairline bg-surface py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                About Privorn
              </p>
              <h2 className="mt-4 max-w-[14ch] font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
                A studio for software that <span className="text-primary">has to last.</span>
              </h2>
            </div>
            <div>
              <p className="max-w-[46ch] text-pretty text-base leading-8 text-muted-foreground sm:text-lg">
                We develop our own products while engineering custom solutions around how each
                organization actually operates — not how a template assumes it should.
              </p>
              <Link
                to="/about"
                className="group mt-7 inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary"
              >
                More about us
                <ArrowUpRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </Reveal>

          <dl className="mt-14 grid grid-cols-2 gap-px border border-hairline bg-hairline sm:grid-cols-4">
            {[
              { value: "03", label: "Products in the line" },
              { value: "06", label: "Service capabilities" },
              { value: "100%", label: "Deployments with training" },
              { value: "24/7", label: "Support after launch" },
            ].map((stat, i) => (
              <Reveal key={stat.label} delay={i * 80} className="bg-surface p-6 sm:p-7">
                <dt className="font-display text-3xl font-semibold tracking-tight text-primary sm:text-4xl">
                  {stat.value}
                </dt>
                <dd className="mt-2 text-xs leading-5 text-muted-foreground">{stat.label}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </section>

      <section className="light-section border-t border-primary/10 bg-primary-soft py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="grid gap-6 border-b border-primary/15 pb-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-end">
            <div>
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
                How we work
              </p>
              <h2 className="mt-4 max-w-[16ch] font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.6rem] lg:leading-[1.1]">
                A clear path from first conversation to useful software.
              </h2>
            </div>
            <p className="max-w-[42ch] text-pretty text-sm leading-7 text-muted-foreground lg:justify-self-end">
              Four steps, visible at every stage, with no surprises along the way.
            </p>
          </Reveal>
          <div className="grid gap-px bg-primary/15 sm:grid-cols-2 lg:grid-cols-4">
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
              <Reveal key={step.n} delay={i * 70} className="bg-primary-soft p-6 sm:p-8">
                <span className="font-display text-xs font-semibold tracking-[0.18em] text-primary">
                  {step.n}
                </span>
                <h3 className="mt-8 font-display text-lg font-semibold text-foreground">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-7 text-muted-foreground">{step.body}</p>
              </Reveal>
            ))}
          </div>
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
            "radial-gradient(circle at 78% 18%, rgb(49 197 217 / 22%), transparent 30%), linear-gradient(120deg, var(--primary-deep) 0%, var(--primary) 60%, var(--secondary-accent) 100%)",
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
