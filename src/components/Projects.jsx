import { useState } from 'react';
import { ExternalLink, Layers, ShieldCheck, X } from 'lucide-react';
import { FEATURED_PROJECT, SECONDARY_PROJECTS } from '../data/portfolioData';
import { cn } from '../utils/cn';

/** Inline SVG icon for GitHub (lucide-react v1 removed brand icons). */
function GitHubIcon({ className }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={className}
    >
      <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
      <path d="M9 18c-4.51 2-5-2-7-2" />
    </svg>
  );
}

/**
 * Projects Component (Bento Grid Layout)
 *
 * - Top full-width featured card (`lg:col-span-2`): AutoBurse AI.
 * - Bottom 2-column row (`lg:col-span-1` each): Customer Complaints Classification (NLP)
 *   and Annual Business Report from CV_Vincent.pdf.
 */
export default function Projects() {
  const [demoModalOpen, setDemoModalOpen] = useState(false);

  return (
    <section
      id="projects"
      className="border-t border-[#E6E2D8] px-6 py-20 lg:px-8 lg:py-28 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="mb-12 max-w-2xl lg:mb-14">
          <p className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
            Selected Work
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#18181B] lg:text-5xl dark:text-[#F5F5F0]">
            From real-world friction to AI-powered software.
          </h2>
        </div>

        {/* Bento Grid: 1 col mobile, 2 cols desktop (lg:) */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {/* Card 1: Full-Width Featured Project (AutoBurse AI) */}
          <article
            className={cn(
              'rounded-3xl border p-6 transition-all duration-300 lg:col-span-2 lg:p-10',
              'border-[#E6E2D8] bg-white shadow-sm hover:border-[#A67C2E]/50',
              'dark:border-white/10 dark:bg-[#17171B] dark:hover:border-[#E5C158]/45'
            )}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2D8] pb-5 dark:border-white/8">
              <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
                <Layers className="h-3.5 w-3.5" />
                Featured · {FEATURED_PROJECT.category}
              </span>
              <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {FEATURED_PROJECT.date}
              </span>
            </div>

            <div className="mt-6">
              <h3 className="font-serif text-2xl font-normal tracking-tight text-[#18181B] lg:text-4xl dark:text-[#F5F5F0]">
                {FEATURED_PROJECT.title}
              </h3>
              <p className="mt-3 max-w-3xl text-sm leading-relaxed text-[#52525B] lg:text-base dark:text-[#A1A1AA]">
                {FEATURED_PROJECT.summary}
              </p>
            </div>

            <ul className="mt-7 space-y-3.5">
              {FEATURED_PROJECT.highlights.map((point, index) => (
                <li
                  key={index}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[#18181B]/85 lg:text-[15px] dark:text-[#F5F5F0]/85"
                >
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A67C2E] dark:bg-[#E5C158]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-wrap gap-2">
              {FEATURED_PROJECT.techStack.map((tech) => (
                <span
                  key={tech}
                  className={cn(
                    'rounded-full border px-3.5 py-1 font-mono text-xs',
                    'border-[#E6E2D8] bg-[#FAF8F5] text-[#18181B]',
                    'dark:border-white/12 dark:bg-white/[0.04] dark:text-[#F5F5F0]/85'
                  )}
                >
                  {tech}
                </span>
              ))}
            </div>

            <div className="mt-9 flex flex-col gap-3 border-t border-[#E6E2D8] pt-7 lg:flex-row lg:items-center dark:border-white/8">
              <button
                type="button"
                onClick={() => setDemoModalOpen(true)}
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98]',
                  'bg-[#A67C2E] text-white hover:bg-[#8F6822]',
                  'dark:bg-[#E5C158] dark:text-[#101013] dark:hover:bg-[#F2D272]'
                )}
              >
                <ExternalLink className="h-4 w-4" />
                Live Demo
              </button>

              <a
                href={FEATURED_PROJECT.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(
                  'inline-flex items-center justify-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-all active:scale-[0.98]',
                  'border-[#E6E2D8] text-[#18181B] hover:border-[#A67C2E] hover:text-[#A67C2E]',
                  'dark:border-white/15 dark:text-[#F5F5F0] dark:hover:border-[#E5C158]/60 dark:hover:text-[#E5C158]'
                )}
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub Repo
              </a>
            </div>
          </article>

          {/* Cards 2 & 3: Side-by-side 2-column Bento row */}
          {/* {SECONDARY_PROJECTS.map((project) => (
            <SecondaryProjectCard key={project.id} project={project} />
          ))} */}
        </div>
      </div>

      {demoModalOpen && <DemoPreviewModal onClose={() => setDemoModalOpen(false)} />}
    </section>
  );
}

/**
 * Bento Grid secondary card for CV projects 2 and 3 (NLP Complaints & Annual Business Report).
 */
function SecondaryProjectCard({ project }) {
  return (
    <article
      className={cn(
        'flex flex-col justify-between rounded-3xl border p-6 transition-all duration-300 lg:p-8',
        'border-[#E6E2D8] bg-white shadow-sm hover:border-[#A67C2E]/50',
        'dark:border-white/10 dark:bg-[#17171B] dark:hover:border-[#E5C158]/45'
      )}
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E2D8] pb-4 dark:border-white/8">
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
            {project.category}
          </span>
          <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
            {project.date}
          </span>
        </div>

        <h3 className="mt-5 font-serif text-2xl font-normal tracking-tight text-[#18181B] dark:text-[#F5F5F0]">
          {project.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {project.summary}
        </p>

        <div className="mt-6 flex flex-wrap gap-2">
          {project.techStack.map((tech) => (
            <span
              key={tech}
              className={cn(
                'rounded-full border px-3 py-1 font-mono text-[11px]',
                'border-[#E6E2D8] bg-[#FAF8F5] text-[#18181B]',
                'dark:border-white/12 dark:bg-white/[0.04] dark:text-[#F5F5F0]/85'
              )}
            >
              {tech}
            </span>
          ))}
        </div>
      </div>

      <div className="mt-8 flex flex-col gap-3 border-t border-[#E6E2D8] pt-6 lg:flex-row lg:items-center dark:border-white/8">
        <a
          href={project.liveDemoUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-all active:scale-[0.98]',
            'bg-[#A67C2E] text-white hover:bg-[#8F6822]',
            'dark:bg-[#E5C158] dark:text-[#101013] dark:hover:bg-[#F2D272]'
          )}
        >
          <ExternalLink className="h-3.5 w-3.5" />
          {project.liveDemoLabel}
        </a>

        <a
          href={project.githubUrl}
          target="_blank"
          rel="noopener noreferrer"
          className={cn(
            'inline-flex items-center justify-center gap-2 rounded-full border px-5 py-2.5 text-xs font-medium transition-all active:scale-[0.98]',
            'border-[#E6E2D8] text-[#18181B] hover:border-[#A67C2E] hover:text-[#A67C2E]',
            'dark:border-white/15 dark:text-[#F5F5F0] dark:hover:border-[#E5C158]/60 dark:hover:text-[#E5C158]'
          )}
        >
          <GitHubIcon className="h-3.5 w-3.5" />
          GitHub Repo
        </a>
      </div>
    </article>
  );
}


