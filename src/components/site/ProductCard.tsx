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
  secondary: string;
  tint: string;
  stage: string;
  panel: string;
  cardGradient: string;
  stageGradient: string;
  icon: LucideIcon;
};

const fallbackTheme: ProductTheme = {
  accent: "var(--primary)",
  secondary: "var(--primary-deep)",
  tint: "var(--primary-light)",
  stage: "var(--primary-soft)",
  panel: "#faf8f3",
  cardGradient: "linear-gradient(145deg, #ffffff 0%, #fcf5f1 52%, #f8e8e1 100%)",
  stageGradient: "linear-gradient(140deg, #f5ddd4 0%, #faf1ec 56%, #f8e8e1 100%)",
  icon: LayoutDashboard,
};

const productThemes: Record<string, ProductTheme> = {
  pos: {
    accent: "var(--pos-accent)",
    secondary: "var(--pos-secondary)",
    tint: "var(--primary-light)",
    stage: "var(--pos-surface)",
    panel: "#faf8f3",
    cardGradient: "linear-gradient(145deg, #ffffff 0%, #fcf4f0 50%, #f8e8e1 100%)",
    stageGradient: "linear-gradient(140deg, #f4d9cf 0%, #fbf1ec 54%, #f8e8e1 100%)",
    icon: ShoppingCart,
  },
  "school-management": {
    accent: "var(--school-accent)",
    secondary: "var(--school-secondary)",
    tint: "var(--primary-light)",
    stage: "var(--school-surface)",
    panel: "#fbf8f4",
    cardGradient: "linear-gradient(145deg, #ffffff 0%, #fdf7f3 48%, #faece5 100%)",
    stageGradient: "linear-gradient(140deg, #f7e2da 0%, #fcf4ef 55%, #f5ddd4 100%)",
    icon: GraduationCap,
  },
  "pharmacy-management": {
    accent: "var(--pharm-accent)",
    secondary: "var(--pharm-secondary)",
    tint: "var(--primary-light)",
    stage: "var(--pharm-surface)",
    panel: "#faf7f2",
    cardGradient: "linear-gradient(145deg, #ffffff 0%, #fbf5f0 50%, #f7e6df 100%)",
    stageGradient: "linear-gradient(140deg, #efd4ca 0%, #faf0ea 56%, #f8e8e1 100%)",
    icon: Pill,
  },
};

function PreviewMetric({
  icon: Icon,
  label,
  value,
  detail,
  tone = "accent",
  positive = false,
}: {
  icon: LucideIcon;
  label: string;
  value: string;
  detail: string;
  tone?: "accent" | "secondary" | "warning" | "danger";
  positive?: boolean;
}) {
  const metricColor = {
    accent: "var(--preview-accent)",
    secondary: "var(--preview-secondary)",
    warning: "var(--warning)",
    danger: "var(--danger)",
  }[tone];

  return (
    <div
      className="min-w-0 rounded-lg border p-2.5 sm:p-3"
      style={
        {
          "--metric-color": metricColor,
          background:
            "linear-gradient(145deg, color-mix(in srgb, var(--metric-color) 8%, white), white 72%)",
          borderColor: "color-mix(in srgb, var(--metric-color) 23%, var(--border))",
        } as CSSProperties
      }
    >
      <div className="flex items-center justify-between gap-2">
        <span className="whitespace-nowrap text-[7px] font-semibold uppercase tracking-[0.04em] text-muted-foreground min-[390px]:text-[8px] sm:text-[9px] sm:tracking-[0.08em]">
          {label}
        </span>
        <span
          className="grid size-5 shrink-0 place-items-center rounded-md text-[var(--metric-color)]"
          style={{ backgroundColor: "color-mix(in srgb, var(--metric-color) 12%, white)" }}
        >
          <Icon className="size-3 sm:size-3.5" strokeWidth={1.8} />
        </span>
      </div>
      <p className="mt-2 truncate font-display text-[13px] font-semibold text-foreground sm:text-base">
        {value}
      </p>
      <p
        className={cn(
          "mt-1 hidden truncate text-[8px] sm:block",
          positive
            ? "font-medium text-success"
            : tone === "warning"
              ? "text-warning"
              : tone === "danger"
                ? "text-danger"
                : "text-muted-foreground",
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
          className="min-w-0 flex-1 origin-bottom rounded-t-[3px] transition-transform duration-500 group-hover:scale-y-[1.03]"
          style={{
            height: `${height}%`,
            backgroundColor: index % 3 === 1 ? "var(--preview-secondary)" : "var(--preview-accent)",
            opacity: index === values.length - 1 ? 0.92 : 0.68,
            transitionDelay: `${index * 20}ms`,
          }}
        />
      ))}
    </div>
  );
}

