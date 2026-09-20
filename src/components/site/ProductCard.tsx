import type { CSSProperties, ReactNode } from "react";
import { Link } from "@tanstack/react-router";
import {
  ArrowRight,
  BarChart3,
  Boxes,
  CalendarDays,
  Check,
  GraduationCap,
  LayoutDashboard,
  Package,
  Pill,
  ReceiptText,
  ShoppingCart,
  TriangleAlert,
  UsersRound,
  type LucideIcon,
} from "lucide-react";
import type { Product } from "@/lib/products";
import { cn } from "@/lib/utils";

type ProductCardProps = {
  product: Product;
  index?: number;
  heading?: "h2" | "h3";
  featured?: boolean;
  className?: string;
};

type ProductTheme = {
  accent: string;
  tint: string;
  stage: string;
  icon: LucideIcon;
};

const fallbackTheme: ProductTheme = {
  accent: "#0c6b73",
  tint: "#e5f1f1",
  stage: "#edf5f4",
  icon: LayoutDashboard,
};

const productThemes: Record<string, ProductTheme> = {
  pos: {
    accent: "#0c6b73",
    tint: "#e5f1f1",
    stage: "#edf5f4",
    icon: ShoppingCart,
  },
  "school-management": {
    accent: "#315f83",
    tint: "#e8f0f6",
    stage: "#edf3f7",
    icon: GraduationCap,
  },
  "pharmacy-management": {
    accent: "#356c63",
    tint: "#e7f1ee",
    stage: "#edf5f2",
    icon: Pill,
  },
};

function PreviewMetric({
  icon: Icon,
  label,
  value,
  detail,
  warning = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  warning?: boolean;
}) {
  return (
    <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3">
      <div className="flex items-center justify-between gap-2">
        <span className="truncate text-[8px] font-medium uppercase tracking-[0.12em] text-[#71797d] sm:text-[9px]">
          {label}
        </span>
        <Icon
          className={cn(
            "size-3 shrink-0 sm:size-3.5",
            warning ? "text-[#a9661d]" : "text-[var(--preview-accent)]",
          )}
          strokeWidth={1.8}
        />
      </div>
      <p className="mt-2 truncate font-display text-[13px] font-semibold text-[#172025] sm:text-base">
        {value}
      </p>
      <p
        className={cn(
          "mt-1 hidden truncate text-[8px] sm:block",
          warning ? "text-[#a9661d]" : "text-[#778084]",
        )}
      >
        {detail}
      </p>
    </div>
  );
}

function BarSeries({ values }: { values: number[] }) {
  return (
    <div className="flex h-14 items-end gap-1 sm:h-20 sm:gap-1.5">
      {values.map((height, index) => (
        <span
          key={`${height}-${index}`}
          className="min-w-0 flex-1 origin-bottom rounded-t-[3px] bg-[var(--preview-accent)] opacity-30 transition-all duration-500 group-hover:opacity-45"
          style={{ height: `${height}%`, transitionDelay: `${index * 20}ms` }}
        />
      ))}
    </div>
  );
}

function PreviewHeading({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <p className="text-[8px] font-medium uppercase tracking-[0.14em] text-[#899094]">
          Dashboard
        </p>
        <p className="mt-1 font-display text-[13px] font-semibold text-[#172025] sm:text-sm">
          {title}
        </p>
      </div>
      <span className="hidden rounded-md border border-[#e5e9e7] bg-white px-2 py-1 text-[8px] text-[#70787c] min-[390px]:inline-flex">
        {meta}
      </span>
    </div>
  );
}

