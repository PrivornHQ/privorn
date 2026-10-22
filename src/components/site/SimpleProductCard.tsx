import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  Check,
  GraduationCap,
  LayoutDashboard,
  Pill,
  ShoppingCart,
  type LucideIcon,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type SimpleProductCardProps = {
  product: Product;
  heading?: "h2" | "h3";
  className?: string;
};

const productIcons: Record<string, LucideIcon> = {
  pos: ShoppingCart,
  "school-management": GraduationCap,
  "pharmacy-management": Pill,
};

export function SimpleProductCard({ product, heading = "h3", className }: SimpleProductCardProps) {
  const Heading = heading;
  const ProductIcon = productIcons[product.slug] ?? LayoutDashboard;

  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      aria-label={`Learn more about ${product.name}`}
      className={cn(
        "group/card block h-full rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4",
        className,
      )}
    >
      <article className="flex h-full flex-col overflow-hidden rounded-md border border-primary/15 bg-surface p-7 shadow-[0_18px_44px_-40px_rgb(126_87_194_/_24%)] transition-[transform,border-color,box-shadow] duration-300 group-hover/card:-translate-y-1 group-hover/card:border-primary/30 group-hover/card:shadow-[0_24px_50px_-38px_rgb(126_87_194_/_28%)] sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-md bg-primary-light text-primary ring-1 ring-primary/10">
            <ProductIcon className="size-5" strokeWidth={1.8} aria-hidden="true" />
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-primary/15 bg-primary-soft px-2.5 py-1 text-[9px] font-semibold uppercase tracking-[0.1em] text-primary-deep">
            <span className="size-1.5 rounded-full bg-primary" aria-hidden="true" />
            {product.status}
          </span>
        </div>

        <div className="mt-8">
          <Heading className="font-display text-2xl font-semibold tracking-tight text-foreground sm:text-[1.7rem]">
            {product.name}
          </Heading>
          <p className="mt-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary">
            {product.category}
          </p>
          <p className="mt-5 text-pretty text-sm leading-6 text-muted-foreground">
            {product.short}
          </p>
        </div>

        <ul className="mt-7 grid gap-3" aria-label={`${product.name} key features`}>
          {product.features.slice(0, 3).map((feature) => (
            <li
              key={feature.title}
              className="flex items-center gap-3 text-sm font-medium text-foreground/85"
            >
              <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary-light text-primary">
                <Check className="size-3" strokeWidth={2.2} aria-hidden="true" />
              </span>
              <span>{feature.title}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-9">
          <span className="flex min-h-11 items-center justify-between border-t border-primary/15 pt-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-primary transition-colors group-hover/card:text-primary-deep">
            Learn More
            <ArrowRight
              className="size-4 transition-transform duration-300 group-hover/card:translate-x-1"
              strokeWidth={1.8}
              aria-hidden="true"
            />
          </span>
        </div>
      </article>
    </Link>
  );
}
