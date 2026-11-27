import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';
import { ProjectVisual } from './ProjectVisuals';
import { TechIcon } from './TechIcons';

interface ProjectsSectionProps {
  onSelectProject: (project: ProjectCaseStudy) => void;
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  onSelectProject,
}) => {
  return (
    <section
      id="projects"
      className="border-t border-[var(--border-subtle)] py-14 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Selected Systems
            </div>
            <h2 className="mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Architecture &amp; Engineering Work
            </h2>
          </div>
          <p className="max-w-md text-xs sm:text-sm text-[var(--text-secondary)]">
            Click any system to explore its interactive demo and architecture.
          </p>
        </div>

        {/* 2 Featured Top + 3 Second Row */}
        <div className="mt-8 sm:mt-10 grid grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-6">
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
                className={`surface-card group flex cursor-pointer flex-col justify-between rounded-2xl p-4 sm:p-5 transition hover:-translate-y-0.5 ${spanClass}`}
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
                    <h3 className="font-display text-base sm:text-lg font-bold tracking-tight text-[var(--text-primary)] group-hover:text-blue-500 transition-colors">
                      {project.title}
                    </h3>
                    <p className="mt-1 line-clamp-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>
                  </div>
                </div>

                {/* Bottom Icon Dock & Action */}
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
