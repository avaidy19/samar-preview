import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';

/** The whole card becomes a single accessible link once a destination is supplied. */
export function CardLink({ destination, label, children }: { destination?: string; label: string; children: ReactNode }) {
  if (!destination) return <>{children}</>;
  if (/^(https?:\/\/|mailto:|tel:|\/\/)/i.test(destination)) {
    return <a className="card-link" href={destination} target="_blank" rel="noopener noreferrer" aria-label={`${label} (opens in a new tab)`}>{children}</a>;
  }
  return <Link className="card-link" to={destination} aria-label={label}>{children}</Link>;
}
