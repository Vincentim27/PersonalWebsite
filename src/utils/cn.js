import { clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';

/**
 * cn() — Class Name helper for React + Tailwind CSS.
 *
 * 1. `clsx` lets us conditionally combine class names (strings, arrays, or objects).
 * 2. `twMerge` smartly resolves Tailwind conflicts (e.g. "px-4 px-6" becomes "px-6").
 *
 * @param {...any} inputs - Class values to merge
 * @returns {string} Clean, conflict-free Tailwind class string
 */
export function cn(...inputs) {
  return twMerge(clsx(inputs));
}
