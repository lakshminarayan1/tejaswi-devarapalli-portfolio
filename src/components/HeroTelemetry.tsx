import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowRight,
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import {
  DockerIcon,
  FastApiIcon,
  GcpLogo,
  GoogleLogo,
  KubernetesIcon,
  LinkedinBrandIcon,
  PostgresIcon,
  PythonIcon,
  ReactIcon,
  RedisIcon,
  ScikitIcon,
  TypeScriptIcon,
} from './TechIcons';

const KEY_METRICS = [
  {
    value: '2M+',
    label: 'Daily Cloud Events',
    sub: '99.9% delivery via Pub/Sub',
  },
  {
    value: '-42%',
    label: 'p95 API Latency',
    sub: '+35% throughput with Redis',
  },
  {
    value: '-38%',
    label: 'BigQuery Runtime',
    sub: '-32% unnecessary scans',
  },
  {
    value: '87%',
    label: 'ML Anomaly Precision',
    sub: '150+ monitored services',
  },
];

const CORE_STACK_ICONS = [
  { name: 'Python', icon: <PythonIcon className="h-5 w-5" /> },
  { name: 'TypeScript', icon: <TypeScriptIcon className="h-5 w-5" /> },
  { name: 'React', icon: <ReactIcon className="h-5 w-5" /> },
  { name: 'FastAPI', icon: <FastApiIcon className="h-5 w-5" /> },
  { name: 'GCP', icon: <GcpLogo className="h-5 w-5" /> },
  { name: 'Kubernetes', icon: <KubernetesIcon className="h-5 w-5" /> },
  { name: 'Docker', icon: <DockerIcon className="h-5 w-5" /> },
  { name: 'PostgreSQL', icon: <PostgresIcon className="h-5 w-5" /> },
  { name: 'Redis', icon: <RedisIcon className="h-5 w-5" /> },
  { name: 'Scikit-learn', icon: <ScikitIcon className="h-5 w-5" /> },
];

export const HeroTelemetry: React.FC = () => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  return (
    <section id="overview" className="py-8 sm:py-20 lg:py-26">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-7 sm:gap-12 lg:grid-cols-12">
          {/* Left: Clean Editorial Intro */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-7 space-y-4 sm:space-y-5"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs font-medium text-[var(--text-secondary)]">
              <span className="inline-flex items-center gap-2">
                <GoogleLogo className="h-4 w-4 shrink-0" />
                <span>Senior Software Engineer · Ex-Google</span>
              </span>
              <span className="hidden sm:inline text-[var(--text-muted)]">·</span>
              <span className="inline-flex items-center gap-1 text-[var(--text-muted)]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>Sunnyvale, CA</span>
              </span>
            </div>

            <h1 className="font-display text-3xl font-extrabold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
              Building resilient cloud platforms, distributed systems &amp; applied AI.
            </h1>

            <p className="max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:text-lg">
              Over 5+ years at Google, I engineered event-driven GCP pipelines,
              low-latency Python REST APIs, React observability platforms, and ML
              anomaly detection systems.
            </p>

            {/* Primary Actions */}
            <div className="flex flex-wrap items-center gap-2.5 sm:gap-3 pt-1">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-4 sm:px-5 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[var(--bg-canvas)] transition hover:opacity-90"
              >
                <span>View Selected Systems</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </a>

              <a
                href="#contact"
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--bg-surface)] px-4 py-2.5 sm:py-3 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition hover:bg-[var(--bg-surface-elevated)]"
              >
                <Mail className="h-4 w-4 text-blue-500" />
                <span>Contact</span>
              </a>
            </div>

            {/* Direct Contact Links: compact icons on mobile, full details on desktop */}
            <div className="flex flex-wrap items-center gap-x-4 sm:gap-x-5 gap-y-2 pt-1 text-xs font-medium text-[var(--text-muted)]">
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)] cursor-pointer max-w-full"
              >
                <Mail className="h-4 w-4 shrink-0 text-blue-500" />
                <span className="hidden sm:inline">{PROFILE.email}</span>
                <span className="sm:hidden">{copied ? 'Copied Email' : 'Copy Email'}</span>
                {copied ? (
                  <Check className="h-3.5 w-3.5 shrink-0 text-emerald-500" />
                ) : (
                  <Copy className="h-3 w-3 shrink-0 opacity-60" />
                )}
              </button>

              <a
                href={PROFILE.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
              >
                <LinkedinBrandIcon className="h-4 w-4 text-[#0A66C2]" />
                <span>LinkedIn</span>
              </a>

              <a
                href={PROFILE.phoneHref}
                className="inline-flex items-center gap-1.5 transition hover:text-[var(--text-primary)]"
              >
                <Phone className="h-3.5 w-3.5 text-emerald-500" />
                <span className="hidden sm:inline">{PROFILE.phone}</span>
                <span className="sm:hidden">Call</span>
              </a>
            </div>
          </motion.div>

          {/* Right: Clean KPI & Tech Stack Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="lg:col-span-5"
          >
            {/* Mobile: Minimal 2x2 KPI Strip without heavy card nesting */}
            <div className="grid grid-cols-2 gap-2.5 sm:hidden">
              {KEY_METRICS.map((item) => (
                <div
                  key={item.label}
                  className="surface-card rounded-xl p-3"
                >
                  <div className="font-display text-xl font-extrabold tracking-tight text-[var(--text-primary)]">
                    {item.value}
                  </div>
                  <div className="text-[11px] font-medium text-[var(--text-muted)]">
                    {item.label}
                  </div>
                </div>
              ))}
            </div>

            {/* Desktop/Tablet: Full Google Engineering Scale Card */}
            <div className="hidden sm:block surface-card rounded-2xl p-6 space-y-5">
              <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-3.5">
                <div className="flex items-center gap-2.5">
                  <GoogleLogo className="h-5 w-5 shrink-0" />
                  <div>
                    <div className="text-xs font-semibold text-[var(--text-primary)]">
                      Google Engineering Scale
                    </div>
                    <div className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                      July 2016 — March 2022
                    </div>
                  </div>
                </div>
                <span className="font-mono-tabular text-xs font-semibold text-emerald-500">
                  99.9% SLA
                </span>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {KEY_METRICS.map((item) => (
                  <div
                    key={item.label}
                    className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] p-3.5"
                  >
                    <div className="font-display text-2xl font-extrabold tracking-tight text-[var(--text-primary)]">
                      {item.value}
                    </div>
                    <div className="mt-0.5 text-xs font-semibold text-[var(--text-secondary)]">
                      {item.label}
                    </div>
                    <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">
                      {item.sub}
                    </div>
                  </div>
                ))}
              </div>

              <div className="space-y-2.5 border-t border-[var(--border-subtle)] pt-3.5">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Core Technologies
                </div>
                <div className="grid grid-cols-5 gap-2">
                  {CORE_STACK_ICONS.map((tech) => (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="flex flex-col items-center justify-center gap-1 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] py-2 px-1 transition hover:border-[var(--border-strong)]"
                    >
                      {tech.icon}
                      <span className="w-full truncate text-center text-[10px] font-medium text-[var(--text-muted)]">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
