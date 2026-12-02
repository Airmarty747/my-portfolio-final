'use client';

import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { engineeringProjects } from '@/data/engineeringProjects';
import { EngineeringProject } from '@/types';
import ImageCarousel from '@/components/ui/ImageCarousel';
import SideDrawer from '@/components/ui/SideDrawer';
import SpecTable from '@/components/ui/SpecTable';

function Paragraphs({ text }: { text: string }) {
  return (
    <div className="space-y-4 text-[0.95rem] leading-relaxed max-w-prose">
      {text.split('\n\n').map((p, i) => (
        <p key={i}>{p}</p>
      ))}
    </div>
  );
}

export default function EngineeringPage() {
  const [selected, setSelected] = useState<EngineeringProject | null>(null);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      <header className="max-w-2xl">
        <h1 className="wide text-3xl md:text-5xl font-bold tracking-tight">Engineering</h1>
        <p className="text-graphite mt-3 text-lg">
          Mechanical design, structural and thermal analysis, materials research and embedded firmware. Each project
          opens to the full write-up, figures and specifications.
        </p>
      </header>

      <div className="mt-12 space-y-14">
        {engineeringProjects.map((project) => (
          <article
            key={project.id}
            className="grid gap-6 md:grid-cols-12 md:gap-8 border-t-2 border-ink pt-6"
            aria-labelledby={`${project.id}-title`}
          >
            <div className="md:col-span-5">
              <ImageCarousel images={project.images} altTitle={project.title} />
            </div>

            <div className="md:col-span-7 flex flex-col gap-4">
              <div>
                <p className="text-sm text-eng">{project.category}</p>
                <h2 id={`${project.id}-title`} className="wide text-2xl md:text-3xl font-bold mt-1">
                  {project.title}
                </h2>
              </div>
              <p className="text-[0.95rem] leading-relaxed max-w-prose">{project.shortDescription}</p>

              {project.technicalSpecs && <SpecTable rows={project.technicalSpecs.slice(0, 4)} />}

              <ul className="flex flex-wrap gap-1.5" aria-label="Skills and tools">
                {project.tags.map((tag) => (
                  <li key={tag} className="text-xs px-2 py-0.5 border border-grid text-graphite">
                    {tag}
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-2 bg-ink text-paper px-4 py-2 text-sm font-semibold hover:bg-eng"
                >
                  Read the full write-up
                </button>
                {project.links?.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-eng underline underline-offset-4"
                  >
                    {l.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </article>
        ))}
      </div>

      <SideDrawer
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        category={selected?.category}
      >
        {selected && (
          <div className="space-y-10">
            <ImageCarousel key={selected.id} images={selected.images} altTitle={selected.title} size="large" />

            <Paragraphs text={selected.fullDescription} />

            {selected.technicalSpecs && <SpecTable rows={selected.technicalSpecs} caption="Specifications" />}

            {selected.timeline && (
              <section>
                <h3 className="text-sm font-semibold pb-3">How it developed</h3>
                <ol className="border-l-2 border-ink ml-1">
                  {selected.timeline.map((t, i) => (
                    <li key={t.stage} className="relative pl-6 pb-5 last:pb-0">
                      <span
                        className="absolute -left-[7px] top-1.5 h-3 w-3 border-2 border-ink bg-paper"
                        aria-hidden="true"
                      />
                      <p className="font-mono text-xs text-graphite">
                        {String.fromCharCode(65 + i)}
                        {t.date ? ` / ${t.date}` : ''}
                      </p>
                      <p className="font-semibold">{t.stage}</p>
                      <p className="text-sm text-graphite leading-relaxed">{t.detail}</p>
                    </li>
                  ))}
                </ol>
              </section>
            )}

            {selected.deliverables && (
              <section>
                <h3 className="text-sm font-semibold pb-2">Deliverables</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {selected.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
            )}

            {selected.links && (
              <p className="flex flex-wrap gap-4">
                {selected.links.map((l) => (
                  <a
                    key={l.url}
                    href={l.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-sm text-eng underline underline-offset-4"
                  >
                    {l.label}
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                ))}
              </p>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
