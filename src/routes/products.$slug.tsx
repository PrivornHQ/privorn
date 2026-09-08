import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { getProduct } from "@/lib/products";

export const Route = createFileRoute("/products/$slug")({
  loader: ({ params }) => {
    const product = getProduct(params.slug);
    if (!product) throw notFound();
    return { product };
  },
  head: ({ params, loaderData }) => {
    if (!loaderData) {
      return { meta: [{ title: "Product not found — Privorn" }, { name: "robots", content: "noindex" }] };
    }
    const { product } = loaderData;
    const url = `https://privorn.lovable.app/products/${params.slug}`;
    return {
      meta: [
        { title: `${product.name} — Privorn` },
        { name: "description", content: product.short },
        { property: "og:title", content: `${product.name} — Privorn` },
        { property: "og:description", content: product.short },
        { property: "og:type", content: "product" },
        { property: "og:url", content: url },
      ],
      links: [{ rel: "canonical", href: url }],
      scripts: [
        {
          type: "application/ld+json",
          children: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "Product",
            name: product.name,
            description: product.short,
            url,
            brand: { "@type": "Brand", name: "Privorn" },
          }),
        },
      ],
    };
  },

  component: ProductPage,
});

function ProductPage() {
  const { product } = Route.useLoaderData();

  return (
    <>
      <section className="relative overflow-hidden border-b border-hairline py-14 lg:py-20">
        <div className="pointer-events-none absolute inset-0 grid-field" aria-hidden="true" />
        <div className="relative mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2 lg:items-center lg:px-8">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-3.5 py-1.5 text-[11px] font-medium uppercase tracking-[0.18em] text-accent ring-1 ring-accent/30">
              <span className="size-1.5 rounded-full bg-accent" />
              {product.status}
            </span>

            <h1 className="mt-6 text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
              {product.name}
            </h1>
            <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">
              {product.tagline}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/contact"
                className="inline-flex rounded-sm bg-foreground px-6 py-3 text-sm font-medium text-background ring-1 ring-foreground transition-colors hover:bg-foreground/90 hover:ring-foreground/90"
              >
                Request a Demo
              </Link>
              <Link
                to="/contact"
                className="inline-flex rounded-sm bg-surface px-6 py-3 text-sm font-medium text-primary ring-1 ring-primary transition-colors hover:bg-primary/10"
              >
                Contact Us
              </Link>
            </div>
          </div>
          <img
            src={product.image}
            alt={`${product.name} interface`}
            width={800}
            height={512}
            className="w-full rounded-lg object-cover ring-1 ring-border"
          />
        </div>
      </section>

      <section className="light-section border-b border-hairline bg-surface/30 py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-sm font-medium uppercase tracking-widest text-primary">Overview</h2>
          <p className="mt-6 max-w-[70ch] text-pretty text-xl leading-snug text-foreground">{product.overview}</p>
        </div>
      </section>

      <section className="light-section py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Key features</h2>
          <div className="mt-12 grid gap-px bg-hairline sm:grid-cols-2 lg:grid-cols-3">
            {product.features.map((feature) => (
              <div key={feature.title} className="bg-background p-10">
                <div className="mb-6 flex size-8 items-center justify-center rounded bg-accent/15 text-accent">
                  <span className="size-4 border-2 border-current rounded-sm" />
                </div>
                <h3 className="font-medium text-foreground">{feature.title}</h3>
                <p className="mt-4 text-pretty text-sm leading-relaxed text-muted-foreground">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="light-section border-y border-hairline bg-surface/30 py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Screenshots</h2>
          <div className="mt-12 grid gap-6 sm:grid-cols-3">
            {product.screenshots.map((label) => (
              <div
                key={label}
                className="grid aspect-[4/3] place-items-center rounded-lg bg-surface ring-1 ring-hairline"
              >
                <span className="text-[10px] font-medium uppercase tracking-[0.15em] text-muted-foreground">{label}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <h2 className="font-display text-3xl font-medium text-foreground">Who it's for</h2>
          <div className="mt-12 grid gap-10 sm:grid-cols-3">
            {product.audience.map((item) => (
              <div key={item.title}>
                <h3 className="font-medium text-foreground">{item.title}</h3>
                <p className="mt-3 text-pretty text-sm leading-relaxed text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="light-section bg-surface py-16">
        <div className="mx-auto max-w-7xl px-6 text-center lg:px-8">
          <h2 className="font-display text-4xl font-semibold tracking-tight text-foreground">
            Get started with {product.name}.
          </h2>
          <p className="mx-auto mt-6 max-w-[48ch] text-pretty text-lg text-muted-foreground">
            Book a walkthrough with our team and see how {product.name} fits your organization.
          </p>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="rounded-sm bg-foreground px-8 py-4 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Request a Demo
            </Link>
            <Link
              to="/products"
              className="rounded-sm bg-surface px-8 py-4 text-sm font-medium text-primary ring-1 ring-primary transition-colors hover:bg-primary/10"
            >
              All Products
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}
