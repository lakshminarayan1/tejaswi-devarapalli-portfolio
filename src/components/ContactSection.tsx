import React, { useState } from 'react';
import {
  Check,
  Copy,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../data/portfolioData';
import { LinkedinBrandIcon } from './TechIcons';

export const ContactSection: React.FC = () => {
  const [copied, setCopied] = useState<'email' | 'phone' | null>(null);
  const [senderName, setSenderName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [sentNotice, setSentNotice] = useState(false);

  const copyValue = async (type: 'email' | 'phone', val: string) => {
    try {
      await navigator.clipboard.writeText(val);
      setCopied(type);
      setTimeout(() => setCopied(null), 2000);
    } catch {
      // ignore
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!senderName.trim() || !senderEmail.trim() || !message.trim()) return;
    const subject = encodeURIComponent(
      `Engineering Opportunity — ${senderName.trim()}`
    );
    const body = encodeURIComponent(
      `Hi Tejaswi,\n\n${message.trim()}\n\nBest,\n${senderName.trim()}\n${senderEmail.trim()}`
    );
    setSentNotice(true);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
    setTimeout(() => setSentNotice(false), 4000);
  };

  return (
    <section
      id="contact"
      className="border-t border-[var(--border-subtle)] py-10 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-7 sm:gap-8 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5 space-y-4 sm:space-y-5">
            <div>
              <div className="text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
                Contact
              </div>
              <h2 className="mt-1.5 sm:mt-2 font-display text-2xl sm:text-4xl font-bold tracking-tight text-[var(--text-primary)]">
                Get in touch
              </h2>
              <p className="mt-1.5 sm:mt-2 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]">
                Based in Sunnyvale, CA. Open to Senior &amp; Staff Software Engineer
                roles across backend, full-stack, cloud infrastructure, and applied AI.
              </p>
            </div>

            <div className="space-y-3">
              <div className="surface-card flex items-center justify-between rounded-xl px-4 py-3">
                <div className="flex items-center gap-3 min-w-0">
                  <Mail className="h-4 w-4 shrink-0 text-blue-500" />
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="truncate text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:text-blue-500"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('email', PROFILE.email)}
                  className="ml-2 shrink-0 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Copy email address"
                >
                  {copied === 'email' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="surface-card flex items-center justify-between rounded-xl px-4 py-3">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-emerald-500" />
                  <a
                    href={PROFILE.phoneHref}
                    className="text-sm font-medium text-[var(--text-primary)] hover:text-emerald-500"
                  >
                    {PROFILE.phone}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={() => copyValue('phone', PROFILE.phone)}
                  className="ml-2 shrink-0 rounded-md p-1 text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
                  aria-label="Copy phone number"
                >
                  {copied === 'phone' ? (
                    <Check className="h-4 w-4 text-emerald-500" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <a
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="surface-card flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                >
                  <LinkedinBrandIcon className="h-4 w-4 shrink-0 text-[#0A66C2]" />
                  <span>LinkedIn</span>
                </a>

                <div className="surface-card flex items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-medium text-[var(--text-secondary)]">
                  <MapPin className="h-4 w-4 shrink-0 text-rose-500" />
                  <span className="truncate">Sunnyvale, CA</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Clean Inquiry Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="surface-card rounded-2xl p-5 sm:p-8 space-y-4"
            >
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <label className="space-y-1.5">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Name
                  </span>
                  <input
                    type="text"
                    required
                    value={senderName}
                    onChange={(e) => setSenderName(e.target.value)}
                    placeholder="Your name"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-blue-500 focus:outline-none"
                  />
                </label>

                <label className="space-y-1.5">
                  <span className="text-xs font-medium text-[var(--text-secondary)]">
                    Email
                  </span>
                  <input
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-blue-500 focus:outline-none"
                  />
                </label>
              </div>

              <label className="block space-y-1.5">
                <span className="text-xs font-medium text-[var(--text-secondary)]">
                  Message
                </span>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share role details or project scope..."
                  className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-3.5 py-2.5 text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] focus:border-blue-500 focus:outline-none"
                />
              </label>

              <div className="flex items-center justify-end">
                <button
                  type="submit"
                  className="inline-flex items-center gap-2 rounded-xl bg-[var(--text-primary)] px-5 py-2.5 text-sm font-semibold text-[var(--bg-canvas)] transition hover:opacity-90 cursor-pointer"
                >
                  <Send className="h-4 w-4" />
                  Send Message
                </button>
              </div>

              {sentNotice && (
                <div className="text-xs font-medium text-emerald-500">
                  Opening email draft to {PROFILE.email}...
                </div>
              )}
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
