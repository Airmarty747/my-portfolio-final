'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { engineeringProjects } from '@/data/engineeringProjects';
import { profile } from '@/data/profile';
import { EngineeringProject } from '@/types';
import ImageCarousel from '@/components/ui/ImageCarousel';
import SideDrawer from '@/components/ui/SideDrawer';
import SpecTable from '@/components/ui/SpecTable';

const pad = (n: number) => String(n).padStart(2, '0');

function TitleBlock({ project }: { project: EngineeringProject }) {
  const cell = 'px-4 py-2.5 border-ink';
  return (
    <div className="grid grid-cols-4 border border-t-0 border-ink text-[13px]">
      <div className={`${cell} col-span-3 border-r border-b`}>
        <div className="meta text-label">Title</div>
        <div className="display text-lg md:text-xl mt-1 leading-tight">{project.title}</div>
      </div>
      <div className={`${cell} border-b bg-ink text-[#f5f4f0]`}>
        <div className="meta">Status</div>
        <div className="font-mono mt-1 text-interact">{project.status}</div>
      </div>
      {[
        ['Dwg no.', project.code],
        ['Date', project.period],
        ['Drawn by', profile.shortName],
        ['Stack', project.tags.slice(0, 2).join(', ')],
      ].map(([k, v], i) => (
        <div key={k} className={`${cell} ${i < 3 ? 'border-r' : ''}`}>
          <div className="meta text-label">{k}</div>
          <div className="font-mono mt-1 leading-snug">{v}</div>
        </div>
      ))}
    </div>
  );
}

