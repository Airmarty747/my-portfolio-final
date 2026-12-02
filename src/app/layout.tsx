import type { Metadata } from 'next';
import { Archivo, B612_Mono } from 'next/font/google';
import './globals.css';
import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import { profile } from '@/data/profile';

const archivo = Archivo({
  variable: '--font-archivo',
  subsets: ['latin'],
  axes: ['wdth'],
});

const b612Mono = B612_Mono({
  variable: '--font-b612-mono',
  subsets: ['latin'],
  weight: ['400', '700'],
});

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
  return (
    <html lang="en" className={`${archivo.variable} ${b612Mono.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-paper text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 bg-sheet px-3 py-2 border border-ink"
        >
          Skip to content
        </a>
        <Navbar />
        <main id="main" className="flex-1">
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
