import React, { useState } from 'react';
import { GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { AwsIcon, GcpLogo, KubernetesIcon } from './TechIcons';

const renderIssuerLogo = (shortIssuer: string) => {
  if (shortIssuer === 'GCP') return <GcpLogo className="h-5 w-5 sm:h-6 sm:w-6" />;
  if (shortIssuer === 'CNCF') return <KubernetesIcon className="h-5 w-5 sm:h-6 sm:w-6" />;
  return <AwsIcon className="h-5 w-5 sm:h-6 sm:w-6 text-[var(--text-primary)]" />;
};

export const CredentialsSection: React.FC = () => {
  const [mobileTab, setMobileTab] = useState<'certs' | 'edu'>('certs');

  return (
    <section
      id="credentials"
      className="border-t border-[var(--border-subtle)] py-10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Credentials
        </div>
        <h2 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
          Certifications &amp; Education
        </h2>

        {/* Mobile: Segmented Toggle inside 1 Clean List */}
        <div className="mt-5 lg:hidden space-y-3">
          <div className="grid grid-cols-2 gap-1.5">
            <button
              type="button"
              onClick={() => setMobileTab('certs')}
              className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                mobileTab === 'certs'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              }`}
            >
              Certifications (4)
            </button>
            <button
              type="button"
              onClick={() => setMobileTab('edu')}
              className={`rounded-lg py-2 text-xs font-semibold transition cursor-pointer ${
                mobileTab === 'edu'
                  ? 'bg-[var(--text-primary)] text-[var(--bg-canvas)]'
                  : 'border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-muted)]'
              }`}
            >
              Education (2)
            </button>
          </div>

          <div className="surface-card divide-y divide-[var(--border-subtle)] rounded-2xl">
            {mobileTab === 'certs'
              ? CERTIFICATIONS.map((cert) => (
                  <div key={cert.id} className="flex items-center gap-3.5 p-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                      {renderIssuerLogo(cert.shortIssuer)}
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)] leading-snug">
                        {cert.title}
                      </h3>
                      <div className="text-xs text-[var(--text-muted)]">{cert.issuer}</div>
                    </div>
                  </div>
                ))
              : EDUCATION.map((edu) => (
                  <div key={edu.degree} className="flex items-start gap-3.5 p-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-blue-500">
                      <GraduationCap className="h-4 w-4" />
                    </div>
                    <div className="min-w-0">
                      <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                        {edu.degree}
                      </h3>
                      <div className="mt-0.5 text-xs text-[var(--text-secondary)]">
                        {edu.institution}
                      </div>
                      <div className="mt-0.5 font-mono-tabular text-xs font-semibold text-emerald-500">
                        GPA {edu.gpa}
                      </div>
                    </div>
                  </div>
                ))}
          </div>
        </div>

        {/* Desktop: 2-Column Layout (Unchanged) */}
        <div className="mt-10 hidden lg:grid grid-cols-12 gap-8">
          <div className="col-span-7 grid grid-cols-2 gap-4">
            {CERTIFICATIONS.map((cert) => (
              <div
                key={cert.id}
                className="surface-card flex items-start gap-4 rounded-2xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)]">
                  {renderIssuerLogo(cert.shortIssuer)}
                </div>
                <div>
                  <h3 className="font-display text-sm font-bold leading-snug text-[var(--text-primary)]">
                    {cert.title}
                  </h3>
                  <div className="mt-1 text-xs text-[var(--text-muted)]">
                    {cert.issuer}
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="col-span-5 space-y-4">
            {EDUCATION.map((edu) => (
              <div
                key={edu.degree}
                className="surface-card flex items-start gap-4 rounded-2xl p-5"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] text-blue-500">
                  <GraduationCap className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[var(--text-primary)]">
                      {edu.degree}
                    </h3>
                    <span className="font-mono-tabular text-xs font-semibold text-emerald-500">
                      GPA {edu.gpa}
                    </span>
                  </div>
                  <div className="mt-1 text-xs font-medium text-[var(--text-secondary)]">
                    {edu.institution}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
