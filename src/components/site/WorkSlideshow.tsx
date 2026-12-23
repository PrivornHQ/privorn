import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";

type WorkSlideshowProps = {
  images: string[];
  name: string;
  compact?: boolean;
};

export function WorkSlideshow({ images, name, compact = false }: WorkSlideshowProps) {
  const [index, setIndex] = useState(0);
  const [open, setOpen] = useState(false);
  const total = images.length;

  const go = (next: number) => {
    setIndex((next + total) % total);
  };

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
      if (e.key === "ArrowRight") setIndex((i) => (i + 1) % total);
      if (e.key === "ArrowLeft") setIndex((i) => (i - 1 + total) % total);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, total]);

  const current = images[index];

  return (
    <>
      <div className="group/slides relative">
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-label={`Open ${name} image ${index + 1} larger`}
          className="block w-full cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary"
        >
          <div
            className={
              compact
                ? "max-h-[180px] overflow-hidden bg-[#f2f4f7] p-2 sm:max-h-[210px]"
                : "max-h-[260px] overflow-hidden bg-[#f2f4f7] p-3 sm:max-h-[320px]"
            }
          >
            <img
              src={current}
              alt={`${name} screenshot ${index + 1}`}
              loading="lazy"
              decoding="async"
              className={
                compact
                  ? "mx-auto h-full max-h-[164px] w-full object-contain transition-transform duration-500 group-hover/slides:scale-[1.02] sm:max-h-[194px]"
                  : "mx-auto h-full max-h-[236px] w-full object-contain transition-transform duration-500 group-hover/slides:scale-[1.02] sm:max-h-[296px]"
              }
            />
          </div>
        </button>

        {total > 1 && (
          <div className="absolute inset-x-0 bottom-3 flex items-center justify-between px-3 sm:px-4">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous image"
              className="grid size-9 place-items-center rounded-sm bg-surface/95 text-foreground shadow-sm transition-colors hover:bg-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronLeft className="size-4" aria-hidden="true" />
            </button>
            <span className="rounded-sm bg-surface/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] text-muted-foreground shadow-sm">
              {index + 1} / {total}
            </span>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next image"
              className="grid size-9 place-items-center rounded-sm bg-surface/95 text-foreground shadow-sm transition-colors hover:bg-surface hover:text-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      {open && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-foreground/90 p-4 sm:p-8"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} image ${index + 1}`}
          onClick={() => setOpen(false)}
        >
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close image"
            className="absolute right-4 top-4 grid size-11 place-items-center rounded-sm bg-surface text-foreground transition-colors hover:bg-primary-light sm:right-8 sm:top-8"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
          {total > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(index - 1);
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-surface text-foreground transition-colors hover:bg-primary-light sm:left-8"
              >
                <ChevronLeft className="size-5" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  go(index + 1);
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 grid size-11 -translate-y-1/2 place-items-center rounded-sm bg-surface text-foreground transition-colors hover:bg-primary-light sm:right-8"
              >
                <ChevronRight className="size-5" aria-hidden="true" />
              </button>
            </>
          )}
          <img
            src={current}
            alt={`${name} screenshot ${index + 1}`}
            loading="eager"
            decoding="async"
            className="max-h-full w-auto max-w-full rounded-md bg-[#f2f4f7] object-contain p-3 sm:p-6"
            onClick={(e) => e.stopPropagation()}
          />
        </div>
      )}
    </>
  );
}
