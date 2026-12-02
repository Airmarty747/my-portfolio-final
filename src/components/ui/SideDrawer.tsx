'use client';

import { ReactNode, useEffect, useRef } from 'react';
import { X } from 'lucide-react';

interface SideDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  category?: string;
  accent?: 'eng' | 'redline';
  children: ReactNode;
}

export default function SideDrawer({ isOpen, onClose, title, category, accent = 'eng', children }: SideDrawerProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  // Lock body scroll and move focus into the panel while open.
  useEffect(() => {
    if (!isOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    document.body.style.overflow = 'hidden';
    closeRef.current?.focus();
    return () => {
      document.body.style.overflow = '';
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
      <div className="fixed inset-0 bg-ink/50" onClick={onClose} aria-hidden="true" />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
        className="drawer-panel relative z-10 w-full md:w-3/5 lg:w-1/2 bg-paper h-full flex flex-col border-l-2 border-ink"
      >
        <div className="px-6 py-5 border-b border-ink flex items-start justify-between gap-4 bg-sheet">
          <div>
            {category && (
              <p className={`text-sm ${accent === 'eng' ? 'text-eng' : 'text-redline'}`}>{category}</p>
            )}
            <h2 id="drawer-title" className="wide text-xl md:text-2xl font-bold mt-1">
              {title}
            </h2>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            className="p-1.5 border border-ink text-ink hover:bg-paper"
            aria-label="Close"
          >
            <X size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">{children}</div>
      </div>
    </div>
  );
}
