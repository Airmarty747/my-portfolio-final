import Link from 'next/link';
import { profile } from '@/data/profile';
import { engineeringProjects } from '@/data/engineeringProjects';
import { managementProjects } from '@/data/managementProjects';
import { experience, education } from '@/data/experience';

const zonesX = ['A', 'B', 'C', 'D', 'E', 'F'];
const zonesY = ['1', '2', '3', '4'];

export default function HomePage() {
  const featured = [
    { kind: 'Engineering', href: '/engineering', project: engineeringProjects[0] },
    { kind: 'Research', href: '/engineering', project: engineeringProjects[1] },
    { kind: 'Programs', href: '/management', project: managementProjects[0] },
  ];
  // Revision letters run oldest = A, so the newest role carries the highest letter.
  const revisions = experience.map((e, i) => ({ ...e, rev: String.fromCharCode(65 + experience.length - 1 - i) }));

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-10 md:py-14">
      {/* Hero: drawn as an engineering drawing sheet with zone markers and a title block */}
      <section aria-labelledby="hero-title" className="relative border-2 border-ink drafting-grid">
        <div className="hidden md:flex absolute inset-x-0 -top-6 justify-around font-mono text-xs text-graphite" aria-hidden="true">
          {zonesX.map((z) => (
            <span key={z}>{z}</span>
          ))}
        </div>
        <div className="hidden md:flex absolute inset-y-0 -left-5 flex-col justify-around font-mono text-xs text-graphite" aria-hidden="true">
          {zonesY.map((z) => (
            <span key={z}>{z}</span>
          ))}
        </div>

        <div className="m-2 md:m-3 border border-ink grid md:grid-cols-12">
          <div className="md:col-span-8 p-6 md:p-12 flex flex-col gap-6">
            <h1 id="hero-title" className="wide font-bold tracking-tight text-4xl sm:text-5xl md:text-7xl leading-[0.95]">
              {profile.fullName.split(' (')[0]}
              <br />
              <span className="text-graphite">“{profile.name.split(' ')[0]}”</span> Martinson
            </h1>
            <p className="text-lg md:text-xl leading-relaxed max-w-xl">{profile.headline}</p>
            <div className="flex flex-wrap gap-3">
              <Link href="/engineering" className="bg-ink text-paper px-5 py-2.5 font-semibold hover:bg-eng">
                See engineering work
              </Link>
              <Link
                href="/management"
                className="border border-ink bg-sheet px-5 py-2.5 font-semibold hover:bg-paper"
              >
                See program work
              </Link>
            </div>
          </div>

          {/* Title block */}
          <div className="md:col-span-4 md:self-end border-t md:border-t-0 md:border-l border-ink bg-sheet">
            <table className="w-full text-sm">
              <caption className="sr-only">Summary</caption>
              <tbody className="[&_th]:font-normal [&_th]:text-graphite [&_th]:text-left [&_th]:align-top [&_th]:px-3 [&_th]:py-2 [&_td]:px-3 [&_td]:py-2 [&_td]:font-mono [&_td]:text-[0.8rem] [&_tr]:border-t [&_tr]:border-ink [&_tr:first-child]:border-t-0">
                <tr>
                  <th scope="row">Seeking</th>
                  <td>{profile.seeking}</td>
                </tr>
                <tr>
                  <th scope="row">Discipline</th>
                  <td>Mechanical engineering, process improvement</td>
                </tr>
                <tr>
                  <th scope="row">Degree</th>
                  <td>B.S.M.E., UVU, magna cum laude</td>
                </tr>
                <tr>
                  <th scope="row">Patent</th>
                  <td>US 12,551,774, covering the product I designed</td>
                </tr>
                <tr>
                  <th scope="row">Published</th>
                  <td>SPE ANTEC 2025</td>
                </tr>
                <tr>
                  <th scope="row">Based in</th>
                  <td>{profile.location}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <p className="mt-8 max-w-2xl text-graphite leading-relaxed">{profile.intro}</p>

      {/* Featured work */}
      <section className="mt-16" aria-labelledby="featured-title">
        <h2 id="featured-title" className="wide text-2xl md:text-3xl font-bold">
          Selected work
        </h2>
        <div className="mt-6 grid md:grid-cols-3 border-t-2 border-ink">
          {featured.map(({ kind, href, project }) => (
            <Link
              key={project.id}
              href={href}
              className="group block py-5 md:px-5 md:first:pl-0 md:border-l md:first:border-l-0 border-b md:border-b-0 border-grid"
            >
              <p className={`text-sm ${kind === 'Programs' ? 'text-redline' : 'text-eng'}`}>{kind}</p>
              <h3 className="wide text-xl font-bold mt-1 group-hover:underline underline-offset-4">{project.title}</h3>
              <p className="text-sm text-graphite mt-2 leading-relaxed">{project.shortDescription}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Career as a drawing revision table */}
      <section className="mt-16" aria-labelledby="revisions-title">
        <h2 id="revisions-title" className="wide text-2xl md:text-3xl font-bold">
          Experience
        </h2>
        <div className="mt-6 overflow-x-auto border-2 border-ink bg-sheet">
          <table className="w-full text-sm min-w-[640px]">
            <thead>
              <tr className="border-b border-ink text-left">
                <th scope="col" className="px-3 py-2 font-semibold w-14">Rev</th>
                <th scope="col" className="px-3 py-2 font-semibold w-44">Dates</th>
                <th scope="col" className="px-3 py-2 font-semibold">Role</th>
              </tr>
            </thead>
            <tbody>
              {revisions.map((r) => (
                <tr key={`${r.role}-${r.start}`} className="border-b border-grid last:border-b-0 align-top">
                  <td className="px-3 py-3 font-mono">{r.rev}</td>
                  <td className="px-3 py-3 font-mono text-xs text-graphite whitespace-nowrap">
                    {r.start} – {r.end}
                  </td>
                  <td className="px-3 py-3">
                    <p className="font-semibold">{r.role}</p>
                    <p className="text-graphite">{r.organization}</p>
                    <ul className="list-disc pl-5 mt-1.5 space-y-0.5">
                      {r.highlights.map((h) => (
                        <li key={h}>{h}</li>
                      ))}
                    </ul>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className="mt-4 text-sm">
          <span className="font-semibold">{education.degree}</span>, {education.school}. {education.detail}
        </p>
      </section>
    </div>
  );
}
