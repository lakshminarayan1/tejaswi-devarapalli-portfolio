import React from 'react';
import { Mail } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LinkedinBrandIcon } from './TechIcons';

export const Footer: React.FC = () => {
  return (
    <footer className="border-t border-[var(--border-subtle)] py-8">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-[var(--text-muted)] sm:flex-row sm:px-6 lg:px-8">
        <div>
          <span className="font-semibold text-[var(--text-primary)]">
            {PROFILE.name}
          </span>{' '}
          · {PROFILE.role} · {PROFILE.location}
        </div>

        <div className="flex items-center gap-5">
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
          >
            <Mail className="h-3.5 w-3.5" />
            Email
          </a>
          <a
            href={PROFILE.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 hover:text-[var(--text-primary)]"
          >
            <LinkedinBrandIcon className="h-3.5 w-3.5" />
            LinkedIn
          </a>
        </div>
      </div>
    </footer>
  );
};
