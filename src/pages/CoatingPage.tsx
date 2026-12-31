import { coatingProducts } from '../data/products';
import { SolutionsPage } from './SolutionsPage';

export function CoatingPage() {
  return <SolutionsPage eyebrow="THIN FILM COATING & CHARACTERIZATION" title={'The right film.\nThe right insight.'}
    description={'Coating and characterization solutions,\nwith Samar’s expertise at every step.'}
    products={coatingProducts} supportMessage="Let’s find the right system for your thin-film research." />;
}
