import { Hero } from '../components/Hero';
import { CardGrid } from '../components/CardGrid';
import { ResourceCard } from '../components/ResourceCard';
import { resources } from '../data/resources';

export function ResourcesPage() {
  return <div className="resources-page">
    <Hero eyebrow="LEARN & EXPLORE" title="Resources" description="Expert talks, practical methods and insights for your research." />
    <CardGrid label="Research resources">
      {resources.map(resource => <ResourceCard key={resource.destination} {...resource} />)}
    </CardGrid>
  </div>;
}
