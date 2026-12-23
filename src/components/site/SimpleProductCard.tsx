import { Link } from "@tanstack/react-router";
import { ArrowUpRight, Check } from "lucide-react";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type SimpleProductCardProps = {
  product: Product;
  heading?: "h2" | "h3";
  className?: string;
};

export function SimpleProductCard({ product, heading = "h3", className }: SimpleProductCardProps) {
  const Heading = heading;
  const live = product.status === "Available Now";

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      aria-label={`Learn more about ${product.name}`}
      className={cn(
        "group block h-full rounded-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4",
        className,
      )}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-lg border border-primary/15 bg-surface transition-[transform,border-color,box-shadow] duration-300 group-hover:-translate-y-1 group-hover:border-primary/35 group-hover:shadow-[0_24px_50px_-38px_rgb(126_87_194_/_28%)]">
        <div className="relative aspect-[16/10] overflow-hidden bg-primary-light">
          {product.image ? (
            <img
              src={product.image}
              alt=""
              width={800}
              height={500}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
            />
          ) : (
            <div className="grid h-full place-items-center bg-[linear-gradient(145deg,var(--primary-soft),var(--background))] px-6 text-center">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-primary">
                  Privorn
                </p>
                <p className="mt-3 font-display text-2xl font-semibold tracking-tight text-foreground">
                  {product.status}
                </p>
              </div>
            </div>
          )}
          <span className="absolute left-4 top-4 rounded-sm bg-surface/95 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-primary-deep backdrop-blur-sm">
            {product.category}
          </span>
        </div>

        <div className="flex flex-1 flex-col p-6 sm:p-7">
          <div className="flex items-start justify-between gap-3">
            <Heading className="font-display text-2xl font-semibold tracking-tight text-foreground">
              {product.name}
            </Heading>
            <span className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.1em] text-muted-foreground">
              <span
                className={cn(
                  "size-1.5 rounded-full",
                  live ? "bg-primary" : "bg-muted-foreground/50",
                )}
                aria-hidden="true"
              />
              {product.status}
            </span>
          </div>

          <p className="mt-3 text-pretty text-sm leading-6 text-muted-foreground">
            {product.short}
          </p>

          <ul
            className="mt-6 space-y-2.5 border-t border-primary/10 pt-5"
            aria-label={`${product.name} key features`}
          >
            {product.features.slice(0, 3).map((feature) => (
              <li
                key={feature.title}
                className="flex items-center gap-3 text-sm text-foreground/85"
              >
                <span className="grid size-4 shrink-0 place-items-center rounded-full bg-primary-light text-primary">
                  <Check className="size-2.5" strokeWidth={2.5} aria-hidden="true" />
                </span>
                <span>{feature.title}</span>
              </li>
            ))}
          </ul>

          <div className="mt-auto pt-7">
            <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors group-hover:text-primary-deep">
              Learn more
              <ArrowUpRight
                className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </span>
          </div>
        </div>
      </article>
    </Link>
  );
}
