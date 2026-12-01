import { useState } from 'react';
import { Briefcase, CheckCircle2, MapPin, Sparkles } from 'lucide-react';
import { CAREER_PHASES } from '../data/portfolioData';
import { cn } from '../utils/cn';
import Reveal from './Reveal';

/**
 * CareerTimeline Component (Horizontal Tab Pills + Spacious Detail Panel)
 *
 * - Displays 4 interactive phase pills horizontally at the top.
 * - Clicking any tab updates `activePhaseId` and slides the panel content smoothly.
 */
export default function CareerTimeline() {
  const [activePhaseId, setActivePhaseId] = useState(CAREER_PHASES[0].id);
  const [slideDirection, setSlideDirection] = useState(null);

  const activeIndex = CAREER_PHASES.findIndex((phase) => phase.id === activePhaseId);
  const activePhase = CAREER_PHASES[activeIndex] || CAREER_PHASES[0];

  const handleSelectPhase = (nextId, nextIndex) => {
    if (nextId === activePhaseId) return;
    setSlideDirection(nextIndex > activeIndex ? 'right' : 'left');
    setActivePhaseId(nextId);
  };

  return (
    <section
      id="timeline"
      className="overflow-x-hidden border-t border-[#E6E2D8] px-6 py-20 lg:px-8 lg:py-28 dark:border-white/8"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <Reveal direction="up">
          <div className="mb-10 max-w-2xl lg:mb-12">
            <p className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
              Career Evolution
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#18181B] lg:text-5xl dark:text-[#F5F5F0]">
              Four chapters that shaped how I build.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52525B] lg:text-base dark:text-[#A1A1AA]">
              Select a career phase below to inspect the business context, verified
              milestones, and core capabilities carried into full-stack AI engineering.
            </p>
          </div>
        </Reveal>

        {/* Horizontal Tab Pills Selector */}
        <Reveal direction="up" delay={80}>
          <div role="tablist" aria-label="Career phases" className="flex flex-wrap gap-2.5 lg:gap-3">
            {CAREER_PHASES.map((phase, index) => {
              const isActive = phase.id === activePhaseId;
              return (
                <button
                  key={phase.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleSelectPhase(phase.id, index)}
                  className={cn(
                    'inline-flex items-center gap-2.5 rounded-full border px-4 py-2.5 text-left text-xs font-medium transition-all duration-200 lg:px-5 lg:py-3 lg:text-sm',
                    isActive
                      ? 'border-[#A67C2E] bg-[#A67C2E] text-white shadow-sm dark:border-[#E5C158] dark:bg-[#E5C158] dark:text-[#101013]'
                      : 'border-[#E6E2D8] bg-white text-[#52525B] hover:border-[#A67C2E]/60 hover:text-[#18181B] dark:border-white/12 dark:bg-[#17171B] dark:text-[#A1A1AA] dark:hover:border-[#E5C158]/50 dark:hover:text-[#F5F5F0]'
                  )}
                >
                  <span
                    className={cn(
                      'font-mono text-[11px]',
                      isActive
                        ? 'text-white/90 dark:text-[#101013]/80'
                        : 'text-[#A67C2E] dark:text-[#E5C158]'
                    )}
                  >
                    {phase.phaseNumber}
                  </span>
                  <span>{phase.title}</span>
                </button>
              );
            })}
          </div>
        </Reveal>

        {/* Spacious Single Detail Panel Below */}
        <Reveal direction="left" delay={120}>
          <div
            role="tabpanel"
            className={cn(
              'mt-6 overflow-hidden rounded-3xl border p-6 transition-colors duration-300 lg:mt-8 lg:p-10',
              'border-[#E6E2D8] bg-white shadow-sm dark:border-white/10 dark:bg-[#17171B] dark:shadow-2xl'
            )}
          >
            <div
              key={activePhase.id}
              className={cn(
                slideDirection === 'right' && 'animate-slide-right',
                slideDirection === 'left' && 'animate-slide-left'
              )}
            >
              <PhaseDetailContent phase={activePhase} />
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/**
 * Reusable sub-component that renders the active career phase's narrative,
 * verified CV milestones, and highlighted skill badges inside the detail panel.
 */
function PhaseDetailContent({ phase }) {
  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E6E2D8] pb-5 dark:border-white/8">
        <span className="inline-flex items-center gap-2 font-mono text-[11px] tracking-[0.2em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
          <Briefcase className="h-3.5 w-3.5" />
          Phase {phase.phaseNumber} — {phase.roleDetail}
        </span>
        <span className="rounded-full border border-[#E6E2D8] bg-[#FAF8F5] px-3 py-1 font-mono text-xs text-[#52525B] dark:border-white/10 dark:bg-[#101013] dark:text-[#A1A1AA]">
          {phase.period}
        </span>
      </div>

      <div className="mt-7 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h3 className="font-serif text-3xl font-normal text-[#18181B] lg:text-4xl dark:text-[#F5F5F0]">
            {phase.title}
          </h3>
          <div className="mt-2.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
            <span className="font-semibold text-[#18181B] dark:text-[#F5F5F0]">
              {phase.company}
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin className="h-3.5 w-3.5 text-[#A67C2E] dark:text-[#E5C158]" />
              {phase.location}
            </span>
          </div>

          <p className="mt-6 border-l-2 border-[#A67C2E] pl-4 font-serif text-lg italic leading-relaxed text-[#18181B]/90 dark:border-[#E5C158] dark:text-[#F5F5F0]/90">
            “{phase.story}”
          </p>

          <div className="mt-7">
            <div className="flex items-center gap-2 font-mono text-[11px] tracking-[0.18em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
              <Sparkles className="h-3.5 w-3.5" />
              Highlighted Skills
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {phase.keySkills.map((skill) => (
                <span
                  key={skill}
                  className={cn(
                    'rounded-full border px-3.5 py-1.5 text-xs font-medium',
                    'border-[#A67C2E]/35 bg-[#A67C2E]/10 text-[#18181B]',
                    'dark:border-[#E5C158]/40 dark:bg-[#E5C158]/15 dark:text-[#F5F5F0]'
                  )}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="lg:col-span-7">
          <h4 className="font-mono text-[11px] tracking-[0.18em] text-[#52525B] uppercase dark:text-[#A1A1AA]">
            Key Outcomes & Experience
          </h4>
          <ul className="mt-4 space-y-4">
            {phase.achievements.map((item, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3 text-sm leading-relaxed text-[#18181B]/85 lg:text-[15px] dark:text-[#F5F5F0]/85"
              >
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#A67C2E] dark:text-[#E5C158]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