function PosPreview() {
  return (
    <div className="flex h-full min-w-0 flex-col">
      <PreviewHeading title="Sales overview" meta="Today, 20 Sep" />
      <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2.5">
        <PreviewMetric
          icon={BarChart3}
          label="Sales"
          value="GHS 12,480"
          detail="12.4% from yesterday"
        />
        <PreviewMetric icon={ReceiptText} label="Orders" value="86" detail="8 awaiting payment" />
        <PreviewMetric icon={Boxes} label="Inventory" value="1,842" detail="24 items running low" />
      </div>
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[minmax(0,1.35fr)_minmax(88px,0.65fr)] gap-2.5 sm:mt-3 sm:gap-3">
        <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold text-[#263137] sm:text-[10px]">
                Sales this week
              </p>
              <p className="mt-0.5 hidden text-[8px] text-[#7a8387] sm:block">
                Daily transaction value
              </p>
            </div>
            <span className="rounded-full bg-[var(--preview-tint)] px-2 py-1 text-[8px] font-semibold text-[var(--preview-accent)]">
              +18.2%
            </span>
          </div>
          <div className="mt-2 sm:mt-3">
            <BarSeries values={[38, 57, 45, 72, 60, 83, 94]} />
          </div>
        </div>
        <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3.5">
          <p className="text-[9px] font-semibold text-[#263137] sm:text-[10px]">Top item</p>
          <div className="mt-2.5 flex size-7 items-center justify-center rounded-md bg-[var(--preview-tint)] text-[var(--preview-accent)] sm:size-8">
            <Package className="size-3.5 sm:size-4" strokeWidth={1.8} />
          </div>
          <p className="mt-2 truncate text-[9px] font-semibold text-[#263137] sm:text-[10px]">
            Classic tee
          </p>
          <p className="mt-1 text-[8px] text-[#7a8387]">34 sold</p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-[#edf0ef]">
            <span className="block h-full w-[78%] rounded-full bg-[var(--preview-accent)]" />
          </div>
        </div>
      </div>
    </div>
  );
}

function SchoolPreview() {
  return (
    <div className="flex h-full min-w-0 flex-col">
      <PreviewHeading title="School overview" meta="Term 2, Week 6" />
      <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2.5">
        <PreviewMetric icon={UsersRound} label="Students" value="1,248" detail="36 new this term" />
        <PreviewMetric
          icon={BarChart3}
          label="Attendance"
          value="94.6%"
          detail="2.1% above average"
        />
        <PreviewMetric
          icon={GraduationCap}
          label="Classes"
          value="32"
          detail="8 active right now"
        />
      </div>
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[minmax(0,1.25fr)_minmax(96px,0.75fr)] gap-2.5 sm:mt-3 sm:gap-3">
        <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold text-[#263137] sm:text-[10px]">
                Weekly attendance
              </p>
              <p className="mt-0.5 hidden text-[8px] text-[#7a8387] sm:block">
                Across all year groups
              </p>
            </div>
            <span className="text-[8px] font-semibold text-[var(--preview-accent)]">94.6%</span>
          </div>
          <div className="mt-3 flex h-14 items-end justify-between gap-1.5 sm:h-20 sm:gap-2">
            {[92, 96, 90, 98, 94].map((height, index) => (
              <div key={index} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1.5">
                <span
                  className="block rounded-t-[3px] bg-[var(--preview-accent)] opacity-35"
                  style={{ height: `${height}%` }}
                />
                <span className="text-center text-[7px] text-[#899094]">
                  {["M", "T", "W", "T", "F"][index]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center gap-1.5 text-[var(--preview-accent)]">
            <CalendarDays className="size-3.5" strokeWidth={1.8} />
            <p className="text-[9px] font-semibold sm:text-[10px]">Next class</p>
          </div>
          <p className="mt-3 truncate text-[10px] font-semibold text-[#263137] sm:text-[11px]">
            Mathematics
          </p>
          <p className="mt-1 text-[8px] leading-4 text-[#7a8387]">Grade 8A</p>
          <p className="text-[8px] leading-4 text-[#7a8387]">10:30 - 11:20</p>
          <div className="mt-2.5 border-t border-[#edf0ef] pt-2 text-[8px] text-[#6f777b]">
            Room 204
          </div>
        </div>
      </div>
    </div>
  );
}

function PharmacyPreview() {
  const medicines = [
    { name: "Amoxicillin", meta: "Batch AMX-24", stock: "12 left", tone: "text-[#a9661d]" },
    { name: "Metformin", meta: "Batch MTF-18", stock: "86 left", tone: "text-[#356c63]" },
    { name: "Paracetamol", meta: "Batch PCM-31", stock: "214 left", tone: "text-[#356c63]" },
  ];

  return (
    <div className="flex h-full min-w-0 flex-col">
      <PreviewHeading title="Pharmacy overview" meta="Main branch" />
      <div className="mt-3 grid grid-cols-3 gap-1.5 sm:gap-2.5">
        <PreviewMetric icon={Pill} label="Medicines" value="2,840" detail="Across 18 categories" />
        <PreviewMetric
          icon={TriangleAlert}
          label="Low stock"
          value="14"
          detail="5 need attention"
          warning
        />
        <PreviewMetric
          icon={CalendarDays}
          label="Expiring"
          value="8"
          detail="Within 60 days"
          warning
        />
      </div>
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[minmax(0,1.4fr)_minmax(88px,0.6fr)] gap-2.5 sm:mt-3 sm:gap-3">
        <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[9px] font-semibold text-[#263137] sm:text-[10px]">
              Inventory watch
            </p>
            <span className="text-[8px] text-[#7a8387]">Stock</span>
          </div>
          <div className="mt-1.5 divide-y divide-[#edf0ef] sm:mt-2">
            {medicines.map((medicine) => (
              <div
                key={medicine.name}
                className="flex min-w-0 items-center justify-between gap-2 py-1.5 sm:py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-[8px] font-semibold text-[#263137] sm:text-[9px]">
                    {medicine.name}
                  </p>
                  <p className="mt-0.5 hidden truncate text-[7px] text-[#8a9295] sm:block">
                    {medicine.meta}
                  </p>
                </div>
                <span
                  className={cn("shrink-0 text-[7px] font-medium sm:text-[8px]", medicine.tone)}
                >
                  {medicine.stock}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 rounded-lg border border-[#e5e9e7] bg-white p-2.5 sm:p-3.5">
          <div className="flex size-7 items-center justify-center rounded-md bg-[var(--preview-tint)] text-[var(--preview-accent)] sm:size-8">
            <ReceiptText className="size-3.5 sm:size-4" strokeWidth={1.8} />
          </div>
          <p className="mt-3 text-[9px] font-semibold text-[#263137] sm:text-[10px]">Dispensing</p>
          <p className="mt-1 font-display text-lg font-semibold text-[#172025] sm:text-xl">18</p>
          <p className="text-[8px] text-[#7a8387]">today</p>
          <div className="mt-2.5 flex items-center gap-1 text-[7px] font-medium text-[var(--preview-accent)] sm:text-[8px]">
            <span className="size-1.5 rounded-full bg-[var(--preview-accent)]" />
            Queue clear
          </div>
        </div>
      </div>
    </div>
  );
}

function PreviewFrame({
  product,
  theme,
  featured,
  children,
}: {
  product: Product;
  theme: ProductTheme;
  featured: boolean;
  children: ReactNode;
}) {
  const ProductIcon = theme.icon;
  const status = product.slug === "pos" ? "Live" : "Preview";

  return (
    <div
      className={cn(
        "flex min-h-[338px] items-center overflow-hidden p-3 sm:min-h-[390px] sm:p-6",
        featured && "lg:min-h-[520px] lg:p-8 xl:p-10",
      )}
      style={{ backgroundColor: theme.stage }}
      aria-hidden="true"
    >
      <div
        className="mx-auto w-full max-w-[680px] overflow-hidden rounded-[18px] border border-black/[0.07] bg-white shadow-[0_30px_60px_-38px_rgb(18_32_37_/_40%)] transition-transform duration-500 group-hover:-translate-y-1"
        style={{ "--preview-accent": theme.accent, "--preview-tint": theme.tint } as CSSProperties}
      >
        <div className="flex h-9 items-center justify-between border-b border-[#e7ebe9] px-3 sm:h-10 sm:px-4">
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <span className="size-1.5 rounded-full bg-[#d9dedc]" />
              <span className="size-1.5 rounded-full bg-[#d9dedc]" />
              <span className="size-1.5 rounded-full bg-[#d9dedc]" />
            </div>
            <span className="hidden text-[8px] font-medium text-[#8a9295] min-[390px]:inline">
              app.privorn.com
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[8px] font-semibold text-[var(--preview-accent)]">
            <span className="size-1.5 rounded-full bg-[var(--preview-accent)]" />
            {status}
          </span>
        </div>
        <div
          className={cn(
            "grid h-[282px] grid-cols-[38px_minmax(0,1fr)] sm:h-[330px] sm:grid-cols-[52px_minmax(0,1fr)]",
            featured && "lg:h-[408px]",
          )}
        >
          <div className="flex flex-col items-center border-r border-[#e7ebe9] bg-white py-3 sm:py-4">
            <span className="grid size-6 place-items-center rounded-md bg-[var(--preview-tint)] text-[var(--preview-accent)] sm:size-7">
              <ProductIcon className="size-3.5 sm:size-4" strokeWidth={1.8} />
            </span>
            <div className="mt-4 flex flex-col gap-3.5 text-[#9aa1a4] sm:mt-6 sm:gap-4">
              <LayoutDashboard
                className="size-3.5 text-[var(--preview-accent)] sm:size-4"
                strokeWidth={1.7}
              />
              <BarChart3 className="size-3.5 sm:size-4" strokeWidth={1.7} />
              <Package className="size-3.5 sm:size-4" strokeWidth={1.7} />
            </div>
          </div>
          <div className="min-w-0 overflow-hidden bg-[#f7f9f8] p-2.5 sm:p-4 lg:p-5">{children}</div>
        </div>
      </div>
    </div>
  );
}

function ProductVisual({ product, featured }: { product: Product; featured: boolean }) {
  const theme = productThemes[product.slug] ?? fallbackTheme;
  const preview =
    product.slug === "school-management" ? (
      <SchoolPreview />
    ) : product.slug === "pharmacy-management" ? (
      <PharmacyPreview />
    ) : (
      <PosPreview />
    );

  return (
    <PreviewFrame product={product} theme={theme} featured={featured}>
      {preview}
    </PreviewFrame>
  );
}

function CapabilityList({ product, compact = false }: { product: Product; compact?: boolean }) {
  return (
    <ul className={cn("grid gap-2.5", compact && "sm:grid-cols-3 sm:gap-3")}>
      {product.features.slice(0, 3).map((feature) => (
        <li
          key={feature.title}
          className="flex min-w-0 items-center gap-2.5 text-[11px] font-medium text-foreground/80 sm:text-xs"
        >
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-primary/8 text-primary">
            <Check className="size-3" strokeWidth={2} />
          </span>
          <span>{feature.title}</span>
        </li>
      ))}
    </ul>
  );
}

function ProductLink({ product }: { product: Product }) {
  return (
    <Link
      to="/products/$slug"
      params={{ slug: product.slug }}
      className="relative z-10 inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-foreground transition-colors hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
    >
      Explore product
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        strokeWidth={1.8}
        aria-hidden="true"
      />
    </Link>
  );
}

export function ProductCard({
  product,
  index,
  heading = "h3",
  featured = false,
  className,
}: ProductCardProps) {
  const Heading = heading;
  const theme = productThemes[product.slug] ?? fallbackTheme;
  const statusDot =
    product.status === "Available Now"
      ? "bg-[#2d6a4f]"
      : product.status === "Coming Soon"
        ? "bg-[#315f83]"
        : "bg-[#a9661d]";

  return (
    <article
      className={cn(
        "lift-card group relative h-full overflow-hidden rounded-[24px] border border-border bg-surface",
        featured && "lg:grid lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)]",
        className,
      )}
    >
      <span
        className="absolute inset-x-0 top-0 z-20 h-px opacity-70"
        style={{ backgroundColor: theme.accent }}
        aria-hidden="true"
      />

      <div className={cn("relative z-[1] flex flex-col p-7 sm:p-8", featured && "lg:p-10 xl:p-12")}>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <p
            className="text-[10px] font-semibold uppercase tracking-[0.18em]"
            style={{ color: theme.accent }}
          >
            {product.category}
          </p>
          <div className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-border bg-background px-2.5 py-1 text-[9px] font-medium text-muted-foreground">
              <span className={cn("size-1.5 rounded-full", statusDot)} />
              {product.status}
            </span>
            {typeof index === "number" && (
              <span className="font-display text-[10px] tracking-[0.16em] text-muted-foreground">
                {String(index + 1).padStart(2, "0")}
              </span>
            )}
          </div>
        </div>

        <Heading
          className={cn(
            "mt-5 font-display text-3xl font-semibold tracking-tight text-foreground",
            featured && "lg:mt-8 lg:text-4xl",
          )}
        >
          {product.name}
        </Heading>
        <p
          className={cn(
            "mt-3 max-w-[42ch] text-pretty text-sm leading-6 text-muted-foreground",
            featured && "lg:text-base lg:leading-7",
          )}
        >
          {product.short}
        </p>

        {featured && (
          <div className="mt-8">
            <CapabilityList product={product} />
          </div>
        )}

        {featured && (
          <div className="mt-auto hidden border-t border-hairline pt-7 lg:mt-10 lg:block">
            <ProductLink product={product} />
          </div>
        )}
      </div>

      <ProductVisual product={product} featured={featured} />

      {featured && (
        <div className="relative z-[1] px-7 py-5 sm:px-8 lg:hidden">
          <ProductLink product={product} />
        </div>
      )}

      {!featured && (
        <div className="relative z-[1] px-7 pb-7 pt-6 sm:px-8 sm:pb-8">
          <CapabilityList product={product} compact />
          <div className="mt-6 border-t border-hairline pt-4">
            <ProductLink product={product} />
          </div>
        </div>
      )}
    </article>
  );
}
