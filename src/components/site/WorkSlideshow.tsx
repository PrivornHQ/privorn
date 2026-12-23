import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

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
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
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
                ? "overflow-hidden bg-[#f2f4f7] p-2 sm:p-3"
                : "overflow-hidden bg-[#f2f4f7] p-3 sm:p-4"
            }
          >
            <img
              src={current}
              alt={`${name} screenshot ${index + 1}`}
              loading="lazy"
              decoding="async"
              className={
                compact
                  ? "mx-auto block max-h-[170px] w-auto max-w-full object-contain transition-transform duration-500 group-hover/slides:scale-[1.01] sm:max-h-[210px]"
                  : "mx-auto block max-h-[220px] w-auto max-w-full object-contain transition-transform duration-500 group-hover/slides:scale-[1.01] sm:max-h-[280px]"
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

      {open &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fixed inset-0 z-[120] flex items-center justify-center overflow-y-auto bg-foreground/90 p-3 sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-label={`${name} image ${index + 1}`}
            onClick={() => setOpen(false)}
          >
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close image"
              className="absolute right-3 top-3 z-10 grid size-10 place-items-center rounded-sm bg-surface text-foreground shadow-sm transition-colors hover:bg-primary-light sm:right-8 sm:top-8 sm:size-11"
            >
              <X className="size-5" aria-hidden="true" />
            </button>

            <div
              className="relative my-auto flex w-full max-w-6xl items-center justify-center"
              onClick={(e) => e.stopPropagation()}
            >
              {total > 1 && (
                <button
                  type="button"
                  onClick={() => go(index - 1)}
                  aria-label="Previous image"
                  className="absolute left-0 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-sm bg-surface text-foreground shadow-sm transition-colors hover:bg-primary-light sm:left-3 sm:size-11"
                >
                  <ChevronLeft className="size-5" aria-hidden="true" />
                </button>
              )}
              <img
                src={current}
                alt={`${name} screenshot ${index + 1}`}
                loading="eager"
                decoding="async"
                className="max-h-[calc(100dvh-1.5rem)] w-auto max-w-full rounded-md bg-[#f2f4f7] object-contain p-2 sm:max-h-[calc(100dvh-4rem)] sm:p-5"
              />
              {total > 1 && (
                <button
                  type="button"
                  onClick={() => go(index + 1)}
                  aria-label="Next image"
                  className="absolute right-0 top-1/2 z-10 grid size-10 -translate-y-1/2 place-items-center rounded-sm bg-surface text-foreground shadow-sm transition-colors hover:bg-primary-light sm:right-3 sm:size-11"
                >
                  <ChevronRight className="size-5" aria-hidden="true" />
                </button>
              )}
            </div>
          </div>,
          document.body,
        )}
    </>
  );
}
