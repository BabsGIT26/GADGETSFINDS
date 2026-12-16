import type { Metadata } from 'next';
import Header from '@/components/common/Header';
import ComparisonEngineInteractive from './components/ComparisonEngineInteractive';
import Footer from '@/app/homepage/components/Footer';
import { ALIEXPRESS_DISCLOSURE } from '@/lib/aliexpress';

export const metadata: Metadata = {
  robots: { index: false, follow: true },
  title: 'Compare Gadgets — Compare Tech Products — Gadgets Finds',
  description: 'Compare tech products side-by-side by category, brand, and key features before you read the full guide.',
  metadataBase: new URL('https://www.gadgets-finds.com'),
  alternates: {
    canonical: 'https://www.gadgets-finds.com/product-comparison-engine'
  },
  openGraph: {
    title: 'Compare Gadgets',
    description: 'Compare tech products side-by-side by category, brand, and key features.',
    url: 'https://www.gadgets-finds.com/product-comparison-engine',
    type: 'website',
    images: [
      {
        url: "https://img.rocket.new/generatedImages/rocket_gen_img_146e5507a-1766231017695.png",
        width: 1200,
        height: 630,
        alt: 'Product Comparison Engine'
      }
    ]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Gadgets_finds',
    creator: '@Gadgets_finds',
    title: 'Compare Gadgets',
    description: 'Compare tech products side-by-side by category, brand, and key features.',
    images: ['https://www.gadgets-finds.com/assets/images/c25f7797a5e24e21877a902e49174fd6-1768753589028.png']
  }
};

export default function ProductComparisonEngine() {
  return (
    <>
      <Header />
      <main>
        <p className="mx-auto max-w-7xl border-b border-border bg-muted/40 px-4 py-3 text-center text-sm text-muted-foreground">
          {ALIEXPRESS_DISCLOSURE}
        </p>
        <ComparisonEngineInteractive />
      </main>
      <Footer />
    </>
  );
}
