import { Link } from "@tanstack/react-router";
import { ArrowUpRight } from "lucide-react";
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
        "group block h-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4",
        className,
      )}
    >
      <article className="flex h-full flex-col rounded-md border border-primary/15 bg-surface p-5 transition-[border-color,box-shadow,transform] duration-300 group-hover:-translate-y-0.5 group-hover:border-primary/35 group-hover:shadow-[0_18px_36px_-30px_rgb(126_87_194_/_35%)]">
        <div className="flex items-start justify-between gap-3">
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-primary">
            {product.category}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1.5 text-[10px] font-medium uppercase tracking-[0.08em] text-muted-foreground">
            <span
              className={cn(
                "size-1.5 rounded-full",
                live ? "bg-primary" : "bg-muted-foreground/45",
              )}
              aria-hidden="true"
            />
            {product.status}
          </span>
        </div>

        <Heading className="mt-4 font-display text-xl font-semibold tracking-tight text-foreground">
          {product.name}
        </Heading>
        <p className="mt-2 text-sm leading-6 text-muted-foreground">{product.short}</p>

        <div className="mt-auto pt-5">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-primary transition-colors group-hover:text-primary-deep">
            Learn more
            <ArrowUpRight
              className="size-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
