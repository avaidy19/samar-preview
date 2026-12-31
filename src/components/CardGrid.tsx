import type { ReactNode } from 'react';

export function CardGrid({ children, label, divisions = false }: { children: ReactNode; label: string; divisions?: boolean }) {
  return <section aria-label={label} className={`card-grid ${divisions ? 'division-grid' : ''}`}>{children}</section>;
}
