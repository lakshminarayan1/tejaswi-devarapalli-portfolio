import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { TechIcon } from './TechIcons';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  const [mobileIdx, setMobileIdx] = useState(0);
  const activeMobileProject = PROJECTS[mobileIdx] ?? PROJECTS[0];

  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] py-10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Selected Systems
            </div>
            <h2 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Architecture &amp; Engineering Work
            </h2>
          </div>
          <p className="hidden sm:block max-w-md text-sm text-[var(--text-secondary)]">
            Click any system to explore its interactive demo and architecture.
          </p>
        </div>

        {/* Mobile: Single Focused Card Switcher (Zero Vertical Clutter) */}
        <div className="mt-6 md:hidden space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              {PROJECTS.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => setMobileIdx(idx)}
                  className={`rounded-lg px-2.5 py-1 font-mono-tabular text-xs font-bold transition cursor-pointer ${
                    idx === mobileIdx
                      ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                      : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                  }`}
                >
                  {p.number}
                </button>
              ))}
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() =>
                  setMobileIdx((i) => (i - 1 + PROJECTS.length) % PROJECTS.length)
                }
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                aria-label="Previous project"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => setMobileIdx((i) => (i + 1) % PROJECTS.length)}
                className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] cursor-pointer"
                aria-label="Next project"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.article
              key={activeMobileProject.id}
              initial={{ opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -10 }}
              transition={{ duration: 0.18 }}
              onClick={() => onSelectProject(activeMobileProject)}
              className="surface-card rounded-2xl p-4 space-y-3.5 cursor-pointer"
            >
              <ProjectVisual labType={activeMobileProject.labType} />

              <div className="space-y-1">
                <div className="flex items-center justify-between text-[11px]">
                  <span className="font-medium text-[var(--text-muted)]">
                    {activeMobileProject.category}
                  </span>
                  <span className="font-mono-tabular font-semibold text-blue-500">
                    {activeMobileProject.featuredMetric}
                  </span>
                </div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {activeMobileProject.title}
                </h3>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3">
                <div className="flex items-center gap-1.5">
                  {activeMobileProject.techStack.slice(0, 4).map((tech) => (
                    <div
                      key={tech}
                      className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5" />
                    </div>
                  ))}
                  <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                    +{activeMobileProject.techStack.length - 4}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-semibold text-blue-500">
                  Open Demo
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </span>
              </div>
            </motion.article>
          </AnimatePresence>
        </div>

        {/* Desktop: 2 Featured Top + 3 Second Row (Unchanged) */}
        <div className="mt-10 hidden md:grid grid-cols-1 gap-6 lg:grid-cols-6">
          {PROJECTS.map((project, idx) => {
            const spanClass = idx < 2 ? 'lg:col-span-3' : 'lg:col-span-2';
            const iconCount = idx < 2 ? 6 : 4;

            return (
              <motion.article
                key={project.id}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.35, delay: idx * 0.05 }}
                onClick={() => onSelectProject(project)}
                className={`surface-card group flex cursor-pointer flex-col justify-between rounded-2xl p-5 transition hover:-translate-y-0.5 ${spanClass}`}
              >
                <div className="space-y-3.5">
                  <ProjectVisual labType={project.labType} />

                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="truncate font-medium text-[var(--text-muted)]">
                      {project.number} · {project.category}
                    </span>
                    <span className="shrink-0 font-mono-tabular font-semibold text-blue-500">
                      {project.featuredMetric}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-display text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3.5">
                  <div className="flex items-center gap-1.5">
                    {project.techStack.slice(0, iconCount).map((tech) => (
                      <div
                        key={tech}
                        title={tech}
                        className="flex h-7 w-7 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]"
                      >
                        <TechIcon name={tech} className="h-4 w-4" />
                      </div>
                    ))}
                    {project.techStack.length > iconCount && (
                      <span className="font-mono-tabular text-[11px] font-medium text-[var(--text-muted)]">
                        +{project.techStack.length - iconCount}
                      </span>
                    )}
                  </div>

                  <span className="inline-flex shrink-0 items-center gap-1 text-xs font-semibold text-[var(--text-primary)] group-hover:text-blue-500">
                    Open Demo
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
};
