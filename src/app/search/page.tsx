import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import Footer from '@/app/homepage/components/Footer';
import SearchResults from './SearchResults';

export const metadata: Metadata = {
  title: 'Search',
  description: 'Search Gadgets Finds for products, buying guides, and articles.',
  robots: { index: false, follow: true },
  alternates: { canonical: 'https://www.gadgets-finds.com/search' },
};

export default async function SearchPage({
  searchParams,
}: {
  searchParams?: Promise<{ q?: string | string[] }>;
}) {
  const params = searchParams ? await searchParams : {};
  const raw = params.q;
  const initialQuery = Array.isArray(raw) ? raw[0] ?? '' : raw ?? '';
  return (
    <>
      <Header />
      <main className="min-h-screen bg-background pt-20">
        <SearchResults initialQuery={initialQuery} />
        <Footer />
      </main>
    </>
  );
}
