import { Link } from "@tanstack/react-router";
import { ArrowRight } from "lucide-react";
import { products } from "@/lib/products";
import { ProductCard } from "@/components/site/ProductCard";
import { Reveal } from "@/components/site/Reveal";

export function ProductRail() {
  return (
    <section
      id="products"
      className="light-section scroll-mt-16 border-y border-primary/10 bg-primary-soft py-20 sm:py-24 lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-10 grid gap-7 border-b border-primary/10 pb-10 sm:mb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:pb-12">
          <div className="max-w-[52rem]">
            <p className="font-display text-xs font-semibold uppercase tracking-[0.2em] text-primary">
              The suite
            </p>
            <h2 className="mt-4 max-w-[19ch] font-display text-3xl font-medium tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
              Software we build and stand behind.
            </h2>
            <p className="mt-4 max-w-[58ch] text-sm leading-6 text-muted-foreground sm:text-base sm:leading-7">
              Purpose-built systems for the daily work of retailers, schools, and pharmacies.
            </p>
          </div>
          <Link
            to="/products"
            className="group inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
          >
            View all products
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid gap-6 lg:grid-cols-2">
          {products.map((product, i) => (
            <Reveal
              key={product.slug}
              delay={i * 90}
              className={i === 0 ? "lg:col-span-2" : undefined}
            >
              <ProductCard product={product} index={i} featured={i === 0} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
