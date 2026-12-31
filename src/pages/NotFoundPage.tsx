import { Link } from 'react-router-dom';
import { Hero } from '../components/Hero';

export function NotFoundPage() {
  return <Hero eyebrow="PAGE NOT FOUND" title="Let’s get you back on track." description="The page you’re looking for isn’t here.">
    <Link className="button" to="/">Back to home →</Link>
  </Hero>;
}
