import type { Metadata } from 'next';
import { profile } from '@/data/profile';
import { education, toolkit } from '@/data/experience';
import SpecTable from '@/components/ui/SpecTable';

export const metadata: Metadata = {
  title: 'About',
};

const grid = 'grid grid-cols-1 md:grid-cols-12 md:gap-x-6';

export default function AboutPage() {
  const contacts = [
    { label: 'Email', value: profile.email, href: profile.email ? `mailto:${profile.email}` : null },
    { label: 'LinkedIn', value: profile.linkedin?.replace(/^https?:\/\/(www\.)?/, '').replace(/\/$/, ''), href: profile.linkedin },
    { label: 'GitHub', value: profile.github.replace(/^https?:\/\//, ''), href: profile.github },
    { label: 'Résumé', value: 'Download PDF', href: profile.resume },
  ].filter((c) => c.href);

  return (
    <div className="theme-blend bg-bg flex-1">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-16 pb-20">
        <div className="meta grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1 py-5 border-b-2 border-ink">
          <span>About</span>
          <span>{profile.fullName}</span>
          <span>{profile.location}</span>
          <span className="md:text-right">{profile.seeking}</span>
        </div>

        <div className={`${grid} pt-12 gap-y-10`}>
          {/* Left rail: portrait, contact, education */}
          <aside className="md:col-span-4 lg:col-span-3 md:self-start md:sticky md:top-20 flex flex-col border border-ink bg-white">
            <figure className="m-0 border-b border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="w-full aspect-square object-cover" />
              <figcaption className="meta text-label px-4 py-2 border-t border-ink">Fig. 1: {profile.fullName}</figcaption>
            </figure>
            <dl className="text-[13px]">
              {contacts.map((c) => (
                <div key={c.label} className="px-4 py-2.5 border-b border-rule-soft">
                  <dt className="meta text-label">{c.label}</dt>
                  <dd className="font-mono mt-1 break-all">
                    <a href={c.href!} className="underline underline-offset-4 hover:text-interact">
                      {c.value}
                    </a>
                  </dd>
                </div>
              ))}
            </dl>
            <div className="px-4 py-3 bg-ink text-white">
              <div className="meta text-white/70">Education</div>
              <p className="font-bold mt-1">{education.degree}</p>
              <p className="text-[13px]">{education.school}</p>
              <p className="text-[13px] text-white/70 mt-1">{education.detail}</p>
            </div>
          </aside>

          {/* Narrative */}
          <div className="md:col-span-8 lg:col-span-9 flex flex-col gap-12">
            <div>
              <p className="meta text-label">00 // About</p>
              <h1 className="display text-6xl sm:text-8xl lg:text-[120px] leading-[0.86] mt-4">
                Builds and
                <br />
                fixes systems.
              </h1>
            </div>

            <p className="font-serif text-[24px] sm:text-[28px] leading-[1.35] max-w-[860px]">
              I’m Marty, a mechanical engineer who ended up running projects as much as designing them. What ties it
              together is fixing how work gets done: hardware, processes, and the teams that run them.
            </p>

            <div className="grid lg:grid-cols-2 gap-x-10 gap-y-5 text-[17px] leading-[1.6] max-w-[1000px]">
              <p>
                Since my first semester at Utah Valley University I’ve been the engineer on Verdikt, a startup trail ski
                that went from hand sketches to a six-version SolidWorks assembly, FEA, a full-scale prototype and a
                granted patent.
              </p>
              <p>
                I joined UVU’s project-based learning program as a project manager in 2024. Today I run its portfolio
                of 35+ client projects a year and train the 17 project managers who deliver them, for clients ranging
                from Moxtek and NuSkin to local startups.
              </p>
              <p>
                At e2i I replaced guess-based schedule and budget estimates with a forecasting model built from a year
                of project data, and added standard templates and phase gates so projects launch faster and more
                predictably. At Hansen Innovations I cut prototype cost and weight 20% and redesigned assemblies to be
                cheaper and easier to manufacture.
              </p>
              <p>
                On the research side I co-authored and co-presented a study of carbon-fiber reinforcement in 3D-printed
                polymers at SPE ANTEC 2025. In my own time I write embedded firmware; my current build is a handheld
                chord synthesizer on an ESP32-S3.
              </p>
            </div>

            {/* What I'm looking for, as a title block */}
            <section aria-labelledby="seeking-title" className="border border-ink bg-white grid sm:grid-cols-4">
              <div className="sm:col-span-1 bg-ink text-white px-5 py-4">
                <h2 id="seeking-title" className="meta text-white/70">
                  Seeking
                </h2>
                <p className="font-mono mt-2 text-interact">Next role</p>
              </div>
              <p className="sm:col-span-3 px-5 py-4 display text-2xl sm:text-3xl leading-tight">
                A continuous improvement, process or manufacturing engineering role, where the hardware and the process
                behind it both matter.
              </p>
            </section>

            {/* Toolkit as a spec sheet */}
            <section aria-labelledby="toolkit-title">
              <div className="flex items-baseline justify-between border-t-2 border-ink pt-5 mb-5">
                <h2 id="toolkit-title" className="display text-3xl">
                  Toolkit
                </h2>
                <span className="meta text-label">01 // Specification</span>
              </div>
              <SpecTable rows={toolkit.map((t) => ({ label: t.group, value: t.items.join(', ') }))} />
            </section>

            <section aria-labelledby="outside-title" className="border-t border-ink pt-5 max-w-[760px]">
              <h2 id="outside-title" className="display text-2xl">
                Outside work
              </h2>
              <p className="mt-2 text-[17px] leading-[1.6] text-muted">
                Family comes first. After that you’ll usually find me 3D printing and painting miniatures, prototyping
                tabletop games, or out on a trail.
              </p>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
