import type { Product } from '../data/products';
import { Arrow } from './Arrow';
import { CardLink } from './CardLink';

/** Shared implementation of Figma component 20:35, with a coating variant. */
export function ProductCard({ category, title, description, image, imageAlt, linkLabel, destination, variant }: Product) {
  return (
    <article className={`product-card product-card--${variant} ${destination ? 'is-linked' : ''}`}>
      <CardLink destination={destination} label={linkLabel}>
        <div className="product-content">
          <p className="eyebrow">{category}</p>
          <h2>{title}</h2>
          <p className="product-description">{description}</p>
          <span className="card-cta">{linkLabel} <Arrow /></span>
        </div>
        <div className="product-visual"><img src={image} alt={imageAlt} /></div>
      </CardLink>
    </article>
  );
}
