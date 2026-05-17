"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Maximize2, X } from "lucide-react";

/**
 * Treatment 02 — the Akuvox certificate gallery. The page's signature moment.
 *
 * Asset note: the source (agents/sapphire/assets/certificates/Certified
 * installer.jpeg, 1024x559) is a PHOTOGRAPH of the physically-framed
 * certificate on a desk — it already carries its own wood frame. So we do
 * NOT add a decorative gallery frame (that would double-frame it). Instead
 * the photograph is presented directly, seated on the light field with a
 * hairline border and a soft drop shadow — "here is the real certificate,
 * on our wall." For a literal mat-and-bezel gallery treatment a flat scan of
 * the certificate document would be needed (flagged for Sol).
 *
 * Lightbox accessibility (per the approved Treatment 02 requirements):
 *   - Esc key closes
 *   - clicking the backdrop closes
 *   - explicit ✕ close button
 *   - focus is trapped inside the dialog while open, and restored on close
 *   - body scroll is locked while open
 *   - role="dialog" aria-modal, labelled by the caption
 *   - open animation 240ms (scale + fade), respects reduced-motion
 *
 * The lightbox caps the image at its natural 1024px width so it is never
 * upscaled. A higher-res scan would be required for a true full-bleed zoom.
 */
interface CertGalleryProps {
  image: { src: string; width: number; height: number; alt: string };
  certNumber: string;
  certDate: string;
}

export function CertGallery({ image, certNumber, certDate }: CertGalleryProps) {
  const [open, setOpen] = useState(false);
  const reduced = useReducedMotion();
  const dialogRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const close = useCallback(() => setOpen(false), []);

  // Esc to close + focus trap + body scroll lock, all gated on `open`.
  useEffect(() => {
    if (!open) return;

    const previouslyFocused = document.activeElement as HTMLElement | null;
    const { body } = document;
    const priorOverflow = body.style.overflow;
    body.style.overflow = "hidden";

    // Move focus into the dialog (the close button).
    const focusables = () =>
      dialogRef.current?.querySelectorAll<HTMLElement>(
        'button, [href], [tabindex]:not([tabindex="-1"])'
      );
    focusables()?.[0]?.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        close();
        return;
      }
      if (e.key !== "Tab") return;
      const els = focusables();
      if (!els || els.length === 0) return;
      const first = els[0];
      const last = els[els.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      body.style.overflow = priorOverflow;
      // Restore focus to the trigger on close.
      (previouslyFocused ?? triggerRef.current)?.focus?.();
    };
  }, [open, close]);

  return (
    <>
      {/* ---- Resting state: the certificate photograph (a button) ---- */}
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        className="group block w-full max-w-[600px] text-left outline-none"
        aria-label="View the full Akuvox Certified Installer certificate"
      >
        <span className="block overflow-hidden rounded-[4px] shadow-[0_24px_50px_-24px_rgba(10,14,26,0.45)] ring-1 ring-ink/10 transition-transform duration-300 ease-house group-hover:-translate-y-1 group-focus-visible:-translate-y-1">
          <Image
            src={image.src}
            width={image.width}
            height={image.height}
            alt={image.alt}
            sizes="(max-width: 768px) 90vw, 600px"
            className="h-auto w-full"
          />
        </span>
        {/* zoom cue */}
        <span className="mt-4 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.16em] text-gold transition-colors duration-200 group-hover:text-gold-bright group-focus-visible:text-gold-bright">
          <Maximize2 className="h-3.5 w-3.5" strokeWidth={2.2} />
          Click to view the full certificate
        </span>
      </button>

      {/* ---- Lightbox ---- */}
      <AnimatePresence>
        {open ? (
          <motion.div
            className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-8"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: reduced ? 0 : 0.2 }}
          >
            {/* backdrop — click closes */}
            <div
              className="absolute inset-0 bg-ink/85 backdrop-blur-sm"
              onClick={close}
              aria-hidden
            />

            {/* dialog */}
            <motion.div
              ref={dialogRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Akuvox Certified Installer certificate, number ${certNumber}, issued ${certDate}`}
              className="relative z-[1] w-full max-w-[1024px]"
              initial={{
                opacity: 0,
                scale: reduced ? 1 : 0.96,
                y: reduced ? 0 : 8,
              }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: reduced ? 1 : 0.98, y: 0 }}
              transition={{
                duration: reduced ? 0 : 0.24,
                ease: [0.32, 0.72, 0, 1],
              }}
            >
              {/* mono caption bar — cert number AND issue date */}
              <div className="mb-3 flex items-center justify-between gap-4">
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-gold sm:text-[12px]">
                  <span className="tabular-nums">
                    Akuvox Certified Installer · {certNumber} · {certDate}
                  </span>
                </p>
                <button
                  type="button"
                  onClick={close}
                  aria-label="Close certificate viewer"
                  className="flex h-9 w-9 flex-none items-center justify-center rounded-full border border-white/20 text-white/70 outline-none transition-colors duration-200 hover:border-gold/50 hover:text-white focus-visible:border-gold focus-visible:text-white"
                >
                  <X className="h-4 w-4" strokeWidth={2.2} />
                </button>
              </div>

              {/* the enlarged certificate, capped at natural width */}
              <div className="overflow-hidden rounded-[4px] ring-1 ring-white/12">
                <Image
                  src={image.src}
                  width={image.width}
                  height={image.height}
                  alt={image.alt}
                  sizes="(max-width: 1024px) 92vw, 1024px"
                  className="h-auto w-full"
                  priority
                />
              </div>
              <p className="mt-3 text-center font-mono text-[10.5px] uppercase tracking-[0.14em] text-white/40">
                Press Esc or click outside to close
              </p>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
