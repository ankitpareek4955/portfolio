/* eslint-disable @next/next/no-img-element */
"use client";

import type { ProjectScreenshot } from "@/data/projects";
import { cn } from "@/lib/utils";
import { ChevronLeft, ChevronRight, Maximize2, X } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useCallback, useEffect, useState } from "react";
import { createPortal } from "react-dom";

interface ProjectGalleryProps {
  readonly screenshots: readonly ProjectScreenshot[];
}

// Swap the `.svg` mockups in `public/projects/<slug>/` with real `.png` screenshots
// and update the paths in `src/data/projects.ts` — this gallery renders either seamlessly.
export function ProjectGallery({ screenshots }: ProjectGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isLightboxOpen, setIsLightboxOpen] = useState(false);

  const count = screenshots.length;
  const activeShot = screenshots[activeIndex] ?? screenshots[0];

  const handlePrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const handleNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  useEffect(() => {
    if (!isLightboxOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setIsLightboxOpen(false);
      } else if (event.key === "ArrowLeft" && count > 1) {
        handlePrev();
      } else if (event.key === "ArrowRight" && count > 1) {
        handleNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isLightboxOpen, count, handlePrev, handleNext]);

  if (!activeShot) {
    return null;
  }

  return (
    <div className="flex flex-col gap-3">
      {/* Main featured preview */}
      <div className="relative rounded-xl border border-border bg-card overflow-hidden group">
        <button
          type="button"
          onClick={() => setIsLightboxOpen(true)}
          className="block w-full text-left cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-inset"
          aria-label={`Zoom screenshot: ${activeShot.caption}`}
        >
          <div className="relative aspect-video w-full bg-muted overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.img
                key={activeShot.src}
                src={activeShot.src}
                alt={activeShot.alt}
                initial={{ opacity: 0.4, scale: 0.99 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0.4, scale: 0.99 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="size-full object-cover object-top"
              />
            </AnimatePresence>
            <div className="pointer-events-none absolute top-3 right-3 inline-flex items-center gap-1.5 rounded-lg border border-white/15 bg-black/75 px-2.5 py-1 text-[11px] font-medium text-white opacity-90 sm:opacity-0 sm:group-hover:opacity-100 transition-opacity backdrop-blur-sm">
              <Maximize2 className="size-3" aria-hidden />
              Zoom
            </div>
          </div>
        </button>

        {/* Caption & navigation bar */}
        <div className="flex items-center justify-between gap-3 px-4 py-3 border-t border-border bg-card">
          <div className="min-w-0 flex flex-col gap-0.5">
            <p className="text-xs sm:text-sm font-medium text-foreground truncate">
              {activeShot.caption}
            </p>
            <p className="text-[11px] font-mono tabular-nums text-muted-foreground">
              Screen {activeIndex + 1} of {count}
            </p>
          </div>
          {count > 1 && (
            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={handlePrev}
                className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Previous screenshot"
              >
                <ChevronLeft className="size-4" aria-hidden />
              </button>
              <button
                type="button"
                onClick={handleNext}
                className="inline-flex size-8 items-center justify-center rounded-lg border border-border bg-background text-muted-foreground hover:text-foreground hover:bg-accent transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                aria-label="Next screenshot"
              >
                <ChevronRight className="size-4" aria-hidden />
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Clickable thumbnail strip */}
      {count > 1 && (
        <div
          className="grid grid-cols-2 sm:grid-cols-4 gap-2"
          role="tablist"
          aria-label="Project screenshots"
        >
          {screenshots.map((shot, idx) => {
            const isActive = idx === activeIndex;
            return (
              <button
                key={shot.src}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveIndex(idx)}
                className={cn(
                  "group relative rounded-lg border overflow-hidden text-left transition-all cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isActive
                    ? "border-primary ring-2 ring-primary/30"
                    : "border-border opacity-75 hover:opacity-100 hover:border-foreground/30"
                )}
              >
                <div className="aspect-video w-full bg-muted overflow-hidden">
                  <img
                    src={shot.src}
                    alt={shot.alt}
                    className="size-full object-cover object-top"
                  />
                </div>
                <div className="px-2 py-1.5 bg-card border-t border-border">
                  <p className="text-[10px] font-medium text-muted-foreground group-hover:text-foreground truncate">
                    {idx + 1}. {shot.caption.split("&")[0].trim()}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox modal rendered in a portal so ancestor BlurFade filters never clip fixed positioning */}
      {isLightboxOpen &&
        typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            <motion.div
              key="lightbox-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.16 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4 sm:p-6"
              role="dialog"
              aria-modal="true"
              aria-label={activeShot.caption}
              onClick={() => setIsLightboxOpen(false)}
            >
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.18, ease: "easeOut" }}
                className="relative w-full max-w-5xl rounded-2xl border border-white/15 bg-zinc-950 overflow-hidden shadow-2xl"
                onClick={(e) => e.stopPropagation()}
              >
                <div className="flex items-center justify-between gap-4 px-4 py-3 border-b border-white/10">
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-zinc-100 truncate">
                      {activeShot.caption}
                    </p>
                    <p className="text-[11px] font-mono tabular-nums text-zinc-400">
                      {activeIndex + 1} / {count} · Press Esc to close
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setIsLightboxOpen(false)}
                    className="inline-flex size-8 shrink-0 items-center justify-center rounded-lg border border-white/15 bg-zinc-900 text-zinc-300 hover:text-white hover:bg-zinc-800 transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    aria-label="Close lightbox"
                  >
                    <X className="size-4" aria-hidden />
                  </button>
                </div>

                <div className="relative bg-black flex items-center justify-center">
                  <img
                    src={activeShot.src}
                    alt={activeShot.alt}
                    className="w-full max-h-[75vh] object-contain"
                  />
                  {count > 1 && (
                    <>
                      <button
                        type="button"
                        onClick={handlePrev}
                        className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white hover:bg-black transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        aria-label="Previous screenshot"
                      >
                        <ChevronLeft className="size-5" aria-hidden />
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex size-10 items-center justify-center rounded-full border border-white/15 bg-black/75 text-white hover:bg-black transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        aria-label="Next screenshot"
                      >
                        <ChevronRight className="size-5" aria-hidden />
                      </button>
                    </>
                  )}
                </div>
              </motion.div>
            </motion.div>
          </AnimatePresence>,
          document.body
        )}
    </div>
  );
}
