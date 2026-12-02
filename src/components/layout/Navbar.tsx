'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { profile } from '@/data/profile';

const links = [
  { name: 'Engineering', href: '/engineering' },
  { name: 'Programs', href: '/management' },
  { name: 'About', href: '/about' },
];

// Black bar shared by every page; it sits above all three styles.
export default function Navbar() {
  const pathname = usePathname();

  return (
    <header className="theme-blend relative sm:sticky top-0 z-40 w-full bg-chrome text-white">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-2 sm:py-0 sm:h-14 flex flex-wrap items-center justify-between gap-x-6 gap-y-1">
        <Link href="/" className="font-display text-lg font-bold tracking-tight whitespace-nowrap hover:text-interact">
          {profile.name}
        </Link>
        <nav aria-label="Main" className="flex items-center gap-5 sm:gap-8">
          {links.map((link) => {
            const isActive = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isActive ? 'page' : undefined}
                className={`meta py-1.5 border-b-2 transition-colors ${
                  isActive ? 'border-white text-white' : 'border-transparent text-white/70 hover:text-interact'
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
