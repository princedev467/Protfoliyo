import React from 'react';
import useReveal from '../hooks/useReveal';

// Scroll-reveal wrapper used by every section on every page.
export function Reveal({ as: Tag = 'div', className = '', delay = 0, children }) {
  const ref = useReveal();
  return (
    <Tag
      ref={ref}
      className={`reveal ${className}`}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}

export function SectionHeading({ eyebrow, title, lead }) {
  return (
    <Reveal className="max-w-2xl">
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      {lead ? <p className="mt-3 text-base leading-relaxed text-muted">{lead}</p> : null}
    </Reveal>
  );
}

export function Chip({ children }) {
  return <span className="chip">{children}</span>;
}
