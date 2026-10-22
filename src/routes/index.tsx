import { createFileRoute, Link } from "@tanstack/react-router";
import heroImage from "@/assets/hero-devices.jpg";
import { ProductRail } from "@/components/site/ProductRail";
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
      <section className="relative overflow-hidden bg-gradient-to-br from-surface-alt via-surface to-surface pb-14 pt-12 lg:pb-16 lg:pt-14">
        <div className="relative mx-auto max-w-7xl px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.95fr)] lg:items-center lg:gap-10">
            <div>
              <span
                style={{ "--enter-delay": "0ms" } as React.CSSProperties}
                className="enter-up inline-flex items-center gap-2.5 rounded-full bg-primary-light px-5 py-1.5 text-sm font-medium text-primary"
              >
                Build <span className="size-1 rounded-full bg-primary" aria-hidden="true" /> Automate{" "}
                <span className="size-1 rounded-full bg-primary" aria-hidden="true" /> Grow
              </span>
              <h1
                style={{ "--enter-delay": "90ms" } as React.CSSProperties}
                className="enter-up mt-5 text-balance font-display text-[2.4rem] font-bold leading-[1.12] tracking-tight text-ink sm:text-5xl lg:text-[3.4rem]"
              >
                Modern Software Solutions for a{" "}
                <span className="text-primary">Smarter</span>{" "}
                <span className="bg-gradient-to-r from-secondary-accent to-cyan bg-clip-text text-transparent">
                  Tomorrow
                </span>
              </h1>
              <p
                style={{ "--enter-delay": "180ms" } as React.CSSProperties}
                className="enter-up mt-5 max-w-[50ch] text-pretty text-base leading-7 text-muted-foreground sm:text-lg"
              >
                We help businesses build, automate and scale with innovative software, AI solutions
                and digital products that deliver real results.
              </p>
              <div
                style={{ "--enter-delay": "270ms" } as React.CSSProperties}
                className="enter-up mt-8 flex flex-wrap items-center gap-3 sm:gap-4"
              >
                <Link
                  to="/contact"
                  className="btn-cta group inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-7 text-sm font-semibold text-primary-foreground hover:bg-primary-hover"
                >
                  Get Started
                  <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1">→</span>
                </Link>
                <Link
                  to="/services"
                  className="btn-motion inline-flex min-h-12 items-center rounded-xl border border-primary/50 bg-surface px-7 text-sm font-medium text-primary hover:border-primary hover:bg-primary-light"
                >
                  Our Services
                </Link>
              </div>
              <div
                style={{ "--enter-delay": "360ms" } as React.CSSProperties}
                className="enter-up mt-10 grid gap-5 sm:grid-cols-3 sm:gap-0"
              >
                {[
                  { i: "</>", t: "Custom Software", d: "Built for your unique needs" },
                  { i: "ϟ", t: "AI & Automation", d: "Work smarter, not harder" },
                  { i: "◈", t: "Reliable Support", d: "We're with you always" },
                ].map((f) => (
                  <div key={f.t} className="flex items-center gap-3 sm:border-l sm:border-border sm:px-4 sm:first:border-l-0 sm:first:pl-0">
                    <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-primary-light text-sm font-semibold text-primary" aria-hidden="true">
                      {f.i}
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
              className="enter-soft relative"
            >
              <img
                src={heroImage}
                alt="Laptop running code beside a phone showing a Privorn analytics app"
                width={1280}
                height={960}
                className="h-auto w-full rounded-3xl object-cover"
              />
              <div className="absolute right-[6%] top-[4%] hidden max-w-[13rem] items-start gap-3 rounded-xl bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(31_41_55_/_35%)] sm:flex">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-primary text-sm text-primary-foreground" aria-hidden="true">✦</span>
                <span>
                  <span className="block text-sm font-medium text-ink">Smarter Systems</span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">Automate your workflow and save time.</span>
                </span>
              </div>
              <div className="absolute bottom-[6%] left-[2%] hidden max-w-[13rem] items-start gap-3 rounded-xl bg-surface p-4 shadow-[0_18px_40px_-24px_rgb(31_41_55_/_35%)] sm:flex">
                <span className="grid size-9 shrink-0 place-items-center rounded-lg bg-accent text-sm text-secondary-accent" aria-hidden="true">↗</span>
                <span>
                  <span className="block text-sm font-medium text-ink">Real Results</span>
                  <span className="mt-0.5 block text-xs leading-5 text-muted-foreground">Technology that drives your business forward.</span>
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="bg-surface-alt py-16 lg:py-20">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <Reveal className="mx-auto max-w-2xl text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Our Services</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-ink lg:text-4xl">What We Do</h2>
            <p className="mx-auto mt-4 max-w-[52ch] text-sm leading-6 text-muted-foreground">
              From custom software to AI automation, we deliver modern solutions that help your
              business work better, faster and smarter.
            </p>
          </Reveal>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { i: "</>", c: "bg-primary-light text-primary", t: "Custom Software Development", d: "Scalable and secure software solutions built around your business goals." },
              { i: "◎", c: "bg-accent text-secondary-accent", t: "AI Solutions & Automation", d: "Leverage the power of AI and automation to improve efficiency and unlock new opportunities." },
              { i: "▭", c: "bg-primary-light text-primary", t: "Website Design & Development", d: "Modern, responsive websites that look great and perform even better." },
              { i: "∞", c: "bg-accent text-secondary-accent", t: "Business Systems & Integrations", d: "Connect your tools and systems for seamless operations and better insights." },
            ].map((s, i) => (
              <Reveal key={s.t} delay={i * 70} className="lift-card flex flex-col rounded-xl border border-border bg-surface p-6">
                <span className={`grid size-11 place-items-center rounded-lg text-base font-semibold ${s.c}`} aria-hidden="true">{s.i}</span>
                <h3 className="mt-5 font-display text-lg font-semibold leading-snug text-ink">{s.t}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-muted-foreground">{s.d}</p>
                <Link to="/services" className="group mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-primary-hover">
                  Learn More <span aria-hidden="true" className="transition-transform group-hover:translate-x-1">→</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="border-b border-hairline bg-surface py-12">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 lg:grid-cols-[1fr_2fr] lg:items-center lg:px-8">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-primary">Why Privorn</p>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-ink">Your Vision, Our Technology</h2>
          </Reveal>
          <div className="grid gap-6 sm:grid-cols-3">
            {[
              { i: "☺", t: "Experienced Team", d: "Skilled professionals with real-world experience." },
              { i: "◈", t: "Client Focused", d: "Your success is our priority." },
              { i: "✦", t: "Innovative Solutions", d: "Future-ready technology for lasting impact." },
            ].map((w, i) => (
              <Reveal key={w.t} delay={i * 70} className="flex items-start gap-3">
                <span className={`grid size-12 shrink-0 place-items-center rounded-full ${i === 1 ? "bg-accent text-secondary-accent" : "bg-primary-light text-primary"}`} aria-hidden="true">{w.i}</span>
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
                  className="rounded-lg border border-primary/10 bg-surface p-7 shadow-[0_18px_44px_-42px_rgb(126_87_194_/_22%)]"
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
