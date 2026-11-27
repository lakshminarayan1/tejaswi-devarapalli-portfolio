import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Layers, SlidersHorizontal, ArrowRight } from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import { ProjectLiveLab } from './ProjectLiveLab';
import { TechIcon } from './TechIcons';

interface ProjectDetailModalProps {
  project: ProjectCaseStudy | null;
  onClose: () => void;
}

export const ProjectDetailModal: React.FC<ProjectDetailModalProps> = ({
  project,
  onClose,
}) => {
  const [tab, setTab] = useState<'demo' | 'architecture'>('demo');
  const [activeStageIdx, setActiveStageIdx] = useState(0);

  useEffect(() => {
    setTab('demo');
    setActiveStageIdx(0);
  }, [project]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (project) {
      document.addEventListener('keydown', onKeyDown);
      document.body.style.overflow = 'hidden';
    }
    return () => {
      document.removeEventListener('keydown', onKeyDown);
      document.body.style.overflow = '';
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeNode =
    project.architectureNodes[activeStageIdx] ?? project.architectureNodes[0];

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        role="dialog"
        aria-modal="true"
        aria-label={project.title}
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.98, y: 10 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.98, y: 10 }}
          transition={{ duration: 0.18 }}
          className="surface-card relative z-10 flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden rounded-2xl shadow-2xl"
        >
          {/* Header */}
          <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <div className="text-xs font-medium text-[var(--text-muted)]">
                {project.number} · {project.category}
              </div>
              <h3 className="mt-1 font-display text-lg sm:text-xl font-bold text-[var(--text-primary)] leading-snug">
                {project.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer"
              aria-label="Close system case study"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Tabs */}
          <div className="flex items-center gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-surface)] px-5 py-2.5 sm:px-6">
            <button
              type="button"
              onClick={() => setTab('demo')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'demo'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              Interactive Demo
            </button>

            <button
              type="button"
              onClick={() => setTab('architecture')}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold transition cursor-pointer ${
                tab === 'architecture'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                  : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
              }`}
            >
              <Layers className="h-3.5 w-3.5" />
              Architecture
            </button>
          </div>

          {/* Body */}
          <div className="overflow-y-auto px-5 py-5 sm:px-6 space-y-5">
            {tab === 'demo' ? (
              <ProjectLiveLab labType={project.labType} />
            ) : (
              <div className="space-y-5">
                {/* Interactive 4-Stage Pipeline Selector */}
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {project.architectureNodes.map((node, idx) => {
                    const active = idx === activeStageIdx;
                    return (
                      <button
                        key={node.id}
                        type="button"
                        onClick={() => setActiveStageIdx(idx)}
                        className={`rounded-xl border p-3 text-left transition cursor-pointer ${
                          active
                            ? 'border-blue-500 bg-blue-500/10'
                            : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] hover:border-[var(--border-strong)]'
                        }`}
                      >
                        <div className="font-mono-tabular text-[10px] font-bold text-blue-500">
                          0{idx + 1}
                        </div>
                        <div className="mt-0.5 text-xs font-bold text-[var(--text-primary)]">
                          {node.sublabel}
                        </div>
                      </button>
                    );
                  })}
                </div>

                {/* Single Crisp Stage Readout */}
                <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
                  <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--text-primary)]">
                    <span>{activeNode.label}</span>
                    <span className="font-mono-tabular text-emerald-500">
                      {activeNode.slaMetric}
                    </span>
                  </div>
                  <p className="mt-1 text-xs text-[var(--text-secondary)]">
                    {activeNode.detail}
                  </p>
                </div>

                {/* 3 Concise Architectural Decisions (Minimal text) */}
                <div className="space-y-2">
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                    Key Design Decisions
                  </div>
                  {project.engineeringDecisions.map((d) => (
                    <div
                      key={d.decision}
                      className="flex items-start gap-2 text-xs text-[var(--text-secondary)]"
                    >
                      <ArrowRight className="mt-0.5 h-3.5 w-3.5 shrink-0 text-blue-500" />
                      <span>
                        <strong className="text-[var(--text-primary)]">
                          {d.decision}:
                        </strong>{' '}
                        {d.rationale}
                      </span>
                    </div>
                  ))}
                </div>

                {/* Compact Stack Icons */}
                <div className="flex flex-wrap gap-1.5 border-t border-[var(--border-subtle)] pt-4">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-secondary)]"
                    >
                      <TechIcon name={tech} className="h-3.5 w-3.5" />
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
