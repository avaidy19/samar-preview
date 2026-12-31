import { CardGrid } from '../components/CardGrid';
import { Hero } from '../components/Hero';
import { ProductCard } from '../components/ProductCard';
import { useSiteActions } from '../components/SiteLayout';
import { ContactSupport } from '../components/Support';
import type { Product } from '../data/products';

type SolutionsPageProps = { eyebrow: string; title: string; description: string; products: Product[]; supportMessage: string };

export function SolutionsPage({ eyebrow, title, description, products, supportMessage }: SolutionsPageProps) {
  const { onContact } = useSiteActions();
  return <>
    <Hero eyebrow={eyebrow} title={title} description={description} />
    <CardGrid label={`${eyebrow} solutions`}>
      {products.map((product) => <ProductCard key={product.id} {...product} />)}
    </CardGrid>
    <ContactSupport message={supportMessage} onContact={onContact} />
  </>;
}
