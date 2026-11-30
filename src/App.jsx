import { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import CareerTimeline from './components/CareerTimeline';
import Projects from './components/Projects';
import Footer from './components/Footer';
import { cn } from './utils/cn';

/**
 * App Component
 *
 * Root layout for Vincent's portfolio:
 * Navbar -> Hero (Split-Screen) -> CareerTimeline (Tab Pills) -> Projects (Bento Grid) -> Footer
 *
 * Manages global Dark / Light theme state (defaults to 'dark') and syncs
 * the `.dark` class on <html> so Tailwind `dark:` utilities apply everywhere.
 */
export default function App() {
  // Theme state: 'dark' by default; toggled via Sun/Moon button in Navbar
  const [theme, setTheme] = useState('dark');

  // Keep the <html> element's `.dark` class synchronized with React state
  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <div
      className={cn(
        theme === 'dark' && 'dark',
        'min-h-screen transition-colors duration-300',
        'bg-[#FAF8F5] text-[#18181B] dark:bg-[#101013] dark:text-[#F5F5F0]'
      )}
    >
      <Navbar theme={theme} onToggleTheme={toggleTheme} />

      <main>
        <Hero />
        <CareerTimeline />
        <Projects />
      </main>

      <Footer />
    </div>
  );
}

