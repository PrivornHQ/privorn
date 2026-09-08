import { Link } from "@tanstack/react-router";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";

export function ProductRail() {
  return (
    <section className="light-section border-y border-hairline bg-background py-20">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-12 flex flex-col gap-6 border-b border-hairline pb-10 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-display text-sm font-medium uppercase tracking-[0.22em] text-muted-foreground">The suite</p>
            <h2 className="mt-3 font-display text-3xl font-medium tracking-tight text-foreground lg:text-4xl">
              Software we build and stand behind.
            </h2>
          </div>
          <Link
            to="/products"
            className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground transition-colors hover:text-primary"
          >
            View all products <span aria-hidden="true">→</span>
          </Link>
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 90}>
              <ProductCard product={product} index={i} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
