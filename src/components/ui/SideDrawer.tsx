'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  /** Short line above the title, e.g. "ENG-01 / Product design". */
  label?: string;
  children: ReactNode;
}

export default function SideDrawer({ isOpen, onClose, title, label, children }: SideDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll and move focus into the panel while open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = prevOverflow;
      previous?.focus();
    };
  }, [isOpen]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end">
      <div className="fixed inset-0 bg-ink/60" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="drawer-panel relative z-10 w-full md:w-3/5 lg:w-1/2 bg-bg h-full flex flex-col border-l border-ink"
      >
        <div className="px-6 py-5 bg-ink text-[#f5f4f0] flex items-start justify-between gap-4">
          <div>
            {label && <p className="meta text-[#c9c6bc]">{label}</p>}
            <h2 id="drawer-title" className="display text-2xl md:text-3xl mt-2">
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="w-9 h-9 shrink-0 flex items-center justify-center border border-[#5b636d] hover:bg-interact hover:border-interact hover:text-ink"
            aria-label="Close"
          >
            <X size={18} aria-hidden="true" />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">{children}</div>
      </div>
    </div>
  );
}