export default function EngineeringPage() {
  const [selected, setSelected] = useState<EngineeringProject | null>(null);
  const today = '2026-12';

  return (
    <div className="theme-blueprint drafting-grid flex-1">
      <div className="max-w-[1440px] mx-auto px-3 py-6 sm:px-10 sm:py-10">
        <div className="border border-ink bg-bg/90">
          {/* Sheet header strip */}
          <div className="meta flex flex-wrap justify-between gap-2 px-4 sm:px-6 py-3 border-b border-ink">
            <span>DWG-ENG / Engineering portfolio / {engineeringProjects.length} projects</span>
            <span>
              {profile.name} / Updated {today}
            </span>
          </div>

          {/* Title area */}
          <div className="grid lg:grid-cols-12 border-b border-ink">
            <div className="lg:col-span-8 px-5 sm:px-8 pt-12 pb-10 lg:border-r border-ink">
              <p className="meta text-label mb-5">00 // Engineering</p>
              <h1 className="display text-5xl sm:text-7xl lg:text-[104px] leading-[0.92]">
                Engineering
                <br />
                work
              </h1>
              <p className="display mt-5 text-xl sm:text-2xl text-label tracking-normal font-medium">
                Design, analysis, research and firmware
              </p>
            </div>
            <div className="lg:col-span-4 px-5 sm:px-8 pt-6 lg:pt-12 pb-10 flex flex-col justify-end gap-5 border-t lg:border-t-0 border-ink">
              <p className="text-[16px] leading-relaxed">
                Each project reads like a released drawing: the figure first, then the specification, then the full
                write-up with how it developed.
              </p>
              <nav aria-label="Project index" className="border-t border-ink">
                {engineeringProjects.map((p, i) => (
                  <a
                    key={p.id}
                    href={`#${p.id}`}
                    className="flex items-baseline justify-between gap-4 py-2.5 border-b border-rule-soft last:border-b-ink hover:text-interact"
                  >
                    <span className="display text-base tracking-normal">
                      {pad(i + 1)} // {p.title}
                    </span>
                    <span className="meta text-label shrink-0">{p.code}</span>
                  </a>
                ))}
              </nav>
            </div>
          </div>

          {/* Projects */}
          {engineeringProjects.map((project, i) => (
            <section
              key={project.id}
              id={project.id}
              aria-labelledby={`${project.id}-title`}
              className="px-4 sm:px-8 pt-8 pb-10 border-b border-ink scroll-mt-20"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
                <h2 id={`${project.id}-title`} className="display text-2xl md:text-[28px] tracking-[-0.02em]">
                  {pad(i + 1)} // {project.title}
                </h2>
                <span className="meta text-label">{project.category}</span>
              </div>

              <div className="grid gap-8 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <ImageCarousel images={project.images} altTitle={project.title} code={project.code} />
                  <TitleBlock project={project} />
                </div>

                <div className="lg:col-span-5 flex flex-col gap-6">
                  <p className="text-[16px] leading-[1.55]">{project.shortDescription}</p>
                  {project.technicalSpecs && <SpecTable rows={project.technicalSpecs.slice(0, 5)} />}
                  <ul className="flex flex-wrap gap-2" aria-label="Skills and tools">
                    {project.tags.map((tag) => (
                      <li key={tag} className="meta border border-ink px-2.5 py-1.5">
                        {tag}
                      </li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => setSelected(project)}
                      className="btn bg-ink text-bg hover:bg-interact hover:text-ink"
                    >
                      View full write-up →
                    </button>
                    {project.links?.map((l) => (
                      <a
                        key={l.url}
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn hover:bg-interact"
                      >
                        {l.label}
                        <ArrowUpRight size={14} aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </section>
          ))}

          {/* Sheet title block */}
          <div className="grid grid-cols-2 md:grid-cols-4 text-[13px]">
            {[
              ['Drawn', profile.fullName],
              ['Date', today],
              ['Dwg no.', 'DWG-ENG'],
            ].map(([k, v]) => (
              <div key={k} className="px-4 py-3 border-r border-b md:border-b-0 border-ink">
                <div className="meta text-label">{k}</div>
                <div className="font-mono mt-1">{v}</div>
              </div>
            ))}
            <div className="px-4 py-3 bg-ink text-[#f5f4f0]">
              <div className="meta">Sheet</div>
              <div className="font-mono mt-1">01 / 01</div>
            </div>
          </div>
        </div>
      </div>

      <SideDrawer
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        label={selected ? `${selected.code} / ${selected.category}` : undefined}
      >
        {selected && (
          <div className="space-y-10">
            <ImageCarousel
              key={selected.id}
              images={selected.images}
              altTitle={selected.title}
              code={selected.code}
              size="large"
            />

            <section>
              <h3 className="meta text-label pb-3">01 // Overview</h3>
              <div className="space-y-4 text-[16px] leading-[1.55] max-w-prose">
                {selected.fullDescription.split('\n\n').map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </section>

            {selected.technicalSpecs && (
              <section>
                <h3 className="meta text-label pb-3">02 // Specification</h3>
                <SpecTable rows={selected.technicalSpecs} />
              </section>
            )}

            {selected.timeline && (
              <section>
                <h3 className="meta text-label pb-3">03 // Revision history</h3>
                <table className="w-full border-collapse text-[14px]">
                  <thead>
                    <tr className="border-y border-ink text-left">
                      <th scope="col" className="meta text-label py-2 pr-3 w-12">
                        Rev
                      </th>
                      <th scope="col" className="meta text-label py-2 pr-3 w-28">
                        Date
                      </th>
                      <th scope="col" className="meta text-label py-2">
                        Change
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {selected.timeline.map((t, i) => {
                      const latest = i === selected.timeline!.length - 1;
                      return (
                        <tr key={t.stage} className="border-b border-rule-soft align-top">
                          <td className={`py-2.5 pr-3 font-mono ${latest ? 'text-interact font-semibold' : ''}`}>
                            {String.fromCharCode(65 + i)}
                          </td>
                          <td className="py-2.5 pr-3 font-mono text-[13px] text-label">{t.date ?? '—'}</td>
                          <td className="py-2.5">
                            <span className="display text-base tracking-normal">{t.stage}</span>
                            <span className="block text-muted leading-relaxed">{t.detail}</span>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </section>
            )}

            {selected.deliverables && (
              <section>
                <h3 className="meta text-label pb-3">{selected.timeline ? '04' : '03'} // Deliverables</h3>
                <ul className="border-t border-ink">
                  {selected.deliverables.map((d) => (
                    <li key={d} className="py-2 border-b border-rule-soft text-[15px]">
                      {d}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {selected.links && (
              <div className="flex flex-wrap gap-3">
                {selected.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn hover:bg-interact"
                  >
                    {l.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
