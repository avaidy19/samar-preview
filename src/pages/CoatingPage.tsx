import { coatingProducts } from '../data/products';
import { SolutionsPage } from './SolutionsPage';

export function CoatingPage() {
  return <SolutionsPage eyebrow="THIN FILM COATING & CHARACTERISATION" title={'The right film.\nThe right insight.'}
    description={'Coating and characterisation solutions,\nwith Samar’s expertise at every step.'}
    products={coatingProducts} supportMessage="Let’s find the right system for your thin-film research." />;
}
