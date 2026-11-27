import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  Compass,
  Cpu,
  Mail,
  Sun,
  Moon,
  ArrowRight,
  Check,
} from 'lucide-react';
import { PROFILE, PROJECTS, type ProjectCaseStudy } from '../data/portfolioData';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  isDark: boolean;
  onToggleTheme: () => void;
  onSelectProject: (project: ProjectCaseStudy) => void;
}

interface CommandItem {
  id: string;
  group: string;
  label: string;
  hint: string;
  icon: React.ReactNode;
  action: () => void;
}

export const CommandPalette: React.FC<CommandPaletteProps> = ({
  open,
  onClose,
  isDark,
  onToggleTheme,
  onSelectProject,
}) => {
  const [query, setQuery] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && open) onClose();
    };
    if (open) {
      setQuery('');
      document.addEventListener('keydown', onKeyDown);
    }
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const jumpTo = (id: string) => {
    onClose();
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const items: CommandItem[] = [
    {
      id: 'nav-overview',
      group: 'Navigation',
      label: 'Overview',
      hint: '#overview',
      icon: <Compass className="h-4 w-4 text-blue-500" />,
      action: () => jumpTo('overview'),
    },
    {
      id: 'nav-exp',
      group: 'Navigation',
      label: 'Experience at Google',
      hint: '#experience',
      icon: <Compass className="h-4 w-4 text-blue-500" />,
      action: () => jumpTo('experience'),
    },
    {
      id: 'nav-projects',
      group: 'Navigation',
      label: 'Selected Systems',
      hint: '#projects',
      icon: <Compass className="h-4 w-4 text-blue-500" />,
      action: () => jumpTo('projects'),
    },
    {
      id: 'nav-skills',
      group: 'Navigation',
      label: 'Tools & Technologies',
      hint: '#skills',
      icon: <Compass className="h-4 w-4 text-blue-500" />,
      action: () => jumpTo('skills'),
    },
    {
      id: 'nav-creds',
      group: 'Navigation',
      label: 'Certifications & Education',
      hint: '#credentials',
      icon: <Compass className="h-4 w-4 text-blue-500" />,
      action: () => jumpTo('credentials'),
    },
    {
      id: 'nav-contact',
      group: 'Navigation',
      label: 'Contact',
      hint: '#contact',
      icon: <Compass className="h-4 w-4 text-blue-500" />,
      action: () => jumpTo('contact'),
    },
    ...PROJECTS.map((proj) => ({
      id: `proj-${proj.id}`,
      group: 'Open System Demo',
      label: `${proj.number}. ${proj.title}`,
      hint: proj.featuredMetric,
      icon: <Cpu className="h-4 w-4 text-emerald-500" />,
      action: () => {
        onClose();
        onSelectProject(proj);
      },
    })),
    {
      id: 'act-copy-email',
      group: 'Actions',
      label: copied ? 'Email Copied!' : `Copy Email (${PROFILE.email})`,
      hint: 'Clipboard',
      icon: copied ? (
        <Check className="h-4 w-4 text-emerald-500" />
      ) : (
        <Mail className="h-4 w-4 text-amber-500" />
      ),
      action: async () => {
        try {
          await navigator.clipboard.writeText(PROFILE.email);
          setCopied(true);
          setTimeout(() => setCopied(false), 1800);
        } catch {
          // ignore
        }
      },
    },
    {
      id: 'act-theme',
      group: 'Actions',
      label: isDark ? 'Switch to Light Mode' : 'Switch to Dark Mode',
      hint: 'Theme',
      icon: isDark ? (
        <Sun className="h-4 w-4 text-amber-400" />
      ) : (
        <Moon className="h-4 w-4 text-zinc-600" />
      ),
      action: () => {
        onToggleTheme();
        onClose();
      },
    },
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? items.filter(
        (i) =>
          i.label.toLowerCase().includes(q) ||
          i.group.toLowerCase().includes(q) ||
          i.hint.toLowerCase().includes(q)
      )
    : items;

  return (
    <AnimatePresence>
      <div
        className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-16 sm:pt-24"
        role="dialog"
        aria-modal="true"
        aria-label="Quick Command Palette"
      >
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 bg-black/75 backdrop-blur-xs"
        />

        <motion.div
          initial={{ opacity: 0, scale: 0.97, y: -8 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.97, y: -8 }}
          className="surface-card relative z-10 w-full max-w-xl overflow-hidden rounded-2xl shadow-2xl"
        >
          <div className="flex items-center gap-3 border-b border-[var(--border-subtle)] px-4 py-3.5">
            <Search className="h-4 w-4 text-blue-500" />
            <input
              autoFocus
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Type a section, project, or action..."
              className="w-full bg-transparent text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:outline-none"
            />
            <kbd className="rounded border border-[var(--border-subtle)] px-1.5 py-0.5 font-mono-tabular text-[10px] text-[var(--text-muted)]">
              ESC
            </kbd>
          </div>

          <div className="max-h-96 overflow-y-auto p-2 space-y-1">
            {filtered.length === 0 ? (
              <div className="p-6 text-center text-xs text-[var(--text-muted)]">
                No matching sections or commands.
              </div>
            ) : (
              filtered.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={item.action}
                  className="flex w-full items-center justify-between rounded-xl px-3 py-2.5 text-left transition hover:bg-[var(--bg-surface-elevated)] cursor-pointer group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    {item.icon}
                    <div className="min-w-0">
                      <div className="truncate text-xs font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </div>
                      <div className="font-mono-tabular text-[10px] text-[var(--text-muted)]">
                        {item.group}
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono-tabular text-[11px] text-[var(--text-muted)]">
                      {item.hint}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5 text-[var(--text-muted)] opacity-0 transition group-hover:opacity-100" />
                  </div>
                </button>
              ))
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
