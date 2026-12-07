import { useState } from 'react';
import { ExternalLink, Image as ImageIcon, Layers, Play } from 'lucide-react';
import { FEATURED_PROJECT, SECONDARY_PROJECTS } from '../data/portfolioData';
import { cn } from '../utils/cn';
import Reveal from './Reveal';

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
 * Projects Component
 *
 * Stacked 2-column project cards (left column: visual preview / reserved slot,
 * right column: project details & links) for AutoBurse AI, NLP Complaints,
 * and Superstore Business Report.
 */
export default function Projects() {
  return (
    <section
      id="projects"
      className="overflow-x-hidden border-t border-[#E6E2D8] px-6 py-20 lg:px-8 lg:py-28 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="mb-12 max-w-2xl lg:mb-14">
            <p className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
              Selected Work
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#18181B] lg:text-5xl dark:text-[#F5F5F0]">
              From real-world friction to AI-powered software.
            </h2>
          </div>
        </Reveal>

        {/* Stacked Project Cards: each card uses 1 col mobile, 2 cols desktop (left preview, right info) */}
        <div className="flex flex-col gap-8">
          {/* Card 1: Featured Project (AutoBurse) */}
          <Reveal direction="left" delay={60}>
            <article
              className={cn(
                'rounded-3xl border p-6 transition-all duration-300 lg:p-10',
                'border-[#E6E2D8] bg-white shadow-sm hover:border-[#A67C2E]/50',
                'dark:border-white/10 dark:bg-[#17171B] dark:hover:border-[#E5C158]/45'
              )}
            >
              <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
                {/* Left Column: Clickable Preview Image */}
                <ProjectPreview
                  title={FEATURED_PROJECT.title}
                  previewImage={FEATURED_PROJECT.previewImage}
                  liveDemoUrl={FEATURED_PROJECT.liveDemoUrl}
                  videoId={FEATURED_PROJECT.videoId}
                />

                {/* Right Column: Project Information */}
                <div>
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
                    <p className="mt-3 text-sm leading-relaxed text-[#52525B] lg:text-base dark:text-[#A1A1AA]">
                      {FEATURED_PROJECT.summary}
                    </p>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {FEATURED_PROJECT.highlights.map((point, index) => (
                      <li
                        key={index}
                        className="flex items-start gap-3 text-sm leading-relaxed text-[#18181B]/85 dark:text-[#F5F5F0]/85"
                      >
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#A67C2E] dark:bg-[#E5C158]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>

                  <TechStackList techStack={FEATURED_PROJECT.techStack} className="mt-7" />

                  <div className="mt-8 flex flex-col gap-3 border-t border-[#E6E2D8] pt-6 lg:flex-row lg:items-center dark:border-white/8">
                    {FEATURED_PROJECT.liveDemoUrl && (
                      <a
                        href={FEATURED_PROJECT.liveDemoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          'inline-flex items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition-all active:scale-[0.98]',
                          'bg-[#A67C2E] text-white hover:bg-[#8F6822]',
                          'dark:bg-[#E5C158] dark:text-[#101013] dark:hover:bg-[#F2D272]'
                        )}
                      >
                        <ExternalLink className="h-4 w-4" />
                        {FEATURED_PROJECT.liveDemoLabel || 'Live Demo'}
                      </a>
                    )}

                    {FEATURED_PROJECT.githubUrl && (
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
                    )}
                  </div>
                </div>
              </div>
            </article>
          </Reveal>

          {/* Secondary Projects: Each card alternates entrance direction on scroll */}
          {SECONDARY_PROJECTS.map((project, index) => (
            <Reveal
              key={project.id}
              direction={index % 2 === 0 ? 'right' : 'left'}
              delay={80}
            >
              <SecondaryProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Left-column project preview frame.
 * Renders a clickable preview image when provided (opening liveDemoUrl in a new tab),
 * or a clean reserved placeholder box when empty.
 */
function ProjectPreview({ title, previewImage, liveDemoUrl, onOpenModal, videoId }) {
  // If a YouTube video is provided, show the click-to-play video preview instead
  if (videoId) {
    return <VideoPreview title={title} videoId={videoId} />;
  }

  const frameClasses = cn(
    'group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border transition-all duration-300',
    previewImage
      ? 'border-[#E6E2D8] bg-[#FAF8F5] hover:border-[#A67C2E]/60 dark:border-white/10 dark:bg-[#101013] dark:hover:border-[#E5C158]/50'
      : 'border-dashed border-[#E6E2D8] bg-[#FAF8F5]/60 dark:border-white/15 dark:bg-[#101013]/60'
  );

  if (!previewImage) {
    return (
      <div className={frameClasses} aria-label={`${title} preview space`}>
        <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 p-6 text-center">
          <div
            className={cn(
              'flex h-12 w-12 items-center justify-center rounded-2xl border',
              'border-[#E6E2D8] bg-white text-[#A67C2E]',
              'dark:border-white/10 dark:bg-[#17171B] dark:text-[#E5C158]'
            )}
          >
            <ImageIcon className="h-5 w-5" />
          </div>
          <span className="font-mono text-[11px] tracking-[0.18em] text-[#52525B] uppercase dark:text-[#A1A1AA]">
            Preview Coming Soon
          </span>
        </div>
      </div>
    );
  }

  const imageContent = (
    <>
      <img
        src={previewImage}
        alt={`${title} preview`}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
      <span
        className={cn(
          'pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 font-mono text-[11px] font-medium opacity-0 shadow-md transition-all duration-300 group-hover:opacity-100',
          'bg-[#18181B]/90 text-white dark:bg-[#101013]/90 dark:text-[#E5C158]'
        )}
      >
        <ExternalLink className="h-3 w-3" />
        Open Preview
      </span>
    </>
  );

  if (liveDemoUrl) {
    return (
      <a
        href={liveDemoUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Open ${title} live demo`}
        className={frameClasses}
      >
        {imageContent}
      </a>
    );
  }

  if (onOpenModal) {
    return (
      <button
        type="button"
        onClick={onOpenModal}
        aria-label={`Preview ${title}`}
        className={cn(frameClasses, 'text-left')}
      >
        {imageContent}
      </button>
    );
  }

  return <div className={frameClasses}>{imageContent}</div>;
}

/**
 * Click-to-play YouTube preview.
 * Shows the YouTube thumbnail with a play button; the real player only loads
 * after a click, so the page stays fast and nothing breaks if the server is busy.
 */
function VideoPreview({ title, videoId }) {
  const [playing, setPlaying] = useState(false);

  const thumb = `https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`;
  const thumbFallback = `https://i.ytimg.com/vi/${videoId}/hqdefault.jpg`;

  const frameClasses =
    'group relative block aspect-video w-full overflow-hidden rounded-2xl border border-[#E6E2D8] bg-black dark:border-white/10';

  if (playing) {
    return (
      <div className={frameClasses}>
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full border-0"
        />
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={() => setPlaying(true)}
      aria-label={`Play ${title} demo video`}
      className={cn(frameClasses, 'cursor-pointer text-left')}
    >
      <img
        src={thumb}
        alt={`${title} demo thumbnail`}
        loading="lazy"
        onError={(e) => {
          // maxresdefault doesn't exist for every video, so fall back
          if (e.currentTarget.src !== thumbFallback) {
            e.currentTarget.src = thumbFallback;
          }
        }}
        className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.02]"
      />
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
      <span
        className={cn(
          'pointer-events-none absolute top-1/2 left-1/2 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full shadow-lg transition-transform duration-300 group-hover:scale-110',
          'bg-[#A67C2E] text-white dark:bg-[#E5C158] dark:text-[#101013]'
        )}
      >
        <Play className="ml-0.5 h-6 w-6 fill-current" />
      </span>
      <span className="pointer-events-none absolute bottom-3 left-3 rounded-full bg-black/70 px-3 py-1.5 font-mono text-[11px] font-medium text-white">
        Watch demo
      </span>
    </button>
  );
}

/** Shared tech-stack badge list. */
function TechStackList({ techStack, className }) {
  return (
    <div className={cn('flex flex-wrap gap-2', className)}>
      {techStack.map((tech) => (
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
  );
}

/**
 * Project card for secondary projects (NLP Complaints & Superstore Business Report)
 * with left preview column and right information column.
 */
function SecondaryProjectCard({ project }) {
  return (
    <article
      id={project.id}
      className={cn(
        'rounded-3xl border p-6 transition-all duration-300 lg:p-8',
        'border-[#E6E2D8] bg-white shadow-sm hover:border-[#A67C2E]/50',
        'dark:border-white/10 dark:bg-[#17171B] dark:hover:border-[#E5C158]/45'
      )}
    >
      <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-10">
        {/* Left Column: Clickable Preview Image or Reserved Space */}
        <ProjectPreview
          title={project.title}
          previewImage={project.previewImage}
          liveDemoUrl={project.liveDemoUrl}
        />

        {/* Right Column: Project Information */}
        <div className="flex flex-col justify-between">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#E6E2D8] pb-4 dark:border-white/8">
              <span className="font-mono text-[11px] tracking-[0.18em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
                {project.category}
              </span>
              <span className="font-mono text-xs text-[#52525B] dark:text-[#A1A1AA]">
                {project.date}
              </span>
            </div>

            <h3 className="mt-5 font-serif text-2xl font-normal tracking-tight text-[#18181B] lg:text-3xl dark:text-[#F5F5F0]">
              {project.title}
            </h3>

            <p className="mt-3 text-sm leading-relaxed text-[#52525B] lg:text-base dark:text-[#A1A1AA]">
              {project.summary}
            </p>

            <TechStackList techStack={project.techStack} className="mt-6" />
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

            {project.githubUrl && (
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
            )}
          </div>
        </div>
      </div>
    </article>
  );
}