import { Button } from '../components/Button';
import { CardGrid } from '../components/CardGrid';
import { DivisionCard } from '../components/DivisionCard';
import { Hero } from '../components/Hero';
import { useSiteActions } from '../components/SiteLayout';
import { SupportSteps } from '../components/Support';
import { divisions } from '../data/divisions';

export function HomePage() {
  const { onAbout } = useSiteActions();
  return (
    <>
      <Hero home eyebrow="PRECISION. PERFORMANCE. INNOVATION."
        title={'Your research vision.\nOur instrumentation expertise.'}
        description={'At Samar, we bring microscopy and coating expertise together,\nhelping you choose the right systems and supporting you\nlong after installation.'}>
        <Button onClick={onAbout}>Get to know Samar</Button>
      </Hero>
      <CardGrid label="Our divisions" divisions>
        {divisions.map((division) => <DivisionCard key={division.variant} {...division} />)}
      </CardGrid>
      <SupportSteps />
    </>
  );
}
