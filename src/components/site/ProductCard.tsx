import { Link } from "@tanstack/react-router";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  index?: number;
  heading?: "h2" | "h3";
  className?: string;
};

function ProductVisual({ product }: { product: Product }) {
  const accent = product.slug === "pharmacy-management" ? "#0c6b73" : product.slug === "school-management" ? "#b9782f" : "#4d7c68";
  const stage = product.slug === "pharmacy-management" ? "bg-[#dff1ee]" : product.slug === "school-management" ? "bg-[#f3eee6]" : "bg-[#e9f0ed]";

  return (
    <div className={cn("relative h-[230px] overflow-hidden px-5 pt-8", stage)}>
      <div className="absolute left-1/2 top-7 w-[calc(100%-2.5rem)] max-w-[330px] -translate-x-1/2 overflow-hidden rounded-lg bg-[#172326] shadow-[0_20px_35px_-20px_rgba(12,20,21,0.55)]">
        <div className="flex h-7 items-center gap-1.5 border-b border-white/10 px-3">
          <span className="size-1.5 rounded-full bg-[#ef8c75]" />
          <span className="size-1.5 rounded-full bg-[#e9c46a]" />
          <span className="size-1.5 rounded-full bg-[#75c69d]" />
          <span className="ml-2 text-[7px] font-medium tracking-wide text-white/45">app.privorn.com</span>
        </div>
        <div className="flex h-[176px]">
          <div className="w-12 shrink-0 space-y-3 border-r border-white/10 px-2.5 py-4">
            <span className="block h-1.5 w-5 rounded-full bg-white/75" />
            <span className="block h-1 w-7 rounded-full bg-white/20" />
            <span className="block h-1 w-6 rounded-full bg-white/20" />
            <span className="block h-1 w-7 rounded-full bg-white/20" />
            <span className="block h-1 w-5 rounded-full bg-white/20" />
          </div>
          <div className="min-w-0 flex-1 p-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[7px] uppercase tracking-[0.16em] text-white/40">{product.category}</p>
                <p className="mt-1 text-[12px] font-semibold text-white">{product.name}</p>
              </div>
              <span className="rounded-full px-2 py-1 text-[7px] font-medium" style={{ backgroundColor: `${accent}55`, color: "#d8fff2" }}>
                Live
              </span>
            </div>
            <div className="mt-5 grid grid-cols-3 gap-2">
              {["Overview", "Activity", "Reports"].map((label, i) => (
                <div key={label} className="rounded-md border border-white/10 bg-white/[0.045] p-2">
                  <span className="block text-[6px] text-white/45">{label}</span>
                  <span className="mt-2 block text-[10px] font-semibold text-white">{["84%", "24.8k", "98.2"][i]}</span>
                  <span className="mt-2 block h-1 rounded-full" style={{ width: `${[78, 58, 88][i]}%`, backgroundColor: accent }} />
                </div>
              ))}
            </div>
            <div className="mt-3 flex h-12 items-end gap-1.5 rounded-md border border-white/10 bg-white/[0.035] px-3 py-2">
              {[30, 44, 37, 62, 52, 76, 68, 90, 78, 96].map((height, i) => (
                <span key={i} className="flex-1 rounded-t-sm" style={{ height: `${height}%`, backgroundColor: i === 9 ? accent : `${accent}99` }} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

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
      <ProductVisual product={product} />
      <div className="flex flex-1 flex-col px-6 pb-6 pt-5">
        <div className="flex items-center justify-between gap-4">
          <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-primary">{product.category}</p>
          {typeof index === "number" && (
            <span className="font-display text-xs tracking-[0.2em] text-muted-foreground">{String(index + 1).padStart(2, "0")}</span>
          )}
        </div>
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
