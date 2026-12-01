import { useState } from 'react';
import { ArrowDown, ArrowUpRight, MapPin } from 'lucide-react';
import { PROFILE_DATA } from '../data/portfolioData';
import { cn } from '../utils/cn';
import Reveal from './Reveal';

/**
 * Hero Component (Split-Screen 12-Column Editorial Layout)
 *
 * - Left 7 columns (lg:col-span-7): Left-aligned badge, serif greeting,
 *   positioning headline, narrative sub-headline, italic quote, and dual CTAs.
 * - Right 5 columns (lg:col-span-5): Circular portrait frame (`rounded-full`)
 *   with luminous gold border glow and 'V' monogram fallback if `/profile.jpg`
 *   has not yet been placed in `public/`.
 */
export default function Hero() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="intro" className="relative overflow-x-hidden px-6 py-14 lg:px-8 lg:py-24">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-14">
        <Reveal direction="left" className="lg:col-span-7">
          <div className="flex flex-col items-start text-left">
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-[#A67C2E]/35 bg-[#A67C2E]/10 px-4 py-1.5 dark:border-[#E5C158]/35 dark:bg-[#E5C158]/10">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#A67C2E] dark:bg-[#E5C158]" />
              <span className="font-mono text-[11px] font-medium tracking-[0.2em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
                {PROFILE_DATA.badge}
              </span>
            </div>

            <h1 className="font-serif text-5xl font-normal tracking-tight text-[#18181B] lg:text-7xl dark:text-[#F5F5F0]">
              Hello, I&rsquo;m {PROFILE_DATA.firstName}.
            </h1>

            <p className="mt-4 font-serif text-2xl leading-snug font-normal text-[#18181B]/90 lg:text-3xl dark:text-[#F5F5F0]/90">
              {PROFILE_DATA.headline}
            </p>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#52525B] lg:text-base dark:text-[#A1A1AA]">
              {PROFILE_DATA.subHeadline}
            </p>

            <blockquote className="mt-7 border-l-2 border-[#A67C2E] pl-4 font-serif text-base italic leading-relaxed lg:text-lg dark:border-[#E5C158]">
              <p className="text-[#18181B] dark:text-[#F5F5F0]">{PROFILE_DATA.storyQuoteTop}</p>
              <p className="text-[#A67C2E] dark:text-[#E5C158]">{PROFILE_DATA.storyQuoteBottom}</p>
            </blockquote>

            <div className="mt-9 flex w-full flex-col gap-3.5 lg:w-auto lg:flex-row lg:items-center lg:gap-4">
              <a
                href="#timeline"
                className={cn(
                  'inline-flex w-full items-center justify-center gap-2 rounded-full px-7 py-3 text-sm font-semibold transition-all active:scale-[0.98] lg:w-auto',
                  'bg-[#A67C2E] text-white hover:bg-[#8F6822]',
                  'dark:bg-[#E5C158] dark:text-[#101013] dark:hover:bg-[#F2D272]'
                )}
              >
                {PROFILE_DATA.ctaPrimary}
                <ArrowDown className="h-4 w-4" />
              </a>

              <a
                href="#projects"
                className={cn(
                  'inline-flex w-full items-center justify-center gap-2 rounded-full border px-7 py-3 text-sm font-medium transition-all active:scale-[0.98] lg:w-auto',
                  'border-[#E6E2D8] bg-white text-[#18181B] hover:border-[#A67C2E] hover:text-[#A67C2E]',
                  'dark:border-white/15 dark:bg-transparent dark:text-[#F5F5F0] dark:hover:border-[#E5C158]/70 dark:hover:text-[#E5C158]'
                )}
              >
                {PROFILE_DATA.ctaSecondary}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </div>
        </Reveal>

        <Reveal direction="right" delay={120} className="lg:col-span-5">
          <HeroPortrait imageError={imageError} onImageError={() => setImageError(true)} />
        </Reveal>
      </div>
    </section>
  );
}

/** Portrait slot with glowing circular gold border and 'V' fallback */
function HeroPortrait({ imageError, onImageError }) {
  return (
    <div className="flex justify-center lg:col-span-5">
      <div className="relative aspect-square w-64 sm:w-80 lg:w-[23rem]">
        {/* Outer ambient gold glow */}
        <div
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute -inset-3 rounded-full blur-2xl transition-all duration-300',
            'bg-[#A67C2E]/25 dark:bg-[#E5C158]/35'
          )}
        />

        {/* Luminous circular border frame */}
        <div
          className={cn(
            'relative h-full w-full overflow-hidden rounded-full border-2 transition-all duration-300',
            'border-[#A67C2E] bg-[#FAF8F5] shadow-[0_0_32px_rgba(166,124,46,0.4),0_0_64px_rgba(166,124,46,0.18)]',
            'dark:border-[#E5C158] dark:bg-[#17171B] dark:shadow-[0_0_40px_rgba(229,193,88,0.55),0_0_88px_rgba(229,193,88,0.28)]'
          )}
        >
          {!imageError ? (
            <img
              src={PROFILE_DATA.profileImage}
              alt={PROFILE_DATA.fullName}
              onError={onImageError}
              className="h-full w-full object-cover object-center"
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center">
              <div
                className={cn(
                  'flex h-24 w-24 items-center justify-center rounded-full border-2 font-serif text-5xl font-medium',
                  'border-[#A67C2E]/50 bg-[#A67C2E]/10 text-[#A67C2E]',
                  'dark:border-[#E5C158]/60 dark:bg-[#E5C158]/12 dark:text-[#E5C158]'
                )}
              >
                V
              </div>
              <p className="mt-4 font-serif text-lg text-[#18181B] dark:text-[#F5F5F0]">
                {PROFILE_DATA.fullName}
              </p>
              <span className="mt-1 inline-flex items-center gap-1 text-xs text-[#52525B] dark:text-[#A1A1AA]">
                <MapPin className="h-3 w-3 text-[#A67C2E] dark:text-[#E5C158]" />
                {PROFILE_DATA.location}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

