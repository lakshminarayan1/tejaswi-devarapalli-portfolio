import React, { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { GOOGLE_ACHIEVEMENTS, GOOGLE_EXPERIENCE_META } from '../data/portfolioData';
import { GoogleLogo, TechIcon } from './TechIcons';

const SHORT_SUMMARIES: Record<string, { metric: string; line: string; icon: string }> = {
  'g-pubsub-pipeline': {
    metric: '2M events/day · 99.9% SLA',
    line: 'Built Pub/Sub & Dataflow pipelines with schema checks, deduplication, and DLQs.',
    icon: 'Cloud Pub/Sub',
  },
  'g-api-optimization': {
    metric: '-42% p95 · +35% QPS',
    line: 'Sped up Python REST APIs via Redis caching, pooling, batching, and async execution.',
    icon: 'Redis',
  },
  'g-bigquery-opt': {
    metric: '-38% runtime · -32% scans',
    line: 'Optimized BigQuery workflows using partitioned tables and reusable SQL models.',
    icon: 'BigQuery',
  },
  'g-cloud-workflows': {
    metric: '12 teams',
    line: 'Built Python services & React/TS portals integrated with GCP Console APIs.',
    icon: 'React',
  },
  'g-monitoring-dashboards': {
    metric: '150+ services',
    line: 'Developed real-time React & TypeScript dashboards over Cloud Monitoring and Logging.',
    icon: 'TypeScript',
  },
  'g-async-workers': {
    metric: '-45% duplicates',
    line: 'Engineered idempotent async Pub/Sub workers with concurrency limits and backoff.',
    icon: 'Python',
  },
  'g-gke-availability': {
    metric: '99.9% SLA',
    line: 'Deployed Dockerized Python workloads on GKE with readiness probes and HPA.',
    icon: 'Kubernetes',
  },
  'g-iam-rbac': {
    metric: '20 workflows',
    line: 'Enforced resource-level Google Cloud IAM RBAC with immutable audit logs.',
    icon: 'IAM',
  },
  'g-anomaly-ml': {
    metric: '87% precision',
    line: 'Prototyped Scikit-learn anomaly detection over cloud utilization vs. incidents.',
    icon: 'Scikit-learn',
  },
  'g-ci-quality': {
    metric: '-30% defects',
    line: 'Strengthened release quality via Pytest integration suites and CI/CD gates.',
    icon: 'Pytest',
  },
};

export const ExperienceSection: React.FC = () => {
  const [expanded, setExpanded] = useState(false);

  const desktopItems = expanded
    ? GOOGLE_ACHIEVEMENTS
    : GOOGLE_ACHIEVEMENTS.slice(0, 5);
  const mobileItems = expanded
    ? GOOGLE_ACHIEVEMENTS
    : GOOGLE_ACHIEVEMENTS.slice(0, 3);

  return (
    <section
      id="experience"
      className="border-t border-[var(--border-subtle)] py-10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Role Header */}
          <div className="lg:col-span-4 space-y-2.5 sm:space-y-3">
            <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
              Experience
            </div>

            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl sm:rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] shadow-xs">
                <GoogleLogo className="h-5 w-5" />
              </div>
              <div>
                <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
                  {GOOGLE_EXPERIENCE_META.company}
                </h2>
                <div className="text-xs sm:text-sm font-medium text-[var(--text-secondary)]">
                  {GOOGLE_EXPERIENCE_META.role}
                </div>
              </div>
            </div>

            <div className="font-mono-tabular text-xs text-[var(--text-muted)]">
              {GOOGLE_EXPERIENCE_META.period} · {GOOGLE_EXPERIENCE_META.duration}
            </div>

            <p className="hidden sm:block text-sm leading-relaxed text-[var(--text-secondary)]">
              Shipped cloud platforms, streaming pipelines, and ML reliability tooling
              across 12 teams and 150+ production services.
            </p>
          </div>

          {/* Mobile: Compact Single List (Top 3 by default, minimal text) */}
          <div className="md:hidden space-y-3">
            <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-2xl">
              {mobileItems.map((item) => {
                const meta = SHORT_SUMMARIES[item.id];
                return (
                  <div key={item.id} className="flex items-start gap-3 p-3.5">
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                      <TechIcon name={meta?.icon ?? item.technologies[0]} className="h-4 w-4" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
                        {item.title}
                      </h3>
                      <div className="mt-0.5 font-mono-tabular text-[11px] font-semibold text-emerald-500">
                        {meta?.metric ?? item.metricBadge}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text-secondary)] cursor-pointer"
            >
              {expanded ? (
                <>
                  <ChevronUp className="h-3.5 w-3.5" />
                  Show top 3
                </>
              ) : (
                <>
                  <ChevronDown className="h-3.5 w-3.5" />
                  Show all 10 highlights
                </>
              )}
            </button>
          </div>

          {/* Desktop: Full 5-to-10 Editorial Cards */}
          <div className="hidden md:block lg:col-span-8 space-y-2.5">
            {desktopItems.map((item) => {
              const meta = SHORT_SUMMARIES[item.id];
              return (
                <div
                  key={item.id}
                  className="surface-card flex items-start gap-3.5 rounded-2xl p-4"
                >
                  <div className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                    <TechIcon name={meta?.icon ?? item.technologies[0]} className="h-5 w-5" />
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                        {item.title}
                      </h3>
                      <span className="shrink-0 font-mono-tabular text-xs font-semibold text-emerald-500">
                        {meta?.metric ?? item.metricBadge}
                      </span>
                    </div>
                    <p className="mt-1 text-sm leading-relaxed text-[var(--text-secondary)]">
                      {meta?.line ?? item.summary}
                    </p>
                  </div>
                </div>
              );
            })}

            <button
              type="button"
              onClick={() => setExpanded((v) => !v)}
              className="mt-2 inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-2 text-xs font-semibold text-[var(--text-secondary)] transition hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              {expanded ? (
                <>
                  <ChevronUp className="h-4 w-4" />
                  Show top 5 highlights
                </>
              ) : (
                <>
                  <ChevronDown className="h-4 w-4" />
                  Show all 10 highlights
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
