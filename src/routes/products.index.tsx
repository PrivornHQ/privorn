import { createFileRoute } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";

export const Route = createFileRoute("/products/")({
  head: () => ({
    meta: [
      { title: "Privorn" },
      {
        name: "description",
        content: "Explore Privorn's software products: PrivoPOS, PrivoSchool and PrivoPharm.",
      },
      { property: "og:title", content: "Privorn Products" },
      {
        property: "og:description",
        content: "Software products built in-house and proven in production.",
      },
    ],
  }),
  component: ProductsIndex,
});

function ProductsIndex() {
  return (
    <>
      <section className="border-b border-hairline py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <p className="font-display text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">
            Our products
          </p>
          <h1 className="mt-5 max-w-[18ch] text-balance font-display text-4xl font-semibold tracking-tight text-foreground lg:text-6xl">
            Built in-house, proven in the field.
          </h1>
          <p className="mt-6 max-w-[52ch] text-pretty text-lg leading-relaxed text-muted-foreground">
            Three systems we design, ship and support — each one intended to become part of daily
            operations, not a short-lived project.
          </p>
        </div>
      </section>

      <section className="light-section bg-primary-soft py-16 lg:py-20">
        <div className="mx-auto grid max-w-7xl gap-6 px-6 lg:grid-cols-2 lg:px-8">
          {products.map((product, i) => (
            <Reveal
              key={product.slug}
              delay={i * 90}
              className={i === 0 ? "lg:col-span-2" : undefined}
            >
              <ProductCard product={product} index={i} heading="h2" featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </section>
    </>
  );
}
