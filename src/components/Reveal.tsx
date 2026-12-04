import { ReactNode } from 'react';
import { motion, useReducedMotion } from 'motion/react';

/**
 * A gentle reveal that is never allowed to hide content.
 *
 * It triggers on the smallest sliver of visibility (amount: 0) and is
 * skipped entirely for anyone who asks their system to reduce motion,
 * so the text is on the page either way.
 */
export default function Reveal({
  children,
  delay = 0,
  className = '',
  as = 'div',
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
  as?: 'div' | 'article' | 'section';
}) {
  const reduce = useReducedMotion();
  const Tag = motion[as];

  if (reduce) {
    const Plain = as;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0 }}
      transition={{ duration: 0.45, delay }}
    >
      {children}
    </Tag>
  );
}
