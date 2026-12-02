'use client';

import { useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { ProjectImage } from '@/types';

interface ImageCarouselProps {
  images: ProjectImage[];
  altTitle: string;
  /** Taller frame for the drawer. */
  size?: 'card' | 'large';
}

// Figures are shown whole (object-contain) on a white plate, like a figure in a report:
// most are CAD renders, plots or SEM images that should not be cropped.
export default function ImageCarousel({ images, altTitle, size = 'card' }: ImageCarouselProps) {
  const [index, setIndex] = useState(0);
  if (!images || images.length === 0) return null;

  const count = images.length;
  const current = images[index];
  const go = (delta: number) => setIndex((i) => (i + delta + count) % count);
  const isDiagram = current.src.endsWith('.svg');

  return (
    <figure className="border border-ink bg-sheet">
      <div
        className={`relative ${size === 'large' ? 'h-72 md:h-96' : 'h-60 md:h-72'} ${
          isDiagram ? 'bg-[#10294a]' : 'bg-white'
        }`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={current.src}
          alt={`${altTitle}: ${current.caption}`}
          className={`w-full h-full ${isDiagram ? 'object-contain' : 'object-contain p-3'}`}
        />
        {count > 1 && (
          <>
            <button
              type="button"
              onClick={() => go(-1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 bg-sheet/90 border border-ink text-ink p-1.5 hover:bg-sheet"
              aria-label="Previous figure"
            >
              <ChevronLeft size={18} />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 bg-sheet/90 border border-ink text-ink p-1.5 hover:bg-sheet"
              aria-label="Next figure"
            >
              <ChevronRight size={18} />
            </button>
          </>
        )}
      </div>
      <figcaption className="flex items-start justify-between gap-4 border-t border-ink px-3 py-2 text-xs text-graphite">
        <span>{current.caption}</span>
        {count > 1 && (
          <span className="font-mono shrink-0 text-ink" aria-live="polite">
            Fig. {index + 1}/{count}
          </span>
        )}
      </figcaption>
    </figure>
  );
}
