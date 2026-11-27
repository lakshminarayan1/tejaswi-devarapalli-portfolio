import React from 'react';
import { GraduationCap } from 'lucide-react';
import { CERTIFICATIONS, EDUCATION } from '../data/portfolioData';
import { AwsIcon, GcpLogo, KubernetesIcon } from './TechIcons';

const renderIssuerLogo = (shortIssuer: string) => {
  if (shortIssuer === 'GCP') return <GcpLogo className="h-6 w-6" />;
  if (shortIssuer === 'CNCF') return <KubernetesIcon className="h-6 w-6" />;
  return <AwsIcon className="h-6 w-6 text-[var(--text-primary)]" />;
};

export const CredentialsSection: React.FC = () => {
  return (
    <section
      id="credentials"
      className="border-t border-[var(--border-subtle)] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          Credentials
        </div>
        <h2 className="mt-2 font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl">
          Certifications &amp; Education
        </h2>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Certifications */}
          <div className="lg:col-span-7 grid grid-cols-1 gap-4 sm:grid-cols-2">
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

          {/* Education */}
          <div className="lg:col-span-5 space-y-4">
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
