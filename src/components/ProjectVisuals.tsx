import React from 'react';
import {
  Activity,
  CheckCircle2,
  Database,
  Lock,
  ShieldCheck,
  Zap,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import {
  AirflowIcon,
  DockerIcon,
  FastApiIcon,
  GcpLogo,
  KubernetesIcon,
  PostgresIcon,
  PythonIcon,
  ReactIcon,
  RedisIcon,
  ScikitIcon,
} from './TechIcons';

export const ProjectVisual: React.FC<{ labType: ProjectCaseStudy['labType'] }> = ({
  labType,
}) => {
  if (labType === 'observability') {
    return (
      <div className="relative flex min-h-[168px] sm:h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-blue-500/8 via-transparent to-cyan-500/8 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 font-medium text-[var(--text-primary)] min-w-0">
            <GcpLogo className="h-4 w-4 shrink-0" />
            <span className="truncate">Cloud Service Telemetry</span>
          </div>
          <span className="shrink-0 font-mono-tabular text-emerald-500 font-semibold">
            150+ Services
          </span>
        </div>

        <svg viewBox="0 0 320 68" className="my-2 h-14 sm:h-16 w-full" aria-hidden="true">
          <defs>
            <linearGradient id="obsGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#3B82F6" stopOpacity="0.35" />
              <stop offset="100%" stopColor="#3B82F6" stopOpacity="0" />
            </linearGradient>
          </defs>
          <path
            d="M0 52 Q 40 44, 80 47 T 160 30 T 240 36 T 320 16 L 320 68 L 0 68 Z"
            fill="url(#obsGrad)"
          />
          <path
            d="M0 52 Q 40 44, 80 47 T 160 30 T 240 36 T 320 16"
            fill="none"
            stroke="#3B82F6"
            strokeWidth="2.2"
          />
          <circle cx="160" cy="30" r="3.5" fill="#10B981" />
          <circle cx="320" cy="16" r="3.5" fill="#3B82F6" />
        </svg>

        <div className="grid grid-cols-3 gap-1.5 sm:gap-2 text-[10px]">
          <div className="flex items-center justify-center sm:justify-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5 min-w-0">
            <FastApiIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-medium text-[var(--text-secondary)]">
              FastAPI
            </span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5 min-w-0">
            <RedisIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-medium text-[var(--text-secondary)]">
              Redis
            </span>
          </div>
          <div className="flex items-center justify-center sm:justify-start gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-1.5 min-w-0">
            <KubernetesIcon className="h-3.5 w-3.5 shrink-0" />
            <span className="truncate font-medium text-[var(--text-secondary)]">
              GKE HPA
            </span>
          </div>
        </div>
      </div>
    );
  }

  if (labType === 'tasks') {
    return (
      <div className="relative flex min-h-[168px] sm:h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-emerald-500/8 via-transparent to-teal-500/8 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 font-medium text-[var(--text-primary)] min-w-0">
            <Zap className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            <span className="truncate">Celery Worker Topology</span>
          </div>
          <span className="shrink-0 font-mono-tabular text-emerald-500 font-semibold">
            Idempotent
          </span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 sm:gap-2 py-2">
          <div className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-2.5 shadow-xs">
            <FastApiIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="truncate max-w-full text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
              FastAPI
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-2.5 shadow-xs">
            <RedisIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="truncate max-w-full text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
              Redis Q
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-2.5 shadow-xs">
            <KubernetesIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="truncate max-w-full text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
              Workers
            </span>
          </div>
          <div className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-1.5 py-2.5 shadow-xs">
            <PostgresIcon className="h-4 w-4 sm:h-5 sm:w-5" />
            <span className="truncate max-w-full text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
              Cloud SQL
            </span>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[10px] text-[var(--text-secondary)]">
          <span className="flex items-center gap-1.5 truncate">
            <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
            <span className="truncate">Backoff + DLQ Guard</span>
          </span>
          <span className="shrink-0 font-mono-tabular text-[var(--text-muted)]">
            Prometheus
          </span>
        </div>
      </div>
    );
  }

  if (labType === 'pipeline') {
    return (
      <div className="relative flex min-h-[168px] sm:h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-cyan-500/8 via-transparent to-blue-500/8 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 font-medium text-[var(--text-primary)] min-w-0">
            <AirflowIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">Beam + BigQuery</span>
          </div>
          <span className="shrink-0 font-mono-tabular text-cyan-500 font-semibold">
            Streaming &amp; Batch
          </span>
        </div>

        <div className="grid grid-cols-3 gap-2 py-1">
          <div className="flex flex-col gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
            <div className="flex items-center gap-1 min-w-0">
              <GcpLogo className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
                Pub/Sub
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-cyan-500/20">
              <div className="h-full w-4/5 rounded-full bg-cyan-500" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
            <div className="flex items-center gap-1 min-w-0">
              <PythonIcon className="h-3.5 w-3.5 shrink-0" />
              <span className="truncate text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
                Beam ETL
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-amber-500/20">
              <div className="h-full w-full rounded-full bg-amber-500" />
            </div>
          </div>

          <div className="flex flex-col gap-1.5 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-2">
            <div className="flex items-center gap-1 min-w-0">
              <Database className="h-3.5 w-3.5 shrink-0 text-blue-500" />
              <span className="truncate text-[9.5px] sm:text-[10px] font-semibold text-[var(--text-primary)]">
                BigQuery
              </span>
            </div>
            <div className="h-1.5 w-full rounded-full bg-emerald-500/20">
              <div className="h-full w-2/3 rounded-full bg-emerald-500" />
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[10px] text-[var(--text-secondary)]">
          <span className="truncate">Partitioned + dbt Marts</span>
          <span className="shrink-0 font-mono-tabular font-semibold text-emerald-500">
            Validated
          </span>
        </div>
      </div>
    );
  }

  if (labType === 'anomaly') {
    return (
      <div className="relative flex min-h-[168px] sm:h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-violet-500/8 via-transparent to-indigo-500/8 p-3.5 sm:p-4">
        <div className="flex items-center justify-between gap-2 text-[11px]">
          <div className="flex items-center gap-1.5 font-medium text-[var(--text-primary)] min-w-0">
            <ScikitIcon className="h-4 w-4 shrink-0" />
            <span className="truncate">Isolation Forest + XGBoost</span>
          </div>
          <span className="shrink-0 font-mono-tabular font-semibold text-violet-500">
            87% Precision
          </span>
        </div>

        <svg viewBox="0 0 320 76" className="my-1 h-16 sm:h-20 w-full" aria-hidden="true">
          <rect x="0" y="32" width="320" height="26" rx="4" fill="#8B5CF6" fillOpacity="0.09" />
          <line
            x1="0"
            y1="32"
            x2="320"
            y2="32"
            stroke="#8B5CF6"
            strokeOpacity="0.35"
            strokeDasharray="4 4"
          />
          <path
            d="M 0 48 L 35 45 L 65 49 L 95 42 L 122 14 L 148 46 L 185 43 L 220 47 L 250 18 L 278 44 L 320 42"
            fill="none"
            stroke="#8B5CF6"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <circle cx="122" cy="14" r="5" fill="#F43F5E" fillOpacity="0.25" />
          <circle cx="122" cy="14" r="3" fill="#F43F5E" />
          <circle cx="250" cy="18" r="5" fill="#F43F5E" fillOpacity="0.25" />
          <circle cx="250" cy="18" r="3" fill="#F43F5E" />
        </svg>

        <div className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[10px] text-[var(--text-secondary)]">
          <span className="flex items-center gap-1.5 truncate">
            <Activity className="h-3.5 w-3.5 shrink-0 text-rose-500" />
            <span className="truncate">CPU · Memory · Latency</span>
          </span>
          <span className="shrink-0 font-mono-tabular text-[var(--text-muted)]">
            MLflow
          </span>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex min-h-[168px] sm:h-44 w-full flex-col justify-between overflow-hidden rounded-xl border border-[var(--border-subtle)] bg-gradient-to-br from-amber-500/8 via-transparent to-orange-500/8 p-3.5 sm:p-4">
      <div className="flex items-center justify-between gap-2 text-[11px]">
        <div className="flex items-center gap-1.5 font-medium text-[var(--text-primary)] min-w-0">
          <ShieldCheck className="h-4 w-4 shrink-0 text-amber-500" />
          <span className="truncate">OAuth 2.0 + Cloud IAM</span>
        </div>
        <span className="shrink-0 font-mono-tabular font-semibold text-amber-500">
          RBAC
        </span>
      </div>

      <div className="space-y-1.5 my-1">
        {[
          { role: 'Platform Admin', scope: 'Config · IAM · Audit', ok: true },
          { role: 'Service Operator', scope: 'Config · Audit', ok: true },
          { role: 'Viewer', scope: 'Read Only', ok: false },
        ].map((row) => (
          <div
            key={row.role}
            className="flex items-center justify-between gap-2 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-[10px]"
          >
            <div className="flex items-center gap-1.5 font-semibold text-[var(--text-primary)] min-w-0">
              <Lock className="h-3 w-3 shrink-0 text-amber-500" />
              <span className="truncate">{row.role}</span>
            </div>
            <span className="hidden sm:inline text-[var(--text-muted)]">{row.scope}</span>
            <span
              className={`shrink-0 font-mono-tabular font-bold ${
                row.ok ? 'text-emerald-500' : 'text-[var(--text-muted)]'
              }`}
            >
              {row.ok ? 'WRITE' : 'READ'}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between gap-2 text-[10px] text-[var(--text-muted)]">
        <span className="flex items-center gap-1.5 truncate">
          <ReactIcon className="h-3.5 w-3.5 shrink-0" />
          <span className="truncate">React · Django REST · GKE</span>
        </span>
        <DockerIcon className="h-4 w-4 shrink-0" />
      </div>
    </div>
  );
};
