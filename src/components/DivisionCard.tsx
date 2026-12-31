import type { Division } from '../data/divisions';
import { Arrow } from './Arrow';
import { CardLink } from './CardLink';

export function DivisionCard({ category, title, description, image, linkLabel, destination, variant }: Division) {
  return (
    <article className={`division-card division-card--${variant} is-linked`}>
      <CardLink destination={destination} label={linkLabel}>
        <div className="division-content">
          <p className="eyebrow">{category}</p>
          <h2>{title}</h2>
          <p className="division-description">{description}</p>
          <span className="card-cta">{linkLabel} <Arrow /></span>
        </div>
        <img className="division-visual" src={image} alt="" />
      </CardLink>
    </article>
  );
}
