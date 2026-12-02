import Link from 'next/link';
import { profile } from '@/data/profile';
import { engineeringProjects } from '@/data/engineeringProjects';
import { managementProjects } from '@/data/managementProjects';
import { experience, education } from '@/data/experience';

const grid = 'grid grid-cols-1 md:grid-cols-12 md:gap-x-6';

/** Swiss section opener: accent number and a small label in the left rail, heading on the right. */
function SectionHead({ n, label, title, id }: { n: string; label: string; title: string; id: string }) {
  return (
    <div className={`${grid} border-t-2 border-ink pt-6 mb-8`}>
      <div className="md:col-span-3">
        <div className="text-[13px] font-semibold text-accent">{n}</div>
        <p className="meta text-label mt-1">{label}</p>
      </div>
      <h2 id={id} className="md:col-span-9 display text-4xl md:text-5xl mt-2 md:mt-0">
        {title}
      </h2>
    </div>
  );
}

export default function HomePage() {
  const featured = [
    { kind: 'Engineering', ref: engineeringProjects[0].code, href: `/engineering#${engineeringProjects[0].id}`, project: engineeringProjects[0] },
    { kind: 'Research', ref: engineeringProjects[1].code, href: `/engineering#${engineeringProjects[1].id}`, project: engineeringProjects[1] },
    { kind: 'Programs', ref: 'Case study 01', href: `/management#${managementProjects[0].id}`, project: managementProjects[0] },
  ];
  // Revision letters run oldest = A, so the newest role carries the highest letter.
  const revisions = experience.map((e, i) => ({ ...e, rev: String.fromCharCode(65 + experience.length - 1 - i) }));

  const titleBlock: [string, string][] = [
    ['Seeking', profile.seeking],
    ['Discipline', 'Mechanical engineering, process improvement'],
    ['Degree', 'B.S.M.E., Utah Valley University, magna cum laude'],
    ['Patent', 'US 12,551,774, covering the product I designed'],
    ['Published', 'SPE ANTEC 2025'],
    ['Based in', profile.location],
  ];

  return (
    <div className="theme-blend bg-bg flex-1">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-16 pb-20">
        {/* Masthead */}
        <div className="meta grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1 py-5 border-b-2 border-ink">
          <span>Portfolio / 2026</span>
          <span>Mechanical & process engineering</span>
          <span>{profile.location}</span>
          <span className="md:text-right">martymartinson.com</span>
        </div>

        {/* Hero: Swiss type set on a blueprint sheet with a title block */}
        <section aria-labelledby="hero-title" className="mt-8 border border-ink drafting-grid grid lg:grid-cols-12">
          <div className="lg:col-span-8 px-5 sm:px-10 pt-10 pb-10 sm:pt-14 flex flex-col gap-7">
            <p className="meta text-label">00 // Portfolio</p>
            <h1 id="hero-title" className="display text-[64px] sm:text-[110px] lg:text-[140px] leading-[0.86]">
              Marty
              <br />
              Martinson
            </h1>
            <p className="font-serif italic text-2xl sm:text-[28px] leading-snug max-w-2xl">{profile.headline}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/engineering" className="btn bg-ink text-white hover:bg-interact hover:text-ink">
                View engineering →
              </Link>
              <Link href="/management" className="btn bg-white hover:bg-interact">
                View programs →
              </Link>
            </div>
          </div>

          <div className="lg:col-span-4 border-t lg:border-t-0 lg:border-l border-ink bg-white flex flex-col">
            <figure className="m-0 border-b border-ink">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={profile.photo} alt={`Portrait of ${profile.name}`} className="w-full aspect-[4/3] object-cover object-top" />
              <figcaption className="meta text-label px-4 py-2 border-t border-ink">Fig. 1: {profile.fullName}</figcaption>
            </figure>
            <dl className="text-[13px] mt-auto">
              {titleBlock.map(([k, v], i) => (
                <div
                  key={k}
                  className={`grid grid-cols-[96px_1fr] gap-3 px-4 py-2.5 border-b border-ink last:border-b-0 ${
                    i === 0 ? 'bg-ink text-white' : ''
                  }`}
                >
                  <dt className={`meta pt-0.5 ${i === 0 ? 'text-white/70' : 'text-label'}`}>{k}</dt>
                  <dd className="font-mono leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* Summary */}
        <section className={`${grid} py-14`} aria-label="Summary">
          <div className="md:col-span-3">
            <div className="text-[13px] font-semibold text-accent">01</div>
            <p className="meta text-label mt-1">Summary</p>
          </div>
          <p className="md:col-span-9 font-serif text-[22px] sm:text-[26px] leading-[1.4] max-w-[900px] mt-2 md:mt-0">
            {profile.intro}
          </p>
        </section>

        {/* Selected work */}
        <section aria-labelledby="work-title">
          <SectionHead n="02" label="Selected work" title="Work that shipped" id="work-title" />
          <div className="grid md:grid-cols-3 gap-x-6 gap-y-10">
            {featured.map(({ kind, ref, href, project }) => (
              <Link key={project.id} href={href} className="group block border-t border-ink pt-4">
                <p className="meta flex justify-between gap-3">
                  <span className={kind === 'Programs' ? 'text-accent' : 'text-label'}>{kind}</span>
                  <span className="text-label">{ref}</span>
                </p>
                <h3 className="display text-[28px] leading-tight mt-3 group-hover:text-interact">{project.title}</h3>
                <p className="text-[15px] leading-[1.6] text-muted mt-3">{project.shortDescription}</p>
                <span className="meta inline-block mt-4 border-b border-ink group-hover:text-interact group-hover:border-interact">
                  Read more →
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* Experience as a revision table */}
        <section aria-labelledby="exp-title" className="mt-20">
          <SectionHead n="03" label="Revision history" title="Experience" id="exp-title" />
          <div className={grid}>
            <div className="md:col-start-4 md:col-span-9 overflow-x-auto border border-ink bg-white">
              <table className="w-full text-[14px] min-w-[620px] border-collapse">
                <thead>
                  <tr className="border-b border-ink text-left">
                    <th scope="col" className="meta text-label px-4 py-2.5 w-14">Rev</th>
                    <th scope="col" className="meta text-label px-4 py-2.5 w-48">Dates</th>
                    <th scope="col" className="meta text-label px-4 py-2.5">Role</th>
                  </tr>
                </thead>
                <tbody>
                  {revisions.map((r, i) => (
                    <tr key={`${r.role}-${r.start}`} className="border-b border-rule-soft last:border-b-0 align-top">
                      <td className={`px-4 py-4 font-mono ${i === 0 ? 'text-interact font-semibold' : ''}`}>{r.rev}</td>
                      <td className="px-4 py-4 font-mono text-[12px] text-label whitespace-nowrap">
                        {r.start} – {r.end}
                      </td>
                      <td className="px-4 py-4">
                        <p className="font-bold text-[16px] tracking-tight">{r.role}</p>
                        <p className="text-muted">{r.organization}</p>
                        <ul className="mt-2 space-y-1">
                          {r.highlights.map((h) => (
                            <li key={h} className="pl-4 relative before:content-['–'] before:absolute before:left-0 before:text-label">
                              {h}
                            </li>
                          ))}
                        </ul>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="md:col-start-4 md:col-span-9 mt-5 text-[15px]">
              <span className="font-bold">{education.degree}</span>, {education.school}. {education.detail}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
