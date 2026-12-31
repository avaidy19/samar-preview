import type { Resource } from '../data/resources';
import { CardLink } from './CardLink';
import { Arrow } from './Arrow';

export function ResourceCard({ title, description, destination, category, tone }: Resource) {
  return <article className={`resource-card resource-card--${tone}`}>
    <CardLink destination={destination} label={title}>
      <p className="eyebrow">{category}</p>
      <h2>{title}</h2>
      <p className="resource-description">{description}</p>
      <span className="card-cta">Explore resource <Arrow /></span>
    </CardLink>
  </article>;
}
