'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '@/data/profile';

const links = [
  { name: 'Engineering', href: '/engineering' },
  { name: 'Programs', href: '/management' },
  { name: 'About', href: '/about' },
];

export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full bg-chrome/95 backdrop-blur border-b border-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-2 sm:py-0 sm:h-14 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <Link href="/" className="wide font-semibold text-ink whitespace-nowrap">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-1 sm:gap-2 -mx-2.5 sm:mx-0">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`text-sm px-2.5 py-1.5 border-b-2 transition-colors whitespace-nowrap ${
                  isActive
                    ? 'border-eng text-ink font-semibold'
                    : 'border-transparent text-graphite hover:text-ink'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </header>
  );
}
