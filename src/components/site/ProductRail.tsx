import { Link } from "@tanstack/react-router";
import { useRef } from "react";
import { products } from "@/lib/products";

export function ProductRail() {
  const railRef = useRef<HTMLDivElement>(null);

  const scrollBy = (dir: 1 | -1) => {
    const el = railRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * (el.clientWidth * 0.8), behavior: "smooth" });
  };

  return (
    <section className="light-section overflow-hidden py-16">
      <div className="mx-auto max-w-7xl px-6 lg:px-8">
        <div className="mb-8 flex items-center justify-between gap-6">
          <h2 className="font-display text-3xl font-medium text-foreground">Our Products</h2>
          <div className="flex gap-2">
            <button
              type="button"
              aria-label="Previous products"
              onClick={() => scrollBy(-1)}
              className="btn-motion flex size-10 items-center justify-center rounded-full text-muted-foreground ring-1 ring-border hover:text-foreground hover:ring-input"
            >
              &larr;
            </button>
            <button
              type="button"
              aria-label="Next products"
              onClick={() => scrollBy(1)}
              className="btn-motion flex size-10 items-center justify-center rounded-full text-muted-foreground ring-1 ring-border hover:text-foreground hover:ring-input"
            >
              &rarr;
            </button>
          </div>
        </div>
      </div>

      <div className="relative">
        <div ref={railRef} className="no-scrollbar scroll-smooth-x rail-gutter flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2">
          {products.map((product) => (
            <article
              key={product.slug}
              className="lift-card group flex w-[300px] shrink-0 snap-start flex-col rounded-lg border border-border bg-surface p-5 sm:w-[330px]"
            >
              <div className="relative mb-5 overflow-hidden rounded-md bg-surface-alt ring-1 ring-border">
                <img
                  src={product.image}
                  alt={`${product.name} interface preview`}
                  loading="lazy"
                  width={800}
                  height={512}
                  className="aspect-[16/10] w-full rounded-md object-cover outline-1 -outline-offset-1 outline-white/5 transition-transform duration-500 group-hover:scale-[1.03]"
                />
                <span className="absolute left-3 top-3 rounded-full bg-surface/90 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.14em] text-muted-foreground ring-1 ring-border backdrop-blur">
                  {product.status}
                </span>
              </div>
              <h3 className="text-lg font-semibold tracking-tight text-foreground">{product.name}</h3>
              <p className="mt-2 max-w-[40ch] text-sm text-muted-foreground">{product.short}</p>
              <Link
                to="/products/$slug"
                params={{ slug: product.slug }}
                className="mt-6 inline-flex items-center gap-1.5 border-t border-border pt-4 text-xs font-semibold uppercase tracking-widest text-primary transition-all group-hover:gap-3 hover:text-primary-hover"
              >
                Explore <span aria-hidden="true">→</span>
              </Link>
            </article>

          ))}
        </div>
      </div>
    </section>
  );
}
