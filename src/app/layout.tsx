import type { Metadata } from 'next';
import { DM_Sans, Inter, JetBrains_Mono, Newsreader, Space_Grotesk } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { profile } from '@/data/profile';

// Technical Blueprint faces
const spaceGrotesk = Space_Grotesk({ variable: '--nf-space', subsets: ['latin'], weight: ['400', '500', '600', '700'] });
const inter = Inter({ variable: '--nf-inter', subsets: ['latin'] });
const jetbrains = JetBrains_Mono({ variable: '--nf-jet', subsets: ['latin'], weight: ['400', '500', '600'] });
// Swiss Editorial faces
const dmSans = DM_Sans({ variable: '--nf-dm', subsets: ['latin'] });
const newsreader = Newsreader({ variable: '--nf-news', subsets: ['latin'], style: ['normal', 'italic'] });

export const metadata: Metadata = {
  metadataBase: new URL(profile.siteUrl),
  title: {
    default: `${profile.name} | Mechanical & Process Engineering`,
    template: `%s | ${profile.name}`,
  },
  description: profile.headline,
  openGraph: {
    title: `${profile.name} | Mechanical & Process Engineering`,
    description: profile.headline,
    url: profile.siteUrl,
    images: [profile.photo],
  },
};

export default function RootLayout({ children }: LayoutProps<'/'>) {
  const fonts = [spaceGrotesk, inter, jetbrains, dmSans, newsreader].map((f) => f.variable).join(' ');
  return (
    <html lang="en" className={`${fonts} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-bg text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 bg-white px-3 py-2 border border-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1 flex flex-col">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
