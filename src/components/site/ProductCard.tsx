import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  index?: number;
  heading?: "h2" | "h3";
  className?: string;
};

export function ProductCard({ product, index, heading = "h3", className }: ProductCardProps) {
  const Heading = heading;

  return (
    <article
      className={cn(
        "lift-card card-sheen group relative flex h-full flex-col overflow-hidden rounded-sm border border-border bg-surface",
        className,
      )}
    >
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="absolute inset-0 z-10"
        aria-label={`Explore ${product.name}`}
      />
      <div className="relative overflow-hidden bg-surface-alt">
        <img
          src={product.image}
          alt={`${product.name} interface preview`}
          loading="lazy"
          width={800}
          height={512}
          className="aspect-[16/10] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.06]"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0c1415]/55 via-transparent to-transparent" />
        <span className="absolute left-4 top-4 rounded-sm bg-[#0c1415]/80 px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.16em] text-[#eef4f4] backdrop-blur-sm">
          {product.status}
        </span>
        {typeof index === "number" && (
          <span className="absolute bottom-4 right-4 font-display text-xs tracking-[0.2em] text-white/80">
            {String(index + 1).padStart(2, "0")}
          </span>
        )}
      </div>
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary">{product.category}</p>
        <Heading className="mt-2 font-display text-2xl font-semibold tracking-tight text-foreground">{product.name}</Heading>
        <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted-foreground">{product.short}</p>
        <div className="mt-6 flex items-center justify-between border-t border-hairline pt-4">
          <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-foreground">Explore</span>
          <span
            aria-hidden="true"
            className="grid size-8 place-items-center rounded-full border border-border text-sm text-foreground transition-all duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground"
          >
            →
          </span>
        </div>
      </div>
    </article>
  );
}