function PreviewHeading({ title, meta }: { title: string; meta: string }) {
  return (
    <div className="flex items-end justify-between gap-3">
      <div>
        <p className="text-[8px] font-semibold uppercase tracking-[0.14em] text-[var(--preview-accent)]">
          Dashboard
        </p>
        <p className="mt-1 font-display text-[13px] font-semibold text-foreground sm:text-sm">
          {title}
        </p>
      </div>
      <span
        className="hidden rounded-md border px-2 py-1 text-[8px] text-[var(--preview-accent)] min-[390px]:inline-flex"
        style={{
          backgroundColor: "var(--preview-tint)",
          borderColor: "color-mix(in srgb, var(--preview-accent) 16%, white)",
        }}
      >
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
          positive
        />
        <PreviewMetric
          icon={ReceiptText}
          label="Orders"
          value="86"
          detail="8 awaiting payment"
          tone="secondary"
        />
        <PreviewMetric icon={Boxes} label="Inventory" value="1,842" detail="24 items running low" />
      </div>
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[minmax(0,1.35fr)_minmax(88px,0.65fr)] gap-2.5 sm:mt-3 sm:gap-3">
        <div className="min-w-0 rounded-lg border border-border bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold text-foreground sm:text-[10px]">
                Sales this week
              </p>
              <p className="mt-0.5 hidden text-[8px] text-muted-foreground sm:block">
                Daily transaction value
              </p>
            </div>
            <span className="rounded-full bg-success/10 px-2 py-1 text-[8px] font-semibold text-success">
              +18.2%
            </span>
          </div>
          <div className="mt-2 sm:mt-3">
            <BarSeries values={[38, 57, 45, 72, 60, 83, 94]} />
          </div>
        </div>
        <div className="min-w-0 rounded-lg border border-border bg-white p-2.5 sm:p-3.5">
          <p className="text-[9px] font-semibold text-foreground sm:text-[10px]">Top item</p>
          <div className="mt-2.5 flex size-7 items-center justify-center rounded-md bg-[var(--preview-tint)] text-[var(--preview-accent)] sm:size-8">
            <Package className="size-3.5 sm:size-4" strokeWidth={1.8} />
          </div>
          <p className="mt-2 truncate text-[9px] font-semibold text-foreground sm:text-[10px]">
            Classic tee
          </p>
          <p className="mt-1 text-[8px] text-muted-foreground">34 sold</p>
          <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-alt">
            <span
              className="block h-full w-[78%] rounded-full"
              style={{
                background:
                  "linear-gradient(90deg, var(--preview-accent), var(--preview-secondary))",
              }}
            />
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
          tone="secondary"
          positive
        />
        <PreviewMetric
          icon={GraduationCap}
          label="Classes"
          value="32"
          detail="8 active right now"
        />
      </div>
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[minmax(0,1.25fr)_minmax(96px,0.75fr)] gap-2.5 sm:mt-3 sm:gap-3">
        <div className="min-w-0 rounded-lg border border-border bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <div>
              <p className="text-[9px] font-semibold text-foreground sm:text-[10px]">
                Weekly attendance
              </p>
              <p className="mt-0.5 hidden text-[8px] text-muted-foreground sm:block">
                Across all year groups
              </p>
            </div>
            <span className="text-[8px] font-semibold text-[var(--preview-accent)]">94.6%</span>
          </div>
          <div className="mt-3 flex h-14 items-end justify-between gap-1.5 sm:h-20 sm:gap-2">
            {[92, 96, 90, 98, 94].map((height, index) => (
              <div key={index} className="flex h-full min-w-0 flex-1 flex-col justify-end gap-1.5">
                <span
                  className="block rounded-t-[3px]"
                  style={{
                    height: `${height}%`,
                    backgroundColor:
                      index % 2 === 0 ? "var(--preview-accent)" : "var(--preview-secondary)",
                    opacity: 0.72,
                  }}
                />
                <span className="text-center text-[7px] text-muted-foreground">
                  {["M", "T", "W", "T", "F"][index]}
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="min-w-0 rounded-lg border border-border bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center gap-1.5 text-[var(--preview-accent)]">
            <CalendarDays className="size-3.5" strokeWidth={1.8} />
            <p className="text-[9px] font-semibold sm:text-[10px]">Next class</p>
          </div>
          <p className="mt-3 truncate text-[10px] font-semibold text-foreground sm:text-[11px]">
            Mathematics
          </p>
          <p className="mt-1 text-[8px] leading-4 text-muted-foreground">Grade 8A</p>
          <p className="text-[8px] leading-4 text-muted-foreground">10:30 - 11:20</p>
          <div className="mt-2.5 border-t border-border pt-2 text-[8px] text-muted-foreground">
            Room 204
          </div>
        </div>
      </div>
    </div>
  );
}

function PharmacyPreview() {
  const medicines = [
    { name: "Amoxicillin", meta: "Batch AMX-24", stock: "12 left", tone: "text-warning" },
    { name: "Metformin", meta: "Batch MTF-18", stock: "86 left", tone: "text-success" },
    { name: "Paracetamol", meta: "Batch PCM-31", stock: "214 left", tone: "text-success" },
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
          tone="warning"
        />
        <PreviewMetric
          icon={CalendarDays}
          label="Expiring"
          value="8"
          detail="Within 60 days"
          tone="danger"
        />
      </div>
      <div className="mt-2.5 grid min-h-0 flex-1 grid-cols-[minmax(0,1.4fr)_minmax(88px,0.6fr)] gap-2.5 sm:mt-3 sm:gap-3">
        <div className="min-w-0 rounded-lg border border-border bg-white p-2.5 sm:p-3.5">
          <div className="flex items-center justify-between gap-2">
            <p className="text-[9px] font-semibold text-foreground sm:text-[10px]">
              Inventory watch
            </p>
            <span className="text-[8px] text-muted-foreground">Stock</span>
          </div>
          <div className="mt-1.5 divide-y divide-border sm:mt-2">
            {medicines.map((medicine) => (
              <div
                key={medicine.name}
                className="flex min-w-0 items-center justify-between gap-2 py-1.5 sm:py-2"
              >
                <div className="min-w-0">
                  <p className="truncate text-[8px] font-semibold text-foreground sm:text-[9px]">
                    {medicine.name}
                  </p>
                  <p className="mt-0.5 hidden truncate text-[7px] text-muted-foreground sm:block">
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
        <div className="min-w-0 rounded-lg border border-border bg-white p-2.5 sm:p-3.5">
          <div className="flex size-7 items-center justify-center rounded-md bg-[var(--preview-tint)] text-[var(--preview-accent)] sm:size-8">
            <ReceiptText className="size-3.5 sm:size-4" strokeWidth={1.8} />
          </div>
          <p className="mt-3 text-[9px] font-semibold text-foreground sm:text-[10px]">Dispensing</p>
          <p className="mt-1 font-display text-lg font-semibold text-foreground sm:text-xl">18</p>
          <p className="text-[8px] text-muted-foreground">today</p>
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
      style={{ backgroundColor: theme.stage, backgroundImage: theme.stageGradient }}
      aria-hidden="true"
    >
      <div
        className="mx-auto w-full max-w-[680px] overflow-hidden rounded-[18px] border bg-white transition-transform duration-500 group-hover:-translate-y-1"
        style={
          {
            "--preview-accent": theme.accent,
            "--preview-secondary": theme.secondary,
            "--preview-tint": theme.tint,
            "--preview-panel": theme.panel,
            borderColor: "color-mix(in srgb, var(--preview-accent) 18%, white)",
            boxShadow:
              "0 32px 70px -42px color-mix(in srgb, var(--preview-accent) 42%, transparent)",
          } as CSSProperties
        }
      >
        <div
          className="flex h-9 items-center justify-between px-3 sm:h-10 sm:px-4"
          style={{
            background: "linear-gradient(105deg, var(--primary-deep), var(--preview-accent))",
          }}
        >
          <div className="flex items-center gap-2">
            <div className="flex gap-1">
              <span className="size-1.5 rounded-full bg-white/45" />
              <span className="size-1.5 rounded-full bg-white/60" />
              <span className="size-1.5 rounded-full bg-white/80" />
            </div>
            <span className="hidden text-[8px] font-medium text-white/90 min-[390px]:inline">
              app.privorn.com
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-[8px] font-semibold text-white">
            <span className="size-1.5 rounded-full bg-white shadow-[0_0_0_3px_rgb(255_255_255_/_16%)]" />
            {status}
          </span>
        </div>
        <div
          className={cn(
            "grid h-[282px] grid-cols-[38px_minmax(0,1fr)] sm:h-[330px] sm:grid-cols-[52px_minmax(0,1fr)]",
            featured && "lg:h-[408px]",
          )}
        >
          <div
            className="flex flex-col items-center border-r py-3 sm:py-4"
            style={{
              backgroundColor: "color-mix(in srgb, var(--preview-accent) 5%, white)",
              borderColor: "color-mix(in srgb, var(--preview-accent) 12%, white)",
            }}
          >
            <span className="grid size-6 place-items-center rounded-md bg-[var(--preview-accent)] text-white shadow-[0_7px_18px_-9px_var(--preview-accent)] sm:size-7">
              <ProductIcon className="size-3.5 sm:size-4" strokeWidth={1.8} />
            </span>
            <div className="mt-4 flex flex-col gap-3.5 text-[var(--preview-accent)] sm:mt-6 sm:gap-4">
              <LayoutDashboard className="size-3.5 sm:size-4" strokeWidth={1.7} />
              <BarChart3 className="size-3.5 opacity-55 sm:size-4" strokeWidth={1.7} />
              <Package className="size-3.5 opacity-55 sm:size-4" strokeWidth={1.7} />
            </div>
          </div>
          <div className="min-w-0 overflow-hidden bg-[var(--preview-panel)] p-2.5 sm:p-4 lg:p-5">
            {children}
          </div>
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
          <span className="grid size-5 shrink-0 place-items-center rounded-full bg-[var(--product-tint)] text-[var(--product-accent)]">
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
      className="relative z-10 inline-flex min-h-11 items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--product-accent)] transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4"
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

  return (
    <article
      className={cn(
        "lift-card group relative h-full overflow-hidden rounded-[24px] border",
        featured && "lg:grid lg:grid-cols-[minmax(0,0.76fr)_minmax(0,1.24fr)]",
        className,
      )}
      style={
        {
          "--card-accent": theme.accent,
          "--product-accent": theme.accent,
          "--product-tint": theme.tint,
          backgroundColor: theme.stage,
          backgroundImage: theme.cardGradient,
          borderColor: `color-mix(in srgb, ${theme.accent} 24%, var(--border))`,
        } as CSSProperties
      }
    >
      <span
        className="absolute inset-x-0 top-0 z-20 h-0.5 opacity-85"
        style={{
          background: `linear-gradient(90deg, ${theme.accent}, ${theme.secondary}, transparent 88%)`,
        }}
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
            <span
              className="inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[9px] font-medium"
              style={{
                color: theme.accent,
                backgroundColor: `color-mix(in srgb, ${theme.accent} 8%, white)`,
                borderColor: `color-mix(in srgb, ${theme.accent} 18%, white)`,
              }}
            >
              <span className="size-1.5 rounded-full" style={{ backgroundColor: theme.accent }} />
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
