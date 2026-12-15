import type { ReactNode } from 'react';
import { Reveal } from './Reveal';

interface SectionProps {
  id: string;
  title: string;
  /** Small label above the title. */
  eyebrow?: string;
  description?: string;
  children: ReactNode;
  className?: string;
}

/** Consistent wrapper for every page section: spacing, max width and an accessible heading. */
export function Section({ id, title, eyebrow, description, children, className = '' }: SectionProps) {
  const headingId = `${id}-heading`;
  return (
    <section id={id} aria-labelledby={headingId} className={`py-20 sm:py-24 ${className}`}>
      <div className="container-page">
        <Reveal className="mb-12 max-w-2xl">
          {eyebrow && (
            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-accent-600 dark:text-accent-400">
              {eyebrow}
            </p>
          )}
          <h2 id={headingId} className="text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl dark:text-white">
            {title}
          </h2>
          {description && <p className="mt-4 text-lg text-zinc-600 dark:text-zinc-400">{description}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  );
}
