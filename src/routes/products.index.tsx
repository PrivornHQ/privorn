import { createFileRoute, Link } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Products — Privorn Software Suite" },
      {
        name: "description",
        content:
          "Explore Privorn's software products: PrivoPOS, PrivoSchool and PrivoPharm.",
      },
      { property: "og:title", content: "Privorn Products" },
      { property: "og:description", content: "Software products built in-house and proven in production." },
    ],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  return (
    <>
      <section className="border-b border-hairline py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="font-display text-sm font-medium uppercase tracking-widest text-primary">Our Products</p>
          <h1 className="mt-6 max-w-[20ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Built in-house, proven in the field.
          </h1>

        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 sm:grid-cols-2 lg:grid-cols-3 lg:px-8">
          {products.map((product, i) => (
            <Reveal
              key={product.slug}
              delay={i * 90}
              as="article"
              className="lift-card group rounded-lg bg-surface p-6 ring-1 ring-hairline"
            >
              <div className="relative mb-6 overflow-hidden rounded-md">
                <img
                  src={product.image}
                  alt={`${product.name} interface preview`}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="aspect-[16/10] w-full rounded-md object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-background/85 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-primary ring-1 ring-primary/30 backdrop-blur">
                  {product.status}
                </span>
              </div>

              <h2 className="text-lg font-medium text-foreground">{product.name}</h2>
              <p className="mt-2 text-sm text-muted-foreground">{product.short}</p>
              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="mt-6 inline-block text-xs font-semibold uppercase tracking-widest text-primary transition-colors hover:text-foreground"
              >
                Explore
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
