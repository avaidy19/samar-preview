import type { ReactNode } from 'react';

type HeroProps = {
  eyebrow: string;
  title: string;
  description: string;
  home?: boolean;
  children?: ReactNode;
};

export function Hero({ eyebrow, title, description, home = false, children }: HeroProps) {
  return (
    <section className={`hero ${home ? 'hero-home' : ''}`} aria-labelledby="page-heading">
      <p className="eyebrow">{eyebrow}</p>
      <h1 id="page-heading" tabIndex={-1}>{title}</h1>
      <p className="hero-description">{description}</p>
      {children}
    </section>
  );
}
