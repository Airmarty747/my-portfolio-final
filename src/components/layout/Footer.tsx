import { profile } from '@/data/profile';

export default function Footer() {
  const links = [
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : null },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'GitHub', href: profile.github },
    { label: 'Site source', href: profile.siteSource },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  return (
    <footer className="theme-blend bg-chrome text-white/70">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-10 py-8 grid gap-4 md:grid-cols-12 md:items-baseline">
        <p className="md:col-span-4 font-display font-bold text-white text-lg tracking-tight">{profile.fullName}</p>
        <p className="md:col-span-3 meta">
          {profile.location} / © {new Date().getFullYear()}
        </p>
        <nav aria-label="Contact" className="md:col-span-5 flex flex-wrap gap-x-6 gap-y-2 md:justify-end">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="meta hover:text-interact">
              {l.label}
            </a>
          ))}
        </nav>
      </div>
    </footer>
  );
}
