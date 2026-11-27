import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Activity,
  CheckCircle2,
  Database,
  Lock,
  Play,
  RefreshCw,
  ShieldAlert,
  ShieldCheck,
  Sparkles,
  Zap,
} from 'lucide-react';
import type { ProjectCaseStudy } from '../data/portfolioData';
import {
  FastApiIcon,
  GcpLogo,
  KubernetesIcon,
  PostgresIcon,
  RedisIcon,
  ScikitIcon,
} from './TechIcons';

interface ProjectLiveLabProps {
  labType: ProjectCaseStudy['labType'];
}

/* -------------------------------------------------------------------------- */
/* 01. Cloud Infrastructure Observability: Animated Waveform + GKE HPA + Cache */
/* -------------------------------------------------------------------------- */
const ObservabilityLab: React.FC = () => {
  const [redisEnabled, setRedisEnabled] = useState(true);
  const [spikeActive, setSpikeActive] = useState(false);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setTick((t) => (t + 1) % 12), 850);
    return () => clearInterval(id);
  }, []);

  const podCount = spikeActive ? 6 : 3;
  const baseLatency = redisEnabled ? 29 : 142;
  const liveLatency = baseLatency + (spikeActive ? (redisEnabled ? 18 : 96) : 0) + (tick % 4);
  const throughput = spikeActive ? '12.4k/s' : '4.8k/s';

  const points = Array.from({ length: 14 }, (_, i) => {
    const x = i * 24;
    const wave = Math.sin((i + tick) * 0.75) * (spikeActive ? 14 : 6);
    const baseline = redisEnabled ? 48 : 24;
    const spikeOffset = spikeActive && i > 7 ? -10 : 0;
    const y = Math.max(8, Math.min(64, baseline + wave + spikeOffset));
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setRedisEnabled((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            redisEnabled
              ? 'bg-emerald-600 text-white hover:bg-emerald-500'
              : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
          }`}
        >
          <RedisIcon className="h-4 w-4" />
          <span>Redis Cache: {redisEnabled ? 'ON' : 'OFF'}</span>
        </button>

        <button
          type="button"
          onClick={() => setSpikeActive((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            spikeActive
              ? 'bg-amber-600 text-white hover:bg-amber-500'
              : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
          }`}
        >
          <Zap className="h-3.5 w-3.5" />
          <span>{spikeActive ? 'Normalize Traffic' : 'Simulate Traffic Spike'}</span>
        </button>
      </div>

      {/* Live Animated SVG Stream */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4">
        <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-2 font-semibold text-[var(--text-primary)]">
            <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>p95 API Latency Stream</span>
          </div>
          <div className="flex items-center gap-4 font-mono-tabular">
            <span className={redisEnabled ? 'text-emerald-500 font-bold' : 'text-amber-500 font-bold'}>
              {liveLatency} ms
            </span>
            <span className="text-[var(--text-muted)]">{throughput}</span>
          </div>
        </div>

        <svg viewBox="0 0 312 72" className="mt-3 h-20 w-full" aria-hidden="true">
          <polyline
            fill="none"
            stroke={redisEnabled ? '#10B981' : '#F59E0B'}
            strokeWidth="2.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            points={points}
          />
        </svg>

        {/* Animated GKE HPA Pods */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
          <div className="flex items-center gap-2 text-xs font-medium text-[var(--text-secondary)]">
            <KubernetesIcon className="h-4 w-4" />
            <span>GKE Autoscale Pods ({podCount}/8)</span>
          </div>
          <div className="flex items-center gap-1.5">
            {Array.from({ length: podCount }, (_, idx) => (
              <motion.span
                key={idx}
                initial={{ scale: 0.4, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="h-3 w-5 rounded-sm bg-blue-500/80"
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 02. Distributed Task Orchestrator: Animated Celery Lane & Idempotency       */
/* -------------------------------------------------------------------------- */
interface TaskToken {
  id: string;
  label: string;
  stage: 'SUCCEEDED' | 'RETRYING' | 'DEDUPED';
}

const TasksLab: React.FC = () => {
  const [counts, setCounts] = useState({ ok: 14, retry: 1, dedup: 3 });
  const [recent, setRecent] = useState<TaskToken[]>([
    { id: 't-1', label: 'sync_metrics #904', stage: 'SUCCEEDED' },
    { id: 't-2', label: 'billing_agg #905', stage: 'DEDUPED' },
  ]);

  const trigger = (mode: 'ok' | 'retry' | 'dedup') => {
    const num = Math.floor(906 + Math.random() * 90);
    if (mode === 'ok') {
      setCounts((c) => ({ ...c, ok: c.ok + 1 }));
      setRecent((r) => [
        { id: `${Date.now()}`, label: `sync_job #${num}`, stage: 'SUCCEEDED' },
        ...r.slice(0, 2),
      ]);
    } else if (mode === 'retry') {
      setCounts((c) => ({ ...c, retry: c.retry + 1 }));
      setRecent((r) => [
        { id: `${Date.now()}`, label: `webhook #${num} (2s->4s)`, stage: 'RETRYING' },
        ...r.slice(0, 2),
      ]);
    } else {
      setCounts((c) => ({ ...c, dedup: c.dedup + 1 }));
      setRecent((r) => [
        { id: `${Date.now()}`, label: `idem_key #905 blocked`, stage: 'DEDUPED' },
        ...r.slice(0, 2),
      ]);
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => trigger('ok')}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 px-3.5 py-2 text-xs font-semibold text-white hover:bg-emerald-500 cursor-pointer"
        >
          <Play className="h-3.5 w-3.5" />
          Dispatch Job
        </button>
        <button
          type="button"
          onClick={() => trigger('retry')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
        >
          <RefreshCw className="h-3.5 w-3.5 text-amber-500" />
          Simulate Timeout
        </button>
        <button
          type="button"
          onClick={() => trigger('dedup')}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
        >
          <ShieldCheck className="h-3.5 w-3.5 text-blue-500" />
          Replay Duplicate
        </button>
      </div>

      {/* Animated Worker Counters */}
      <div className="grid grid-cols-3 gap-2.5">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center">
          <div className="font-display text-xl font-bold text-emerald-500">{counts.ok}</div>
          <div className="text-[11px] text-[var(--text-muted)]">Committed</div>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center">
          <div className="font-display text-xl font-bold text-amber-500">{counts.retry}</div>
          <div className="text-[11px] text-[var(--text-muted)]">Backoff Queue</div>
        </div>
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center">
          <div className="font-display text-xl font-bold text-blue-500">{counts.dedup}</div>
          <div className="text-[11px] text-[var(--text-muted)]">Dedup Blocked</div>
        </div>
      </div>

      {/* Animated Pipeline Stream */}
      <div className="space-y-2">
        <AnimatePresence initial={false}>
          {recent.map((item) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, x: -14 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="flex items-center justify-between rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-xs"
            >
              <div className="flex items-center gap-2 font-mono-tabular font-medium text-[var(--text-primary)]">
                <FastApiIcon className="h-4 w-4 shrink-0" />
                <span>{item.label}</span>
              </div>
              <span
                className={`rounded-md px-2 py-0.5 font-mono-tabular text-[10px] font-bold ${
                  item.stage === 'SUCCEEDED'
                    ? 'bg-emerald-500/15 text-emerald-500'
                    : item.stage === 'RETRYING'
                    ? 'bg-amber-500/15 text-amber-500'
                    : 'bg-blue-500/15 text-blue-500'
                }`}
              >
                {item.stage}
              </span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 03. Streaming Analytics: Animated BigQuery Partition Grid & Quality Guard   */
/* -------------------------------------------------------------------------- */
const PipelineLab: React.FC = () => {
  const [partitioned, setPartitioned] = useState(true);
  const [rejectedCount, setRejectedCount] = useState(42);

  const partitions = Array.from({ length: 12 }, (_, idx) => {
    const active = partitioned ? idx >= 10 : true;
    return { id: `P${idx + 1}`, active };
  });

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={() => setPartitioned((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-xl px-3.5 py-2 text-xs font-semibold transition cursor-pointer ${
            partitioned
              ? 'bg-cyan-600 text-white hover:bg-cyan-500'
              : 'border border-[var(--border-strong)] bg-[var(--bg-canvas)] text-[var(--text-primary)]'
          }`}
        >
          <Database className="h-3.5 w-3.5" />
          <span>{partitioned ? 'Partition Pruning: ON' : 'Full Table Scan'}</span>
        </button>

        <button
          type="button"
          onClick={() => setRejectedCount((n) => n + 1)}
          className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3.5 py-2 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
        >
          <Sparkles className="h-3.5 w-3.5 text-amber-500" />
          <span>Inject Dirty Row (Beam Guard)</span>
        </button>
      </div>

      {/* Animated BigQuery Partition Matrix */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-4 space-y-3">
        <div className="flex items-center justify-between text-xs">
          <span className="font-semibold text-[var(--text-primary)]">
            BigQuery Partitions Scanned ({partitioned ? '2 / 12' : '12 / 12'})
          </span>
          <span className="font-mono-tabular font-bold text-cyan-500">
            {partitioned ? '22.4 GB · 1.8s' : '184.0 GB · 6.4s'}
          </span>
        </div>

        <div className="grid grid-cols-6 sm:grid-cols-12 gap-1.5">
          {partitions.map((p) => (
            <motion.div
              key={p.id}
              animate={{
                scale: p.active ? 1 : 0.94,
                opacity: p.active ? 1 : 0.25,
              }}
              transition={{ duration: 0.25 }}
              className={`flex h-9 items-center justify-center rounded-lg border font-mono-tabular text-[10px] font-bold ${
                p.active
                  ? 'border-cyan-500/60 bg-cyan-500/15 text-cyan-700 dark:text-cyan-400'
                  : 'border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              }`}
            >
              {p.id}
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-between border-t border-[var(--border-subtle)] pt-3 text-xs text-[var(--text-secondary)]">
          <span className="flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
            Apache Beam Quality Gate Active
          </span>
          <span className="font-mono-tabular text-amber-500 font-semibold">
            {rejectedCount} bad events quarantined
          </span>
        </div>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 04. ML Anomaly Detection: Animated Signal + Live Sliders                   */
/* -------------------------------------------------------------------------- */
const AnomalyLab: React.FC = () => {
  const [cpu, setCpu] = useState(86);
  const [mem, setMem] = useState(74);
  const [latency, setLatency] = useState(280);
  const [phase, setPhase] = useState(0);

  useEffect(() => {
    const id = setInterval(() => setPhase((p) => (p + 1) % 20), 700);
    return () => clearInterval(id);
  }, []);

  const score = Math.min(
    0.99,
    Math.max(
      0.05,
      Math.max(0, (cpu - 50) / 50) * 0.42 +
        Math.max(0, (mem - 55) / 45) * 0.26 +
        Math.max(0, (latency - 110) / 390) * 0.32
    )
  );

  const isAnomaly = score >= 0.65;

  const wavePoints = Array.from({ length: 14 }, (_, i) => {
    const x = i * 24;
    const isPeak = i === 10;
    const base = 52 - (score * 20);
    const jitter = Math.sin((i + phase) * 0.8) * 4;
    const y = isPeak ? Math.max(8, 56 - score * 48) : Math.max(14, Math.min(60, base + jitter));
    return `${x},${y.toFixed(1)}`;
  }).join(' ');

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => {
              setCpu(38);
              setMem(44);
              setLatency(85);
            }}
            className="rounded-xl border border-[var(--border-strong)] bg-[var(--bg-canvas)] px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-[var(--bg-surface-elevated)] cursor-pointer"
          >
            Normal Load
          </button>
          <button
            type="button"
            onClick={() => {
              setCpu(94);
              setMem(88);
              setLatency(410);
            }}
            className="rounded-xl bg-rose-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-rose-500 cursor-pointer"
          >
            Inject Anomaly Spike
          </button>
        </div>

        <div className="flex items-center gap-2 font-mono-tabular text-xs">
          <ScikitIcon className="h-4 w-4" />
          <span className="font-bold text-[var(--text-primary)]">{score.toFixed(2)}</span>
          <span
            className={`rounded-md px-2 py-0.5 text-[10px] font-bold ${
              isAnomaly ? 'bg-rose-500/15 text-rose-500' : 'bg-emerald-500/15 text-emerald-500'
            }`}
          >
            {isAnomaly ? 'ANOMALY' : 'NOMINAL'}
          </span>
        </div>
      </div>

      {/* Live Animated Anomaly Curve */}
      <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5">
        <svg viewBox="0 0 312 68" className="h-16 w-full" aria-hidden="true">
          <line
            x1="0"
            y1="26"
            x2="312"
            y2="26"
            stroke="#F43F5E"
            strokeOpacity="0.4"
            strokeDasharray="4 4"
          />
          <polyline
            fill="none"
            stroke={isAnomaly ? '#F43F5E' : '#8B5CF6'}
            strokeWidth="2.4"
            strokeLinejoin="round"
            points={wavePoints}
          />
        </svg>

        {/* Animated Risk Bar */}
        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[var(--bg-surface)]">
          <motion.div
            animate={{ width: `${Math.round(score * 100)}%` }}
            transition={{ type: 'spring', stiffness: 180, damping: 22 }}
            className={`h-full rounded-full ${
              isAnomaly ? 'bg-rose-500' : 'bg-violet-500'
            }`}
          />
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
        <label className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
          <div className="flex justify-between font-mono-tabular">
            <span className="text-[var(--text-muted)]">CPU</span>
            <span className="font-bold text-blue-500">{cpu}%</span>
          </div>
          <input
            type="range"
            min={15}
            max={99}
            value={cpu}
            onChange={(e) => setCpu(Number(e.target.value))}
            className="mt-2 w-full accent-blue-500 cursor-pointer"
          />
        </label>

        <label className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
          <div className="flex justify-between font-mono-tabular">
            <span className="text-[var(--text-muted)]">Memory</span>
            <span className="font-bold text-violet-500">{mem}%</span>
          </div>
          <input
            type="range"
            min={20}
            max={98}
            value={mem}
            onChange={(e) => setMem(Number(e.target.value))}
            className="mt-2 w-full accent-violet-500 cursor-pointer"
          />
        </label>

        <label className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-xs">
          <div className="flex justify-between font-mono-tabular">
            <span className="text-[var(--text-muted)]">Latency</span>
            <span className="font-bold text-amber-500">{latency}ms</span>
          </div>
          <input
            type="range"
            min={35}
            max={500}
            value={latency}
            onChange={(e) => setLatency(Number(e.target.value))}
            className="mt-2 w-full accent-amber-500 cursor-pointer"
          />
        </label>
      </div>
    </div>
  );
};

/* -------------------------------------------------------------------------- */
/* 05. IAM Portal: Animated Policy Evaluation Pipeline                        */
/* -------------------------------------------------------------------------- */
type RoleKey = 'viewer' | 'operator' | 'admin';
type ActionKey = 'READ_CONFIG' | 'UPDATE_HPA' | 'BIND_IAM';

const POLICY_MATRIX: Record<RoleKey, ActionKey[]> = {
  viewer: ['READ_CONFIG'],
  operator: ['READ_CONFIG', 'UPDATE_HPA'],
  admin: ['READ_CONFIG', 'UPDATE_HPA', 'BIND_IAM'],
};

const IamLab: React.FC = () => {
  const [role, setRole] = useState<RoleKey>('operator');
  const [action, setAction] = useState<ActionKey>('UPDATE_HPA');

  const allowed = POLICY_MATRIX[role].includes(action);

  return (
    <div className="space-y-4">
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="text-[11px] font-semibold uppercase text-[var(--text-muted)]">
            Identity Role
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['viewer', 'operator', 'admin'] as const).map((r) => (
              <button
                key={r}
                type="button"
                onClick={() => setRole(r)}
                className={`rounded-lg px-2.5 py-1 text-xs font-semibold capitalize transition cursor-pointer ${
                  role === r
                    ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {r}
              </button>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 space-y-2">
          <div className="text-[11px] font-semibold uppercase text-[var(--text-muted)]">
            Requested Action
          </div>
          <div className="flex flex-wrap gap-1.5">
            {(['READ_CONFIG', 'UPDATE_HPA', 'BIND_IAM'] as const).map((act) => (
              <button
                key={act}
                type="button"
                onClick={() => setAction(act)}
                className={`rounded-lg px-2.5 py-1 font-mono-tabular text-[11px] font-semibold transition cursor-pointer ${
                  action === act
                    ? 'bg-blue-600 text-white'
                    : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)]'
                }`}
              >
                {act}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Animated Check Pipeline */}
      <div className="grid grid-cols-3 gap-2">
        <div className="flex flex-col items-center gap-1 rounded-xl border border-emerald-500/30 bg-emerald-500/5 p-3 text-center">
          <Lock className="h-4 w-4 text-emerald-500" />
          <span className="text-[11px] font-semibold text-[var(--text-primary)]">
            OAuth 2.0
          </span>
          <span className="font-mono-tabular text-[10px] text-emerald-500">Valid</span>
        </div>

        <motion.div
          key={`${role}-${action}`}
          initial={{ scale: 0.95 }}
          animate={{ scale: 1 }}
          className={`flex flex-col items-center gap-1 rounded-xl border p-3 text-center ${
            allowed
              ? 'border-emerald-500/40 bg-emerald-500/10'
              : 'border-rose-500/40 bg-rose-500/10'
          }`}
        >
          <GcpLogo className="h-4 w-4" />
          <span className="text-[11px] font-semibold text-[var(--text-primary)]">
            Cloud IAM
          </span>
          <span
            className={`font-mono-tabular text-[10px] font-bold ${
              allowed ? 'text-emerald-500' : 'text-rose-500'
            }`}
          >
            {allowed ? '200 ALLOW' : '403 DENY'}
          </span>
        </motion.div>

        <div className="flex flex-col items-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3 text-center">
          <PostgresIcon className="h-4 w-4" />
          <span className="text-[11px] font-semibold text-[var(--text-primary)]">
            Audit Log
          </span>
          <span className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
            Recorded
          </span>
        </div>
      </div>

      <div
        className={`flex items-center gap-2 rounded-xl border px-3.5 py-2.5 text-xs font-medium ${
          allowed
            ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-500'
            : 'border-rose-500/30 bg-rose-500/10 text-rose-500'
        }`}
      >
        {allowed ? (
          <ShieldCheck className="h-4 w-4 shrink-0" />
        ) : (
          <ShieldAlert className="h-4 w-4 shrink-0" />
        )}
        <span>
          {allowed
            ? `Role "${role}" authorized for ${action}; change persisted to PostgreSQL audit table.`
            : `Role "${role}" denied for ${action} by least-privilege Google Cloud IAM policy.`}
        </span>
      </div>
    </div>
  );
};

export const ProjectLiveLab: React.FC<ProjectLiveLabProps> = ({ labType }) => {
  switch (labType) {
    case 'observability':
      return <ObservabilityLab />;
    case 'tasks':
      return <TasksLab />;
    case 'pipeline':
      return <PipelineLab />;
    case 'anomaly':
      return <AnomalyLab />;
    case 'iam':
      return <IamLab />;
    default:
      return (
        <div className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
          <Activity className="h-4 w-4" />
          Interactive preview unavailable.
        </div>
      );
  }
};