/**
 * Interactive pipeline preview modal triggered by the "Live Demo" button.
 * Demonstrates the exact receipt-to-JSON extraction & validation schema from the CV.
 */
function DemoPreviewModal({ onClose }) {
  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="autoburse-preview-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm"
    >
      <div
        className={cn(
          'relative w-full max-w-xl rounded-3xl border p-6 shadow-2xl lg:p-8',
          'border-[#E6E2D8] bg-white text-[#18181B]',
          'dark:border-[#E5C158]/35 dark:bg-[#17171B] dark:text-[#F5F5F0]'
        )}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close preview modal"
          className={cn(
            'absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border transition-colors',
            'border-[#E6E2D8] text-[#52525B] hover:border-[#A67C2E] hover:text-[#18181B]',
            'dark:border-white/10 dark:text-[#A1A1AA] dark:hover:border-white/30 dark:hover:text-[#F5F5F0]'
          )}
        >
          <X className="h-4 w-4" />
        </button>

        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
          <ShieldCheck className="h-3.5 w-3.5" />
          AutoBurse AI — Pipeline Preview
        </span>

        <h4
          id="autoburse-preview-title"
          className="mt-2 font-serif text-2xl font-normal text-[#18181B] dark:text-[#F5F5F0]"
        >
          Receipt-to-JSON Validation Output
        </h4>

        <p className="mt-2 text-xs leading-relaxed text-[#52525B] dark:text-[#A1A1AA]">
          {FEATURED_PROJECT.liveDemoNote}
        </p>

        <pre
          className={cn(
            'mt-5 overflow-x-auto rounded-2xl border p-4 font-mono text-xs leading-relaxed',
            'border-[#E6E2D8] bg-[#FAF8F5] text-[#18181B]',
            'dark:border-white/10 dark:bg-[#101013] dark:text-[#F5F5F0]/90'
          )}
        >
          {JSON.stringify(FEATURED_PROJECT.sampleExtraction, null, 2)}
        </pre>

        <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:justify-end">
          <a
            href={FEATURED_PROJECT.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              'inline-flex items-center justify-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold transition-colors',
              'bg-[#A67C2E] text-white hover:bg-[#8F6822]',
              'dark:bg-[#E5C158] dark:text-[#101013] dark:hover:bg-[#F2D272]'
            )}
          >
            <GitHubIcon className="h-3.5 w-3.5" />
            Inspect Source on GitHub
          </a>
          <button
            type="button"
            onClick={onClose}
            className={cn(
              'inline-flex items-center justify-center rounded-full border px-5 py-2.5 text-xs font-medium transition-colors',
              'border-[#E6E2D8] text-[#18181B] hover:border-[#A67C2E]',
              'dark:border-white/15 dark:text-[#F5F5F0] dark:hover:border-white/30'
            )}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}