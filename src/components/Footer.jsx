import { Mail, MapPin } from 'lucide-react';
import { CONTACT_DATA, PROFILE_DATA } from '../data/portfolioData';
import { cn } from '../utils/cn';
import Reveal from './Reveal';

/** Inline SVG icons for GitHub and LinkedIn (lucide-react v1 removed brand icons). */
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

function LinkedInIcon({ className }) {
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
      <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
      <rect width="4" height="12" x="2" y="9" />
      <circle cx="4" cy="4" r="2" />
    </svg>
  );
}

/**
 * Footer Component
 *
 * Closing call-to-action inviting collaboration on AI & web products,
 * paired with verified GitHub, LinkedIn, and Email icon links from CV_Vincent.pdf.
 */
export default function Footer() {
  const socialLinks = [
    {
      label: 'GitHub',
      href: CONTACT_DATA.githubUrl,
      icon: GitHubIcon,
      external: true,
    },
    {
      label: 'LinkedIn',
      href: CONTACT_DATA.linkedinUrl,
      icon: LinkedInIcon,
      external: true,
    },
    {
      label: 'Email',
      href: CONTACT_DATA.emailHref,
      icon: Mail,
      external: false,
    },
  ];

  return (
    <footer
      id="contact"
      className="overflow-x-hidden border-t border-[#E6E2D8] px-6 py-20 lg:px-8 lg:py-24 dark:border-white/8"
    >
      <Reveal direction="up">
        <div className="mx-auto max-w-6xl">
        <div className="flex flex-col items-start justify-between gap-10 lg:flex-row lg:items-end">
          {/* Closing invitation */}
          <div className="max-w-xl">
            <p className="font-mono text-[11px] font-medium tracking-[0.24em] text-[#A67C2E] uppercase dark:text-[#E5C158]">
              Get In Touch
            </p>
            <h2 className="mt-3 font-serif text-3xl font-normal tracking-tight text-[#18181B] lg:text-4xl dark:text-[#F5F5F0]">
              {CONTACT_DATA.closingTitle}
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#52525B] lg:text-base dark:text-[#A1A1AA]">
              {CONTACT_DATA.closingText}
            </p>

            {/* Direct email pill */}
            <a
              href={CONTACT_DATA.emailHref}
              className={cn(
                'mt-6 inline-flex items-center gap-2 rounded-full px-6 py-2.5 text-xs font-semibold transition-all active:scale-[0.98]',
                'bg-[#A67C2E] text-white hover:bg-[#8F6822]',
                'dark:bg-[#E5C158] dark:text-[#101013] dark:hover:bg-[#F2D272]'
              )}
            >
              <Mail className="h-3.5 w-3.5" />
              {CONTACT_DATA.email}
            </a>
          </div>

          {/* Icon links for GitHub, LinkedIn, and Email */}
          <div className="flex flex-col items-start gap-4 lg:items-end">
            <div className="flex items-center gap-3">
              {socialLinks.map((item) => {
                const Icon = item.icon;
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target={item.external ? '_blank' : undefined}
                    rel={item.external ? 'noopener noreferrer' : undefined}
                    aria-label={item.label}
                    title={item.label}
                    className={cn(
                      'flex h-11 w-11 items-center justify-center rounded-full border transition-all',
                      'border-[#E6E2D8] bg-white text-[#18181B] hover:border-[#A67C2E] hover:text-[#A67C2E]',
                      'dark:border-white/12 dark:bg-[#17171B] dark:text-[#F5F5F0] dark:hover:border-[#E5C158] dark:hover:text-[#E5C158]'
                    )}
                  >
                    <Icon className="h-4 w-4" />
                  </a>
                );
              })}
            </div>

            <p className="inline-flex items-center gap-1.5 text-xs text-[#52525B] dark:text-[#A1A1AA]">
              <MapPin className="h-3.5 w-3.5 text-[#A67C2E] dark:text-[#E5C158]" />
              {PROFILE_DATA.location}
            </p>
          </div>
        </div>

        {/* Bottom copyright hairline */}
        <div className="mt-14 flex flex-col items-start justify-between gap-2 border-t border-[#E6E2D8] pt-6 text-xs text-[#52525B] lg:flex-row lg:items-center dark:border-white/8 dark:text-[#A1A1AA]">
          <span>
            © {new Date().getFullYear()} {PROFILE_DATA.fullName}. All rights reserved.
          </span>
          <span className="font-mono text-[11px] tracking-wider opacity-75">
            Built with React & Tailwind CSS
          </span>
        </div>
        </div>
      </Reveal>
    </footer>
  );
}
