'use client';

import { useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Minus, Plus, X, ZoomIn } from 'lucide-react';
import { ProjectImage } from '@/types';

interface ImageCarouselProps {
  images: ProjectImage[];
  altTitle: string;
  /** Drawing reference shown in the zoom view, e.g. ENG-01. */
  code?: string;
  size?: 'card' | 'large';
}

const ZOOMS = [1, 1.5, 2, 3];

/** Figure panel from the Technical Blueprint guide: hairline frame, figure label, zoom button. */
export default function ImageCarousel({ images, altTitle, code, size = 'card' }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  const [zoomOpen, setZoomOpen] = useState(false);
  if (!images || images.length === 0) return null;

  const count = images.length;
  const current = images[index];
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);

  return (
    <>
      <figure className="border border-ink bg-bg">
        <div className={`relative ${size === 'large' ? 'h-72 md:h-[26rem]' : 'h-64 md:h-80'}`}>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={current.src} alt={`${altTitle}: ${current.caption}`} className="w-full h-full object-contain p-4 pt-10 mix-blend-multiply" />
          <span className="meta absolute top-3 left-3 text-label">
            Fig. {index + 1}
            {count > 1 ? ` / ${count}` : ''}
          </span>
          <button
            type="button"
            onClick={() => setZoomOpen(true)}
            aria-label={`Open zoom view of figure ${index + 1}`}
            className="absolute top-2 right-2 w-9 h-9 flex items-center justify-center border border-ink bg-bg hover:bg-interact"
          >
            <ZoomIn size={16} aria-hidden="true" />
          </button>
          {count > 1 && (
            <div className="absolute bottom-2 right-2 flex">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous figure"
                className="w-9 h-9 flex items-center justify-center border border-ink bg-bg hover:bg-interact"
              >
                <ChevronLeft size={16} aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next figure"
                className="w-9 h-9 -ml-px flex items-center justify-center border border-ink bg-bg hover:bg-interact"
              >
                <ChevronRight size={16} aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
        <figcaption className="border-t border-ink px-3 py-2 text-[13px] text-muted">{current.caption}</figcaption>
      </figure>
      {zoomOpen && (
        <ZoomView
          images={images}
          index={index}
          code={code}
          altTitle={altTitle}
          onIndex={setIndex}
          onClose={() => setZoomOpen(false)}
        />
      )}
    </>
  );
}

/** Schematic zoom modal: charcoal frame, drafting-paper field, zoom steps. */
function ZoomView({
  images,
  index,
  code,
  altTitle,
  onIndex,
  onClose,
}: {
  images: ProjectImage[];
  index: number;
  code?: string;
  altTitle: string;
  onIndex: (i: number) => void;
  onClose: () => void;
}) {
  const [zoom, setZoom] = useState(0);
  const closeRef = useRef<HTMLButtonElement>(null);
  const count = images.length;
  const current = images[index];

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prevOverflow;
      previous?.focus();
    };
  }, [onClose]);

  const step = (delta: number) => {
    setZoom(0);
    onIndex((index + delta + count) % count);
  };
  const ctl = 'w-9 h-9 flex items-center justify-center border border-[#5b636d] text-[#f5f4f0] hover:bg-interact hover:border-interact hover:text-ink';

  return (
    <div className="theme-blueprint fixed inset-0 z-[60] flex items-center justify-center p-2 sm:p-8">
      <div className="absolute inset-0 bg-ink/80" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${altTitle}, figure ${index + 1}`}
        className="relative w-full max-w-6xl h-full max-h-[90vh] bg-ink p-3 sm:p-5 flex flex-col"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3 text-[#f5f4f0]">
          <span className="meta">
            {code ? `${code} / ` : ''}Fig. {index + 1} of {count}
          </span>
          <div className="flex gap-2">
            {count > 1 && (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous figure" className={ctl}>
                  <ChevronLeft size={16} aria-hidden="true" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next figure" className={ctl}>
                  <ChevronRight size={16} aria-hidden="true" />
                </button>
              </>
            )}
            <button
              type="button"
              onClick={() => setZoom((z) => Math.max(0, z - 1))}
              aria-label="Zoom out"
              className={ctl}
            >
              <Minus size={16} aria-hidden="true" />
            </button>
            <span className="meta border border-[#5b636d] px-3 flex items-center text-[#f5f4f0]" aria-live="polite">
              {ZOOMS[zoom] * 100}%
            </span>
            <button
              type="button"
              onClick={() => setZoom((z) => Math.min(ZOOMS.length - 1, z + 1))}
              aria-label="Zoom in"
              className="w-9 h-9 flex items-center justify-center border border-interact bg-interact text-ink hover:bg-[#f5f4f0]"
            >
              <Plus size={16} aria-hidden="true" />
            </button>
            <button ref={closeRef} type="button" onClick={onClose} aria-label="Close zoom view" className={ctl}>
              <X size={16} aria-hidden="true" />
            </button>
          </div>
        </div>
        <div className="flex-1 min-h-0 overflow-auto bg-bg [background-image:linear-gradient(#e4e2da_1px,transparent_1px),linear-gradient(90deg,#e4e2da_1px,transparent_1px)] [background-size:12px_12px]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.src}
            alt={`${altTitle}: ${current.caption}`}
            style={{ width: `${ZOOMS[zoom] * 100}%`, maxWidth: 'none' }}
            className="h-auto mx-auto p-4 mix-blend-multiply"
          />
        </div>
        <p className="pt-3 text-[13px] text-[#c9c6bc]">{current.caption}</p>
      </div>
    </div>
  );
}
