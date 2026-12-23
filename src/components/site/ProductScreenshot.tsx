import { ImageIcon } from "lucide-react";
import { cn } from "@/lib/utils";

type ProductScreenshotProps = {
  label: string;
  src?: string;
  alt?: string;
  className?: string | undefined;
};

export function ProductScreenshot({ label, src, alt, className }: ProductScreenshotProps) {
  return (
    <figure
      className={cn(
        "relative aspect-[16/10] overflow-hidden rounded-md border border-primary/15 bg-primary-soft",
        className,
      )}
    >
      {src ? (
        <img
          src={src}
          alt={alt ?? label}
          width={1600}
          height={1000}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover"
        />
      ) : (
        <div className="grid h-full place-items-center bg-[linear-gradient(145deg,var(--primary-soft),var(--background))] p-6 text-center">
          <div>
            <span className="mx-auto grid size-11 place-items-center rounded-md bg-surface text-primary shadow-[0_14px_30px_-22px_rgb(126_87_194_/_30%)] ring-1 ring-primary/15">
              <ImageIcon className="size-5" strokeWidth={1.7} aria-hidden="true" />
            </span>
            <p className="mt-4 text-sm font-medium text-foreground">
              Product screenshot coming soon
            </p>
            <figcaption className="mt-1.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-muted-foreground">
              {label}
            </figcaption>
          </div>
        </div>
      )}
    </figure>
  );
}
