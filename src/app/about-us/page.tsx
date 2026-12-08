import type { Metadata } from 'next';
import Link from 'next/link';
import Header from '@/components/common/Header';
import Footer from '@/app/homepage/components/Footer';

export const metadata: Metadata = {
  title: 'About Gadgets Finds and Its Author, Babacar Diop',
  description: 'Gadgets Finds is written by Babacar Diop. How the site researches products, what it does not claim, and how it earns money through affiliate links.',
  metadataBase: new URL('https://www.gadgets-finds.com'),
  alternates: {
    canonical: 'https://www.gadgets-finds.com/about-us'
  },
  openGraph: {
    title: 'About Gadgets Finds',
    description: 'Who writes Gadgets Finds, how products are researched, and how the site earns money.',
    url: 'https://www.gadgets-finds.com/about-us',
    type: 'website',
    images: [{ url: 'https://www.gadgets-finds.com/og-home.png', width: 1200, height: 630, alt: 'Gadgets Finds' }]
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Gadgets_finds',
    creator: '@Gadgets_finds',
    title: 'About Gadgets Finds',
    description: 'Who writes Gadgets Finds, how products are researched, and how the site earns money.',
    images: ['https://www.gadgets-finds.com/og-home.png']
  }
};

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'AboutPage',
  url: 'https://www.gadgets-finds.com/about-us',
  mainEntity: {
    '@type': 'Person',
    '@id': 'https://www.gadgets-finds.com/about-us#author',
    name: 'Babacar Diop',
    url: 'https://www.gadgets-finds.com/about-us#author',
    sameAs: ['https://x.com/Gadgets_finds']
  }
};

const h2 = 'text-2xl md:text-3xl font-bold text-foreground mt-12 mb-4';
const p = 'text-foreground/80 leading-relaxed mb-4';

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }} />
      <main className="container mx-auto px-4 pb-12 max-w-3xl site-pad-top">
        <h1 className="text-3xl md:text-5xl font-bold text-foreground mb-4">About Gadgets Finds</h1>
        <p className="text-muted-foreground mb-10 text-lg leading-relaxed">
          Gadgets Finds publishes buying guides for consumer tech: tablets, laptops, phones, headphones, robot vacuums,
          smartwatches, chargers and gaming gear. This page says who writes it, how the guides are put together, and how
          the site makes money.
        </p>

        <section id="author" className="scroll-mt-28">
          <h2 className={h2}>Who writes Gadgets Finds</h2>
          <p className={p}>
            Gadgets Finds is written and edited by <strong className="text-foreground">Babacar Diop</strong>. Bylines on
            the guides link to this page. The site is published under the name Best Gadgets Finds LLC.
          </p>
          <p className={p}>
            You can reach Babacar at{' '}
            <a href="mailto:info@gadgets-finds.com" className="text-primary underline">info@gadgets-finds.com</a>, through
            the <Link href="/contact-us" className="text-primary underline">contact page</Link>, or on X at{' '}
            <a href="https://x.com/Gadgets_finds" className="text-primary underline" rel="noopener" target="_blank">@Gadgets_finds</a>.
          </p>
        </section>

        <section>
          <h2 className={h2}>How the guides are researched</h2>
          <p className={p}>
            Each guide starts from a job and a budget, such as a robot vacuum for pet hair under $300 or a charger for one
            travel bag. Specifications come from the maker&apos;s own pages and the retail listing. Owner reviews and
            published expert reviews are read for repeated problems. Every pick has a section on who should skip it, and
            where a cheaper or simpler product suits most people better, the guide says so.
          </p>
          <p className={p}>
            The full method, including how listings are checked and replaced, is on{' '}
            <Link href="/how-we-research" className="text-primary underline">How we research</Link>.
          </p>
        </section>

        <section>
          <h2 className={h2}>What we do not claim</h2>
          <ul className="list-disc pl-5 text-foreground/80 space-y-2 leading-relaxed mb-4">
            <li>The guides are research, not lab tests. We do not say a product was tested when it was not.</li>
            <li>We do not publish star ratings, test scores or invented reviewer names.</li>
            <li>We do not hard-code prices. Where a price appears, it is read live with the time it was checked.</li>
            <li>Brands do not pay to be included in a guide.</li>
          </ul>
        </section>

        <section>
          <h2 className={h2}>How the site makes money</h2>
          <p className={p}>
            Gadgets Finds is a participant in the Amazon Services LLC Associates Program. Many product buttons are affiliate
            links: if you buy after clicking one, the site may earn a commission at no extra cost to you. Commissions do not
            decide which product is recommended. Details are in the{' '}
            <Link href="/affiliate-disclosure" className="text-primary underline">affiliate disclosure</Link>.
          </p>
        </section>

        <section>
          <h2 className={h2}>Corrections</h2>
          <p className={p}>
            If a spec, a listing or a recommendation is wrong or out of date, email{' '}
            <a href="mailto:info@gadgets-finds.com" className="text-primary underline">info@gadgets-finds.com</a>. Errors
            are fixed and replaced products are noted on the page.
          </p>
        </section>
      </main>
      <Footer />
    </div>
  );
}
