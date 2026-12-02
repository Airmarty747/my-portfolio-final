'use client';

import { useState } from 'react';
import { managementProjects } from '@/data/managementProjects';
import { clientWork, clientWorkGroups, oversight } from '@/data/clientWork';
import { ManagementProject, ProjectVideo } from '@/types';
import SideDrawer from '@/components/ui/SideDrawer';
import SpecTable from '@/components/ui/SpecTable';
import ImageCarousel from '@/components/ui/ImageCarousel';

function ProjectVideoPlayer({ video }: { video: ProjectVideo }) {
  return (
    <figure className="border border-ink bg-sheet">
      <video
        controls
        preload="none"
        poster={video.poster}
        className="w-full aspect-video bg-black"
        aria-label={video.caption}
      >
        <source src={video.src} type="video/mp4" />
      </video>
      <figcaption className="border-t border-ink px-3 py-2 text-xs text-graphite">{video.caption}</figcaption>
    </figure>
  );
}

export default function ManagementPage() {
  const [selected, setSelected] = useState<ManagementProject | null>(null);
  const totalProjects = clientWork.length + oversight.reduce((n, t) => n + t.projects.length, 0);

  return (
    <div className="max-w-6xl mx-auto px-6 py-12 md:py-16">
      <header className="max-w-2xl">
        <h1 className="wide text-3xl md:text-5xl font-bold tracking-tight">Programs & process improvement</h1>
        <p className="text-graphite mt-3 text-lg">
          How I run and improve client work: forecasting, standard work, phase gates, scoping and the people who
          deliver it. Below the case
          studies is an index of {totalProjects} projects I have managed or overseen since 2020.
        </p>
      </header>

      <div className="mt-12 space-y-12">
        {managementProjects.map((project) => (
          <article
            key={project.id}
            className="grid gap-6 md:grid-cols-12 md:gap-8 border-t-2 border-ink pt-6"
            aria-labelledby={`${project.id}-title`}
          >
            <div className="md:col-span-7 flex flex-col gap-4">
              <div>
                <p className="text-sm text-redline">{project.category}</p>
                <h2 id={`${project.id}-title`} className="wide text-2xl md:text-3xl font-bold mt-1">
                  {project.title}
                </h2>
              </div>
              <p className="text-[0.95rem] leading-relaxed max-w-prose">{project.shortDescription}</p>
              <ul className="flex flex-wrap gap-1.5" aria-label="Skills and tools">
                {project.tags.map((tag) => (
                  <li key={tag} className="text-xs px-2 py-0.5 border border-grid text-graphite">
                    {tag}
                  </li>
                ))}
              </ul>
              <div>
                <button
                  type="button"
                  onClick={() => setSelected(project)}
                  className="inline-flex items-center gap-2 bg-ink text-paper px-4 py-2 text-sm font-semibold hover:bg-redline"
                >
                  Read the case study
                </button>
              </div>
            </div>
            <div className="md:col-span-5 space-y-4">
              {project.video && <ProjectVideoPlayer video={project.video} />}
              {project.metrics ? (
                <dl className="grid grid-cols-3 border border-ink bg-sheet">
                  {project.metrics.map((m) => (
                    <div key={m.label} className="p-4 border-r border-grid last:border-r-0 flex flex-col-reverse justify-end">
                      <dt className="text-xs text-graphite mt-1 leading-snug">{m.label}</dt>
                      <dd className="wide text-3xl font-bold text-redline">{m.value}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                project.deliverables && (
                  <SpecTable
                    rows={project.deliverables.map((d, i) => ({ label: `Deliverable ${i + 1}`, value: d }))}
                  />
                )
              )}
            </div>
          </article>
        ))}
      </div>

      <section className="mt-20" aria-labelledby="index-title">
        <h2 id="index-title" className="wide text-2xl md:text-3xl font-bold">
          Client project index
        </h2>
        <p className="text-graphite mt-2 max-w-2xl">
          Projects I managed as a Project Manager (PM) or Senior Project Manager (SPM), or worked on as an engineer,
          grouped by the kind of work.
        </p>

        <div className="mt-8 grid gap-10 md:grid-cols-2">
          {clientWorkGroups.map((g) => {
            const items = clientWork.filter((c) => c.group === g.id);
            return (
              <div key={g.id}>
                <h3 className="font-semibold border-b-2 border-ink pb-2">
                  {g.label} <span className="font-mono text-sm text-graphite">({items.length})</span>
                </h3>
                <ul>
                  {items.map((c) => (
                    <li key={c.name} className="border-b border-grid py-3">
                      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
                        <span className="font-semibold">{c.name}</span>
                        <span className="font-mono text-xs text-graphite">
                          {c.term}, {c.role}
                        </span>
                      </div>
                      <p className="text-sm text-graphite mt-0.5">{c.summary}</p>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>

        <div className="mt-12 border border-ink bg-sheet p-5">
          <h3 className="font-semibold">Overseen as Project Success Manager</h3>
          <dl className="mt-3 space-y-3 text-sm">
            {oversight.map((t) => (
              <div key={t.term} className="md:flex md:gap-6">
                <dt className="font-mono text-xs text-graphite md:w-28 shrink-0 pt-0.5">{t.term}</dt>
                <dd>{t.projects.join(', ')}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <SideDrawer
        isOpen={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title ?? ''}
        category={selected?.category}
        accent="redline"
      >
        {selected && (
          <div className="space-y-8 max-w-prose">
            {selected.images && (
              <ImageCarousel key={selected.id} images={selected.images} altTitle={selected.title} size="large" />
            )}
            <p className="leading-relaxed">{selected.fullDescription}</p>
            {selected.metrics && <SpecTable rows={selected.metrics} caption="At a glance" />}
            <section>
              <h3 className="text-sm font-semibold text-redline pb-1">The problem</h3>
              <p className="leading-relaxed">{selected.challenge}</p>
            </section>
            <section>
              <h3 className="text-sm font-semibold text-redline pb-1">What I did</h3>
              <p className="leading-relaxed">{selected.methodology}</p>
            </section>
            <section>
              <h3 className="text-sm font-semibold text-redline pb-1">Outcome</h3>
              <p className="leading-relaxed">{selected.results}</p>
            </section>
            {selected.deliverables && (
              <section>
                <h3 className="text-sm font-semibold pb-1">Deliverables</h3>
                <ul className="list-disc pl-5 space-y-1 text-sm">
                  {selected.deliverables.map((d) => (
                    <li key={d}>{d}</li>
                  ))}
                </ul>
              </section>
            )}
          </div>
        )}
      </SideDrawer>
    </div>
  );
}
