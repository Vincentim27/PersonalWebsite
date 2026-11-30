import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import { cn } from '../utils/cn';

/**
 * Navbar Component
 *
 * Sticky editorial top bar supporting Dark & Light modes:
 * - Serif brand mark on the left ("VincentTimothyD", with Vincent & D in gold)
 * - Navigation links (including Contact -> footer) + Sun/Moon theme toggle on the far right (lg:)
 * - Collapsible menu drawer + Sun/Moon theme toggle on the far right on mobile screens
 */
export default function Navbar({ theme, onToggleTheme }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isDark = theme === 'dark';

  const navLinks = [
    { label: 'Story', href: '#intro' },
    { label: 'Career', href: '#timeline' },
    { label: 'Projects', href: '#projects' },
    { label: 'Contact', href: '#contact' },
  ];

  const handleLinkClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={cn(
        'sticky top-0 z-50 border-b backdrop-blur-md transition-colors duration-300',
        'border-[#E6E2D8] bg-[#FAF8F5]/85 dark:border-white/8 dark:bg-[#101013]/85'
      )}
    >
      <nav
        aria-label="Primary Navigation"
        className="mx-auto flex h-18 max-w-6xl items-center justify-between px-6 lg:px-8"
      >
        {/* Editorial serif brand wordmark: Vincent & D in gold, Timothy in default text color */}
        <a
          href="#intro"
          className={cn(
            'font-serif text-2xl font-medium tracking-tight transition-opacity hover:opacity-85',
            'text-[#18181B] dark:text-[#F5F5F0]'
          )}
        >
          <span className="text-[#A67C2E] dark:text-[#E5C158]">Vincent</span>
          <span>Timothy</span>
          <span className="text-[#A67C2E] dark:text-[#E5C158]">D</span>
        </a>

        {/* Desktop navigation links + Sun/Moon toggle on the far right (lg:) */}
        <div className="hidden items-center gap-7 lg:flex">
          <ul className="flex items-center gap-7">
            {navLinks.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className={cn(
                    'text-xs font-medium tracking-[0.18em] uppercase transition-colors',
                    'text-[#52525B] hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F0]'
                  )}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>

          {/* Theme Toggle Button (Sun in dark mode, Moon in light mode) — far right */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={cn(
              'flex h-9 w-9 items-center justify-center rounded-full border transition-all',
              'border-[#E6E2D8] bg-white text-[#18181B] hover:border-[#A67C2E] hover:text-[#A67C2E]',
              'dark:border-white/15 dark:bg-[#17171B] dark:text-[#E5C158] dark:hover:border-[#E5C158]'
            )}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>

        {/* Mobile controls: Hamburger Menu + Theme Toggle on the far right */}
        <div className="flex items-center gap-2.5 lg:hidden">
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label="Toggle navigation menu"
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
              'border-[#E6E2D8] text-[#18181B] hover:border-[#A67C2E] dark:border-white/15 dark:text-[#F5F5F0] dark:hover:border-[#E5C158]'
            )}
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            className={cn(
              'flex h-10 w-10 items-center justify-center rounded-full border transition-colors',
              'border-[#E6E2D8] bg-white text-[#18181B] dark:border-white/15 dark:bg-[#17171B] dark:text-[#E5C158]'
            )}
          >
            {isDark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
        </div>
      </nav>

      {/* Mobile-first dropdown drawer */}
      <div
        className={cn(
          'overflow-hidden border-t transition-all duration-300 lg:hidden',
          'border-[#E6E2D8] bg-[#FFFFFF] dark:border-white/8 dark:bg-[#141418]',
          mobileMenuOpen ? 'max-h-72 opacity-100' : 'max-h-0 border-t-0 opacity-0'
        )}
      >
        <div className="flex flex-col gap-4 px-6 py-5">
          {navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={handleLinkClick}
              className="text-sm font-medium tracking-[0.15em] text-[#52525B] uppercase transition-colors hover:text-[#18181B] dark:text-[#A1A1AA] dark:hover:text-[#F5F5F0]"
            >
              {item.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  );
}

