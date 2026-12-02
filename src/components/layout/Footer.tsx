import { profile } from '@/data/profile';

export default function Footer() {
  const links = [
    { label: 'GitHub', href: profile.github },
    { label: 'LinkedIn', href: profile.linkedin },
    { label: 'Email', href: profile.email ? `mailto:${profile.email}` : null },
  ].filter((l): l is { label: string; href: string } => Boolean(l.href));

  return (
    <footer className="border-t border-ink mt-24 bg-chrome">
      <div className="max-w-6xl mx-auto px-6 py-8 flex flex-col gap-4 md:flex-row md:items-center md:justify-between text-sm text-graphite">
        <p>
          © {new Date().getFullYear()} {profile.name}
        </p>
        <nav aria-label="Contact" className="flex flex-wrap gap-x-6 gap-y-2">
          {links.map((l) => (
            <a key={l.label} href={l.href} className="hover:text-ink underline-offset-4 hover:underline">
              {l.label}
            </a>
          ))}
          <a href={profile.siteSource} className="hover:text-ink underline-offset-4 hover:underline">
            Site source
          </a>
        </nav>
      </div>
    </footer>
  );
}
