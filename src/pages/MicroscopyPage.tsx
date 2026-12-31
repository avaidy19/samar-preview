import { microscopyProducts } from '../data/products';
import { SolutionsPage } from './SolutionsPage';

export function MicroscopyPage() {
  return <SolutionsPage eyebrow="MICROSCOPY" title={'A closer look.\nA clearer understanding.'}
    description={'Microscopy and sample preparation solutions,\nwith Samar’s expertise at every step.'}
    products={microscopyProducts} supportMessage="Let’s find the right system for your research." />;
}
