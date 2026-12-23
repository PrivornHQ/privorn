import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
import { products } from "@/lib/products";
import { SimpleProductCard } from "@/components/site/SimpleProductCard";
import { Reveal } from "@/components/site/Reveal";

export function ProductRail() {
  return (
    <section
      id="products"
      className="light-section scroll-mt-16 border-y border-primary/10 bg-primary-soft py-14 sm:py-18 lg:py-20"
    >
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <Reveal className="mb-12 grid gap-7 border-b border-primary/15 pb-10 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
          <div className="max-w-[52rem]">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-primary">
              The suite
            </p>
            <h2 className="mt-4 max-w-[18ch] font-display text-3xl font-bold tracking-tight text-foreground sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
              Software we build and <span className="text-primary">stand behind.</span>
            </h2>
            <p className="mt-4 max-w-[54ch] text-pretty text-sm leading-7 text-muted-foreground sm:text-base">
              Purpose-built systems for the daily work of retailers, schools, and pharmacies.
            </p>
          </div>
          <Link
            to="/products"
            className="group inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary"
          >
            View all products
            <ArrowUpRight
              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </Link>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {products.map((product, i) => (
            <Reveal key={product.slug} delay={i * 90} className="h-full">
              <SimpleProductCard product={product} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
