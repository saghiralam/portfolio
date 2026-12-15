import type { ElementType, ReactNode } from 'react';
import { useInView } from '../../hooks/useInView';

interface RevealProps {
  children: ReactNode;
  /** Delay in ms, handy for staggering items in a list. */
  delay?: number;
  as?: ElementType;
  className?: string;
}

/** Fades + slides content in when it enters the viewport. Disabled for reduced-motion users (see index.css). */
export function Reveal({ children, delay = 0, as: Tag = 'div', className = '' }: RevealProps) {
  const { ref, inView } = useInView<HTMLElement>();
  return (
    <Tag
      ref={ref}
      className={`reveal ${inView ? 'is-visible' : ''} ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
