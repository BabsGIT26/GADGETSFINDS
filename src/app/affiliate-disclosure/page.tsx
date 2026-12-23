import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/app/homepage/components/Footer';

export const metadata: Metadata = {
  title: 'Affiliate Disclosure | Gadgets Finds',
  description:
    'Gadgets Finds is an AliExpress affiliate and may earn a commission from qualifying purchases. How our affiliate links work, what that means for you, and how it affects our guides.',
  metadataBase: new URL('https://www.gadgets-finds.com'),
  alternates: { canonical: 'https://www.gadgets-finds.com/affiliate-disclosure' },
  openGraph: {
    title: 'Affiliate Disclosure',
    description: 'How Gadgets Finds earns money from AliExpress links.',
    url: 'https://www.gadgets-finds.com/affiliate-disclosure',
    siteName: 'Gadgets Finds',
    type: 'website',
    images: [{ url: 'https://www.gadgets-finds.com/og-home.png', width: 1200, height: 630, alt: 'Gadgets Finds' }],
  },
};

export default function AffiliateDisclosurePage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="container mx-auto px-4 pb-12 max-w-3xl site-pad-top">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">Affiliate disclosure</h1>
        <p className="text-sm text-muted-foreground mb-10">Last updated: December 15, 2026</p>

        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">AliExpress affiliate program</h2>
          <p className="text-muted-foreground leading-relaxed">
            Gadgets Finds is written by the{' '}
            <Link href="/about-us#author" className="text-primary underline">Gadgets Finds editorial team</Link> and published under the
            name Best Gadgets Finds LLC.{' '}
            <strong>As an AliExpress affiliate, we may earn a commission from qualifying purchases made through links on this site, at no extra cost to you.</strong>
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">What that means for you</h2>
          <ul className="list-disc pl-5 text-muted-foreground space-y-2 leading-relaxed">
            <li>Product buttons on this site are affiliate links to AliExpress listings.</li>
            <li>If you buy after clicking one, AliExpress may pay us a commission. You pay the same price.</li>
            <li>The seller and AliExpress set the price, stock, shipping, and returns. We do not sell anything ourselves.</li>
            <li>Affiliate links are marked with rel=&quot;sponsored&quot; for search engines.</li>
          </ul>
        </section>

        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">How it affects our picks</h2>
          <p className="text-muted-foreground leading-relaxed">
            Brands do not pay to be included in our guides. The commission rate does not decide which product we recommend.
            See <Link href="/how-we-research" className="text-primary underline">How We Research</Link>{' '}
            for how products are chosen.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">Click tracking</h2>
          <p className="text-muted-foreground leading-relaxed">
            AliExpress buttons go straight to the AliExpress listing. When you click one, our page records the click (the
            page and the product) so we can count which recommendations are used. We do not see what
            you buy. Details are in our{' '}
            <Link href="/privacy-policy" className="text-primary underline">Privacy Policy</Link>.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">Prices and listings</h2>
          <p className="text-muted-foreground leading-relaxed">
            We do not show prices on this site. The price, shipping cost, stock and seller are on the
            AliExpress listing and can change at any time, so check them there before you buy. Always check
            that the listing is for the exact model named in the guide and sold by the store we point to.
          </p>
        </section>

        <section className="mb-8">
          <h2 className="text-xl md:text-2xl font-bold text-foreground mb-3">Questions</h2>
          <p className="text-muted-foreground leading-relaxed">
            Email <a href="mailto:info@gadgets-finds.com" className="text-primary underline">info@gadgets-finds.com</a>{' '}
            or use our <Link href="/contact-us" className="text-primary underline">contact page</Link>.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
