import { searchProducts, toProduct } from '@/lib/api';
import { mockProducts } from '@/lib/mockData';
import { categories } from '@/lib/mockData';
import HomeClient from './HomeClient';

export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; category?: string }>;
}) {
  const resolvedSearchParams = await searchParams;
  const q = (resolvedSearchParams?.q ?? '').trim();
  const category = (resolvedSearchParams?.category ?? 'All').trim();
  const raw = await searchProducts(q, category);

  const baseProducts = raw ? raw.map(toProduct) : mockProducts;
  const normalizedQuery = q.toLowerCase();
  const normalizedCategory = category.toLowerCase();
  const products = baseProducts.filter((product) => {
    const matchesCategory =
      category === 'All' || product.category.toLowerCase() === normalizedCategory;
    const matchesKeyword =
      normalizedQuery.length === 0 ||
      product.title.toLowerCase().includes(normalizedQuery) ||
      product.description.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery);

    return matchesCategory && matchesKeyword;
  });

  const backendCategories = ['All', ...Array.from(new Set(baseProducts.map((p) => p.category)))];
  const categoryList = raw !== null ? backendCategories : categories;

  return (
    <HomeClient
      products={products}
      categoryList={categoryList}
      initialSelected={category}
      searchQuery={q}
    />
  );
}
