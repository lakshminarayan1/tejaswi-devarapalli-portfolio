import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';
import { TechIcon } from './TechIcons';

interface Pillar {
  id: string;
  shortLabel: string;
  title: string;
  subtitle: string;
  items: string[];
}

const PILLARS: Pillar[] = [
  {
    id: 'backend',
    shortLabel: 'Backend',
    title: 'Languages & Backend',
    subtitle: 'High-throughput APIs, async workers & core languages',
    items: ['Python', 'TypeScript', 'JavaScript', 'Java', 'SQL', 'FastAPI', 'Django', 'Flask', 'Celery'],
  },
  {
    id: 'frontend',
    shortLabel: 'Frontend',
    title: 'Frontend & Product UI',
    subtitle: 'Real-time operational consoles & state management',
    items: ['React.js', 'Redux', 'HTML5', 'CSS3'],
  },
  {
    id: 'cloud-data',
    shortLabel: 'GCP & Data',
    title: 'Google Cloud & Data Systems',
    subtitle: 'Event-driven pipelines, warehousing & relational storage',
    items: ['GCP', 'Cloud Pub/Sub', 'Dataflow', 'BigQuery', 'Cloud Spanner', 'PostgreSQL', 'MySQL', 'Redis', 'Cloud IAM'],
  },
  {
    id: 'devops-ml',
    shortLabel: 'AI & Ops',
    title: 'DevOps, Applied AI & QA',
    subtitle: 'Container orchestration, anomaly detection & CI gates',
    items: ['Docker', 'Kubernetes', 'Jenkins', 'Git', 'Scikit-learn', 'TensorFlow', 'Pytest', 'JUnit'],
  },
];

const SKILL_PROOF: Record<string, string> = {
  Python: 'Core language across 5+ yrs at Google & all 5 architecture systems',
  TypeScript: 'Typed React observability & service portals across 150+ cloud services',
  JavaScript: 'Frontend components, Redux flows, and Jest integration suites',
  Java: 'Microservices & JUnit automated regression testing',
  SQL: 'Partitioned BigQuery transformations (-38% runtime, -32% data scans)',
  FastAPI: 'Async telemetry, Celery job submission & ML anomaly scoring endpoints',
  Django: 'Django REST Framework RBAC & configuration portal with PostgreSQL',
  Flask: 'Lightweight Python backend services & REST API integrations',
  Celery: 'Distributed Redis-backed task queues with retries & dead-letter handling',
  'React.js': 'Real-time dashboards & management UIs for 12 Google engineering teams',
  Redux: 'Redux Toolkit state normalization for multi-panel cloud dashboards',
  HTML5: 'Accessible, responsive browser layouts & semantic structure',
  CSS3: 'Modern responsive grids & high-contrast theme architectures',
  GCP: 'Google Cloud Professional Cloud Developer across Pub/Sub, Dataflow, GKE & IAM',
  'Cloud Pub/Sub': '2M+ daily infrastructure events processed at 99.9% delivery reliability',
  Dataflow: 'Apache Beam streaming/batch enrichment, cleansing & deduplication',
  BigQuery: 'Time-partitioned & clustered analytical marts (-38% query execution time)',
  'Cloud Spanner': 'Globally distributed relational storage & schema modeling',
  PostgreSQL: 'Job dependency tracking, idempotent guards & immutable audit diffs',
  MySQL: 'Indexed relational workloads & query optimization',
  Redis: 'Read-through caching cutting p95 API latency by 42% (+35% throughput)',
  'Cloud IAM': 'Resource-level RBAC enforced across 20 workflows with audit trails',
  Docker: 'Multi-stage containerization deployed across GKE and Cloud Run',
  Kubernetes: 'CKA Certified · GKE HPA, readiness probes & rolling deployments (99.9% SLA)',
  Jenkins: 'Automated CI/CD build, test & quality verification pipelines',
  Git: 'Version control, branch governance & collaborative code reviews',
  'Scikit-learn': '87% precision infrastructure anomaly detection (Isolation Forest)',
  TensorFlow: 'Applied deep learning classification & feature modeling',
  Pytest: 'Unit & API integration test automation (-30% recurring prod defects)',
  JUnit: 'Automated Java service verification & regression testing',
};

export const SkillsMatrix: React.FC = () => {
  const [selectedSkill, setSelectedSkill] = useState<string>('Python');
  const [mobilePillarId, setMobilePillarId] = useState<string>('backend');

  const activeMobilePillar =
    PILLARS.find((p) => p.id === mobilePillarId) ?? PILLARS[0];

  return (
    <section
      id="skills"
      className="border-t border-[var(--border-subtle)] py-10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Technical Stack
            </div>
            <h2 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
              Tools &amp; Technologies
            </h2>
          </div>

          <div className="flex items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3 py-2 text-xs">
            <Sparkles className="h-3.5 w-3.5 shrink-0 text-blue-500" />
            <span className="text-[var(--text-secondary)]">
              <strong className="text-[var(--text-primary)]">{selectedSkill}:</strong>{' '}
              {SKILL_PROOF[selectedSkill] ?? 'Tap any technology to inspect usage.'}
            </span>
          </div>
        </div>

        {/* Mobile: Single Tabbed Pillar View (Zero Vertical Clutter) */}
        <div className="mt-5 md:hidden space-y-3">
          <div className="grid grid-cols-4 gap-1.5">
            {PILLARS.map((pillar) => (
              <button
                key={pillar.id}
                type="button"
                onClick={() => {
                  setMobilePillarId(pillar.id);
                  setSelectedSkill(pillar.items[0]);
                }}
                className={`rounded-lg py-1.5 text-[11px] font-semibold transition cursor-pointer ${
                  mobilePillarId === pillar.id
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
                }`}
              >
                {pillar.shortLabel}
              </button>
            ))}
          </div>

          <div className="surface-card rounded-2xl p-4 space-y-3">
            <div className="text-xs font-bold text-[var(--text-primary)]">
              {activeMobilePillar.title}
            </div>
            <div className="flex flex-wrap gap-2">
              {activeMobilePillar.items.map((skill) => {
                const active = selectedSkill === skill;
                return (
                  <button
                    key={skill}
                    type="button"
                    onClick={() => setSelectedSkill(skill)}
                    className={`inline-flex items-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-xs font-medium transition cursor-pointer ${
                      active
                        ? 'border-blue-500 bg-blue-500/12 text-[var(--text-primary)] font-semibold'
                        : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)]'
                    }`}
                  >
                    <TechIcon name={skill} className="h-3.5 w-3.5 shrink-0" />
                    <span>{skill}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Desktop: Compact 2x2 Bento Grid (Unchanged) */}
        <div className="mt-8 hidden md:grid grid-cols-2 gap-4">
          {PILLARS.map((pillar) => (
            <div
              key={pillar.id}
              className="surface-card rounded-2xl p-5 space-y-4"
            >
              <div>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-0.5 text-xs text-[var(--text-muted)]">
                  {pillar.subtitle}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                {pillar.items.map((skill) => {
                  const active = selectedSkill === skill;
                  return (
                    <button
                      key={skill}
                      type="button"
                      onClick={() => setSelectedSkill(skill)}
                      className={`inline-flex items-center gap-2 rounded-xl border px-3 py-1.5 text-xs font-medium transition cursor-pointer ${
                        active
                          ? 'border-blue-500 bg-blue-500/12 text-[var(--text-primary)] font-semibold'
                          : 'border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]'
                      }`}
                    >
                      <TechIcon name={skill} className="h-4 w-4 shrink-0" />
                      <span>{skill}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
