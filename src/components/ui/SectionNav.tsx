'use client';

import { useEffect, useState } from 'react';

interface SectionNavProps {
  items: { id: string; label: string }[];
}

/**
 * Sticky in-page contents bar. Highlights the section currently on screen so
 * long editorial pages stay easy to move around.
 */
export default function SectionNav({ items }: SectionNavProps) {
  const [active, setActive] = useState(items[0]?.id);

  useEffect(() => {
    const sections = items
      .map((i) => document.getElementById(i.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A section counts as current once it reaches the band just under the sticky bars.
      { rootMargin: '-140px 0px -55% 0px' },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, [items]);

  return (
    <nav
      aria-label="On this page"
      className="sticky top-0 sm:top-14 z-30 bg-bg/95 backdrop-blur border-b border-ink"
    >
      <ol className="flex gap-1 overflow-x-auto py-2 -mx-1">
        {items.map((item, i) => {
          const isActive = active === item.id;
          return (
            <li key={item.id} className="shrink-0">
              <a
                href={`#${item.id}`}
                aria-current={isActive ? 'location' : undefined}
                className={`flex items-baseline gap-2 px-3 py-2 text-[14px] whitespace-nowrap transition-colors ${
                  isActive ? 'bg-ink text-bg' : 'text-ink hover:bg-surface'
                }`}
              >
                <span className={`text-[12px] font-semibold ${isActive ? 'text-bg/70' : 'text-accent'}`}>
                  {String(i + 1).padStart(2, '0')}
                </span>
                {item.label}
              </a>
            </li>
          );
        })}
        <li className="shrink-0 ml-auto">
          <a href="#top" className="block px-3 py-2 text-[14px] text-muted hover:text-ink">
            Back to top ↑
          </a>
        </li>
      </ol>
    </nav>
  );
}
