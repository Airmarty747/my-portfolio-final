import type { Metadata } from 'next';
import { managementProjects } from '@/data/managementProjects';
import { clientWork, clientWorkGroups, oversight } from '@/data/clientWork';
import { profile } from '@/data/profile';
import { ManagementProject } from '@/types';
import SectionNav from '@/components/ui/SectionNav';

export const metadata: Metadata = {
  title: 'Programs & process improvement',
};

const pad = (n: number) => String(n).padStart(2, '0');
const grid = 'grid grid-cols-1 md:grid-cols-12 md:gap-x-6';

/** One case study: sticky rail with role, scope and impact; narrative leads with the outcome. */
function CaseStudy({ project, n }: { project: ManagementProject; n: number }) {
  const figOffset = project.video ? 1 : 0;
  return (
    <article id={project.id} aria-labelledby={`${project.id}-title`} className="pt-14 scroll-mt-20 sm:scroll-mt-32">
      <div className={`${grid} mb-8`}>
        <div className="md:col-span-3">
          <div className="text-[13px] font-semibold text-accent">{pad(n)}</div>
          <p className="meta mt-1">{project.category}</p>
        </div>
        <h2 id={`${project.id}-title`} className="md:col-span-9 display text-4xl md:text-[52px] leading-none mt-2 md:mt-0">
          {project.title}
        </h2>
      </div>

      <div className={`${grid} border-t-2 border-ink`}>
        <aside className="md:col-span-3 md:self-start md:sticky md:top-32 bg-surface px-6 py-7 flex flex-col gap-5">
          <div>
            <div className="meta">Role</div>
            <div className="text-[16px] font-semibold mt-1">{project.role}</div>
          </div>
          <div>
            <div className="meta">Scope</div>
            <div className="text-[16px] mt-1">{project.scope}</div>
          </div>
          <div>
            <div className="meta">When</div>
            <div className="text-[16px] mt-1">{project.period}</div>
          </div>
          <div>
            <div className="meta">Tools and methods</div>
            <div className="text-[15px] mt-1 leading-snug">{project.tags.join(', ')}</div>
          </div>
          {project.metrics && (
            <div className="border-t border-ink pt-5">
              <div className="meta">Impact</div>
              {project.metrics.map((m, i) => (
                <div key={m.label} className={i === 0 ? 'mt-2' : 'mt-4'}>
                  <div
                    className={`display leading-none ${i === 0 ? 'text-[56px] text-accent' : 'text-[40px]'}`}
                  >
                    {m.value}
                  </div>
                  <div className="text-[14px] mt-1.5">{m.label}</div>
                </div>
              ))}
            </div>
          )}
        </aside>

        <div className="md:col-span-9 pt-7 flex flex-col gap-7 max-w-[820px]">
          <p className="font-serif text-[22px] leading-[1.45]">{project.results}</p>
          <p className="text-[17px] leading-[1.6] text-[#2a2d33]">{project.fullDescription}</p>

          <div className="grid sm:grid-cols-2 gap-x-6 gap-y-6 border-t border-ink pt-6">
            <div>
              <h3 className="text-[15px] font-bold">The problem</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#2a2d33]">{project.challenge}</p>
            </div>
            <div>
              <h3 className="text-[15px] font-bold">What I did</h3>
              <p className="mt-2 text-[16px] leading-[1.6] text-[#2a2d33]">{project.methodology}</p>
            </div>
          </div>

          {project.video && (
            <figure className="m-0 border border-ink p-4 sm:p-6">
              <video controls preload="none" poster={project.video.poster} className="w-full aspect-video bg-black">
                <source src={project.video.src} type="video/mp4" />
              </video>
              <figcaption className="meta mt-4">
                Fig. 1: {project.video.caption}
              </figcaption>
            </figure>
          )}

          {project.images && (
            <div className="grid sm:grid-cols-2 gap-6">
              {project.images.map((img, i) => (
                <figure key={img.src} className="m-0 border border-ink p-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={img.caption} className="w-full aspect-[16/10] object-cover" />
                  <figcaption className="meta mt-3">
                    Fig. {i + 1 + figOffset}: {img.caption}
                  </figcaption>
                </figure>
              ))}
            </div>
          )}

          {project.deliverables && (
            <div className="border-t border-ink pt-5">
              <h3 className="text-[15px] font-bold">Deliverables</h3>
              <ul className="mt-2">
                {project.deliverables.map((d) => (
                  <li key={d} className="py-2 border-b border-rule-soft text-[16px]">
                    {d}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </div>
    </article>
  );
}

export default function ManagementPage() {
  const overseenCount = oversight.reduce((n, t) => n + t.projects.length, 0);
  const totalProjects = clientWork.length + overseenCount;
  const firstIndexSection = managementProjects.length + 1;
  const navItems = [
    ...managementProjects.map((p) => ({ id: p.id, label: p.navLabel ?? p.title })),
    { id: 'client-index', label: 'Client project index' },
  ];

  return (
    <div id="top" className="theme-swiss bg-bg flex-1">
      <div className="max-w-[1440px] mx-auto px-5 sm:px-16 pb-20">
        {/* Masthead */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-1 py-6 border-b-2 border-ink text-[13px] font-medium">
          <span>Programs & process improvement</span>
          <span>{managementProjects.length} case studies</span>
          <span>{totalProjects} projects indexed</span>
          <span className="md:text-right">{profile.name}</span>
        </div>

        {/* Title */}
        <div className={`${grid} pt-14 pb-16 border-b border-ink gap-y-8`}>
          <h1 className="md:col-span-8 display text-[clamp(52px,8vw,124px)] leading-[0.88]">
            Programs
            <br />& Process
          </h1>
          <div className="md:col-span-4 flex flex-col justify-end gap-6">
            <p className="font-serif italic text-2xl leading-snug">
              I run a portfolio of 35+ client projects a year, and the system behind it: forecasting, phase gates,
              standard work, and the 17 project managers who deliver.
            </p>
            <dl className="grid grid-cols-[96px_1fr] gap-y-2.5 text-[14px] border-t border-ink pt-3.5">
              <dt className="meta">Seeking</dt>
              <dd>{profile.seeking}</dd>
              <dt className="meta">Contents</dt>
              <dd>
                {managementProjects.map((p, i) => (
                  <a key={p.id} href={`#${p.id}`} className="block hover:text-accent underline-offset-4 hover:underline">
                    {pad(i + 1)} {p.title}
                  </a>
                ))}
                <a href="#client-index" className="block hover:text-accent underline-offset-4 hover:underline">
                  {pad(firstIndexSection)} Client project index
                </a>
              </dd>
            </dl>
          </div>
        </div>

        <SectionNav items={navItems} />

        {managementProjects.map((p, i) => (
          <CaseStudy key={p.id} project={p} n={i + 1} />
        ))}

        {/* Client index */}
        <section id="client-index" aria-labelledby="index-title" className="mt-20 pt-14 border-t-2 border-ink scroll-mt-20 sm:scroll-mt-32">
          <div className={`${grid} mb-10`}>
            <div className="md:col-span-3">
              <div className="text-[13px] font-semibold text-accent">{pad(firstIndexSection)}</div>
              <p className="meta mt-1">Since 2020</p>
            </div>
            <div className="md:col-span-9">
              <h2 id="index-title" className="display text-4xl md:text-[52px] leading-none">
                Client project index
              </h2>
              <p className="mt-4 text-[16px] leading-[1.6] text-muted max-w-[680px]">
                Projects I managed as a Project Manager (PM) or Senior Project Manager (SPM), or worked on as an
                engineer, grouped by the kind of work.
              </p>
            </div>
          </div>

          {clientWorkGroups.map((g) => {
            const items = clientWork.filter((c) => c.group === g.id);
            return (
              <div key={g.id} className={`${grid} border-t border-ink pt-5 pb-10`}>
                <h3 className="md:col-span-3 text-[20px] font-bold tracking-tight">
                  {g.label}
                  <span className="block meta mt-1 font-normal">{items.length} projects</span>
                </h3>
                <ul className="md:col-span-9 mt-4 md:mt-0">
                  {items.map((c) => (
                    <li key={c.name} className="grid sm:grid-cols-9 gap-x-6 py-3 border-b border-rule-soft">
                      <span className="sm:col-span-2 font-semibold">{c.name}</span>
                      <span className="sm:col-span-5 text-[15px] text-[#2a2d33]">{c.summary}</span>
                      <span className="sm:col-span-2 meta sm:text-right">
                        {c.term}
                        <br className="hidden sm:block" />
                        <span className="sm:hidden">, </span>
                        {c.role}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}

          <div className={`${grid} border-t border-ink pt-5`}>
            <h3 className="md:col-span-3 text-[20px] font-bold tracking-tight">
              Overseen as Project Success Manager
              <span className="block meta mt-1 font-normal">{overseenCount} projects</span>
            </h3>
            <dl className="md:col-span-9 mt-4 md:mt-0">
              {oversight.map((t) => (
                <div key={t.term} className="grid sm:grid-cols-9 gap-x-6 py-3 border-b border-rule-soft">
                  <dt className="sm:col-span-2 meta pt-0.5">{t.term}</dt>
                  <dd className="sm:col-span-7 text-[15px]">{t.projects.join(', ')}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>
      </div>
    </div>
  );
}
