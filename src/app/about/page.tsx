import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { education, toolkit } from '@/data/experience';

export const metadata: Metadata = {
  title: 'About',
};

export default function AboutPage() {
  const contacts = [
    { label: 'Email', value: profile.email, href: profile.email ? `mailto:${profile.email}` : null },
    { label: 'LinkedIn', value: profile.linkedin?.replace(/^https?:\/\/(www\.)?/, ''), href: profile.linkedin },
    { label: 'GitHub', value: profile.github.replace(/^https?:\/\//, ''), href: profile.github },
    { label: 'Résumé', value: 'Download PDF', href: profile.resume },
  ].filter((c) => c.href);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16 grid gap-12 md:grid-cols-12">
      <div className="md:col-span-7 space-y-6">
        <h1 className="wide text-3xl md:text-5xl font-bold tracking-tight">About</h1>
        <div className="space-y-4 text-lg leading-relaxed max-w-prose">
          <p>
            I’m Marty, a mechanical engineer who ended up running projects as much as designing them. Since my first
            semester at Utah Valley University I’ve been the engineer on Verdikt, a startup trail ski that went from
            hand sketches to a six-version SolidWorks assembly, FEA, a full-scale prototype and a granted patent.
          </p>
          <p>
            Alongside that I joined UVU’s project-based learning program as a project manager in 2024. Today I run its
            portfolio of 35+ client projects a year and train the 17 project managers who deliver them, for clients
            ranging from Moxtek and NuSkin to local startups.
          </p>
          <p>
            On the research side I co-authored and co-presented a study of carbon-fiber reinforcement in 3D-printed
            polymers at SPE ANTEC 2025. In my own time I write embedded firmware; my current build is a handheld
            chord synthesizer on an ESP32-S3.
          </p>
          <p>
            What ties it together is fixing how work gets done. At e2i I replaced guess-based schedule and budget
            estimates with a forecasting model built from a year of project data, and added standard templates and
            phase gates so projects launch faster and more predictably. At Hansen Innovations I cut prototype cost and weight 20% and redesigned
            assemblies to be cheaper and easier to manufacture.
          </p>
          <p>
            I’m looking for a <strong>continuous improvement, process or manufacturing engineering</strong> role,
            where the hardware and the process behind it both matter.
          </p>
        </div>

        <section className="pt-6">
          <h2 className="wide text-xl font-bold">Outside work</h2>
          <p className="mt-2 leading-relaxed max-w-prose text-graphite">
            Family comes first. After that you’ll usually find me 3D printing and painting miniatures, prototyping
            tabletop games, or out on a trail.
          </p>
        </section>
      </div>

      <aside className="md:col-span-5 space-y-8">
        <figure className="border-2 border-ink bg-sheet p-2 max-w-xs">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="w-full aspect-square object-cover" />
        </figure>

        <section className="border-2 border-ink bg-sheet">
          <h2 className="px-4 py-2 border-b border-ink font-semibold">Contact</h2>
          <dl className="text-sm">
            {contacts.map((c) => (
              <div key={c.label} className="flex gap-4 px-4 py-2 border-b border-grid last:border-b-0">
                <dt className="w-20 shrink-0 text-graphite">{c.label}</dt>
                <dd className="font-mono text-[0.8rem] break-all">
                  <a href={c.href!} className="underline underline-offset-4 hover:text-eng">
                    {c.value}
                  </a>
                </dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="border-2 border-ink bg-sheet">
          <h2 className="px-4 py-2 border-b border-ink font-semibold">Education</h2>
          <div className="px-4 py-3 text-sm">
            <p className="font-semibold">{education.degree}</p>
            <p>{education.school}</p>
            <p className="text-graphite mt-1">{education.detail}</p>
          </div>
        </section>

        <section className="border-2 border-ink bg-sheet">
          <h2 className="px-4 py-2 border-b border-ink font-semibold">Toolkit</h2>
          <dl className="text-sm">
            {toolkit.map((t) => (
              <div key={t.group} className="px-4 py-3 border-b border-grid last:border-b-0">
                <dt className="text-graphite">{t.group}</dt>
                <dd className="mt-1">{t.items.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </section>
      </aside>
    </div>
  );
}
