import { useEffect, useRef, useState } from 'react';
import { cn } from '../utils/cn';

const HIDDEN_OFFSET = {
  left: '-translate-x-16 opacity-0 scale-95',
  right: 'translate-x-16 opacity-0 scale-95',
  up: 'translate-y-14 opacity-0 scale-95',
  none: 'opacity-0 scale-95',
};

/**
 * Reveal
 *
 * Lightweight IntersectionObserver wrapper that animates children into place
 * as they scroll into view. Uses GPU-friendly transform + opacity transitions
 * and respects prefers-reduced-motion.
 */
export default function Reveal({
  children,
  direction = 'left',
  delay = 0,
  duration = 750,
  threshold = 0.1,
  className,
}) {
  const ref = useRef(null);
  const [isVisible, setIsVisible] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  );

  useEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
          observer.unobserve(node);
        }
      },
      {
        threshold,
        rootMargin: '0px 0px -40px 0px',
      }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [threshold]);

  return (
    <div
      ref={ref}
      style={{
        transitionDuration: `${duration}ms`,
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: 'cubic-bezier(0.16, 1, 0.3, 1)',
      }}
      className={cn(
        'transition-[opacity,transform] will-change-[opacity,transform]',
        'motion-reduce:translate-x-0 motion-reduce:translate-y-0 motion-reduce:scale-100 motion-reduce:opacity-100 motion-reduce:transition-none',
        isVisible ? 'translate-x-0 translate-y-0 scale-100 opacity-100' : HIDDEN_OFFSET[direction],
        className
      )}
    >
      {children}
    </div>
  );
}
