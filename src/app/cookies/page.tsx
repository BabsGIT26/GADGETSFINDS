import type { Metadata } from 'next';
import Link from 'next/link';
import type { ReactNode } from 'react';
import Header from '@/components/common/Header';
import Footer from '@/app/homepage/components/Footer';

export const metadata: Metadata = {
  title: 'Cookie Policy | Gadgets Finds',
  description:
    'How Gadgets Finds uses cookies and browser storage, including Amazon Associates cookies on amazon.com, Google Analytics 4, Vercel Analytics, and preferences stored on your device. How to control them in your browser.',
  metadataBase: new URL('https://www.gadgets-finds.com'),
  alternates: {
    canonical: 'https://www.gadgets-finds.com/cookies',
  },
  openGraph: {
    title: 'Cookie Policy',
    description:
      'How Gadgets Finds uses cookies and browser storage, and how you can control them.',
    url: 'https://www.gadgets-finds.com/cookies',
    type: 'website',
    images: [
      {
        url: 'https://www.gadgets-finds.com/og-home.png',
        width: 1200,
        height: 630,
        alt: 'Cookie Policy',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Gadgets_finds',
    creator: '@Gadgets_finds',
    title: 'Cookie Policy',
    description:
      'How Gadgets Finds uses cookies and browser storage, and how you can control them.',
    images: ['https://www.gadgets-finds.com/og-home.png'],
  },
};

const P = 'text-brand-text-secondary mb-4 leading-relaxed';
const A = 'text-brand-primary hover:text-brand-primary-hover underline';
const UL = 'list-disc pl-5 space-y-2 text-brand-text-secondary leading-relaxed mb-4';

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-2xl font-bold text-brand-text-primary mb-4">{title}</h2>
      {children}
    </section>
  );
}

const CookiePolicyPage = () => {
  return (
    <div className="min-h-screen bg-brand-dark">
      <Header />
      <div className="container mx-auto px-4 pb-12 max-w-4xl site-pad-top">
        <div className="mb-8">
          <Link
            href="/"
            className="text-brand-primary hover:text-brand-primary-hover transition-colors inline-flex items-center mb-6"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
            Back to Home
          </Link>
          <h1 className="text-4xl md:text-5xl font-bold text-brand-text-primary mb-4">
            Cookie Policy
          </h1>
          <p className="text-brand-text-secondary">Last updated: December 5, 2026</p>
        </div>

        <div className="prose prose-invert max-w-none">
          <p className="text-brand-text-secondary mb-8 text-lg">
            This Cookie Policy explains how Gadgets Finds uses cookies and similar technologies when
            you visit{' '}
            <a href="https://www.gadgets-finds.com" className={A}>
              www.gadgets-finds.com
            </a>
            . It lists only what this site actually uses, and how you can control it. This site does
            not show a cookie consent banner or a cookie settings panel.
          </p>

          <Section title="What cookies and local storage are">
            <p className={P}>
              Cookies are small text files that a site or a third party stores in your browser.
              Cookies set on gadgets-finds.com are first-party cookies. Cookies set by another
              company on its own domain, such as Amazon cookies on amazon.com, are third-party
              cookies from our point of view.
            </p>
            <p className={P}>
              Local storage is different from cookies. It stays in your browser and is not sent to
              our servers with each page request. We use it only to remember a few preferences on
              your device.
            </p>
          </Section>

          <Section title="Amazon Associates cookies">
            <p className={P}>
              Gadgets Finds is a participant in the Amazon Services LLC Associates Program. This
              site does not set Amazon cookies on gadgets-finds.com. When you click an affiliate
              link, you leave our site and go to amazon.com. Amazon may then set its own cookies on
              amazon.com so that a qualifying purchase can be credited to us. Those cookies are
              controlled by Amazon and are covered by Amazon&apos;s own policies, not by a banner on
              this site.
            </p>
            <p className={P}>
              Read Amazon&apos;s{' '}
              <a
                href="https://www.amazon.com/gp/help/customer/display.html?nodeId=GX7NJQ4ZB8MHFRNJ"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Privacy Notice
              </a>{' '}
              and its{' '}
              <a
                href="https://www.amazon.com/gp/help/customer/display.html?nodeId=202135380"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Cookies and Internet Advertising
              </a>{' '}
              page for details.
            </p>
          </Section>

          <Section title="Google Analytics 4">
            <p className={P}>
              We use Google Analytics 4 (measurement ID G-XVZBC35EG6) to see which pages are read.
              Google Analytics sets first-party cookies on gadgets-finds.com, including:
            </p>
            <ul className={UL}>
              <li>
                <strong className="text-brand-text-primary">_ga</strong> — distinguishes one visitor
                from another
              </li>
              <li>
                <strong className="text-brand-text-primary">_ga_XVZBC35EG6</strong> — keeps session
                and campaign information for this Analytics property
              </li>
            </ul>
            <p className={P}>
              Google may also set related cookies such as{' '}
              <strong className="text-brand-text-primary">_gid</strong> or other{' '}
              <strong className="text-brand-text-primary">_ga_*</strong> cookies as part of the same
              service. We do not send names, emails, or other personal data you type on this site to
              Google Analytics. When you click an Amazon link, the page may record an
              &quot;amazon_click&quot; event with the page and product link, so we know which
              recommendations are used. We do not see what you buy on Amazon.
            </p>
            <p className={P}>
              Google&apos;s use of this data is described in the{' '}
              <a
                href="https://policies.google.com/privacy"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Google Privacy Policy
              </a>{' '}
              and{' '}
              <a
                href="https://policies.google.com/technologies/cookies"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Google&apos;s cookie policy
              </a>
              .
            </p>
            <p className={P}>
              To opt out of Google Analytics on this site and others, you can install Google&apos;s{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Analytics opt-out browser add-on
              </a>
              . You can also block or delete Analytics cookies in your browser settings, as
              explained below.
            </p>
          </Section>

          <Section title="Vercel Analytics">
            <p className={P}>
              This site is hosted on Vercel and uses Vercel Web Analytics to count page views.
              Vercel states that Web Analytics is designed to work without cookies and does not use
              them to track visitors. Vercel may still receive ordinary technical data from the
              request itself, such as the page visited and your browser type, in order to run the
              site. See{' '}
              <a
                href="https://vercel.com/docs/analytics/privacy-policy"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Vercel&apos;s Web Analytics privacy policy
              </a>
              .
            </p>
          </Section>

          <Section title="Other third-party scripts">
            <p className={P}>
              We use the X (Twitter) website pixel (ID pwfa9) to measure whether posts and ads on X
              bring visitors. That script may set cookies, including a first-party cookie named{' '}
              <strong className="text-brand-text-primary">_twclid</strong> if you arrived from an ad
              on X. X&apos;s use of this data is covered by the{' '}
              <a
                href="https://x.com/privacy"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                X Privacy Policy
              </a>
              .
            </p>
            <p className={P}>
              The site also includes the Google AdSense script (publisher ID
              ca-pub-9296171356976476). If ads are served, Google may set advertising cookies such
              as <strong className="text-brand-text-primary">__gads</strong>,{' '}
              <strong className="text-brand-text-primary">__gpi</strong>, or cookies on
              Google&apos;s own domains. Those cookies are covered by{' '}
              <a
                href="https://policies.google.com/technologies/ads"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Google&apos;s advertising policies
              </a>
              . You can review or limit ad personalization in{' '}
              <a
                href="https://myadcenter.google.com"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                Google&apos;s My Ad Center
              </a>
              .
            </p>
          </Section>

          <Section title="Local storage on your device">
            <p className={P}>
              We store a few items in your browser&apos;s local storage. They stay on your device
              and are not sent to us with each page load:
            </p>
            <ul className={UL}>
              <li>
                <strong className="text-brand-text-primary">theme</strong> — remembers whether you
                chose light or dark mode
              </li>
              <li>
                <strong className="text-brand-text-primary">gf_notif_last_opened</strong> —
                remembers when you last opened the notification bell, so the badge can hide articles
                you have already seen
              </li>
              <li>
                <strong className="text-brand-text-primary">votes-{'{article slug}'}</strong> —
                remembers which comments you voted on, on a given article, so the same vote is not
                counted twice in your browser
              </li>
            </ul>
            <p className={P}>
              Site search does not save queries in cookies or local storage. Clearing your
              browser&apos;s site data for gadgets-finds.com removes these items. The site will
              still work, but your theme, notification, and vote preferences will reset.
            </p>
          </Section>

          <Section title="How to control cookies">
            <p className={P}>
              This site does not have a cookie consent banner or a cookie settings page. You control
              cookies and local storage through your browser:
            </p>
            <ul className={UL}>
              <li>
                Chrome: Settings &gt; Privacy and security &gt; Third-party cookies (or Delete
                browsing data)
              </li>
              <li>Firefox: Settings &gt; Privacy &amp; Security &gt; Cookies and Site Data</li>
              <li>Safari: Settings &gt; Safari (or Safari &gt; Settings) &gt; Privacy</li>
              <li>
                Edge: Settings &gt; Cookies and site permissions &gt; Manage and delete cookies and
                site data
              </li>
            </ul>
            <p className={P}>
              You can block or delete cookies for this site, or for third parties, and you can clear
              local storage the same way. Blocking cookies does not stop the site from loading, but
              preferences such as dark mode will not be remembered, and analytics or ad measurement
              may be limited. For Google Analytics specifically, use the{' '}
              <a
                href="https://tools.google.com/dlpage/gaoptout"
                className={A}
                rel="noopener noreferrer"
                target="_blank"
              >
                opt-out browser add-on
              </a>{' '}
              described above.
            </p>
          </Section>

          <Section title="Do Not Track signals">
            <p className={P}>
              Some browsers have a &quot;Do Not Track&quot; feature. At this time, we do not respond
              to browser Do Not Track signals. You can still block cookies, use the Google Analytics
              opt-out add-on, or clear site data as described above.
            </p>
          </Section>

          <Section title="Changes to this Cookie Policy">
            <p className={P}>
              We may update this Cookie Policy when the cookies or storage we use change, or for
              legal or operational reasons. The date at the top of this page shows the latest
              change.
            </p>
          </Section>

          <Section title="Contact us">
            <p className={P}>
              If you have questions about this Cookie Policy, email{' '}
              <a href="mailto:info@gadgets-finds.com" className={A}>
                info@gadgets-finds.com
              </a>{' '}
              or write to Best Gadgets Finds LLC, 2105 Vista Oeste NW Suite E #3494, Albuquerque, NM
              87120. Our{' '}
              <Link href="/privacy-policy" className={A}>
                Privacy Policy
              </Link>{' '}
              and{' '}
              <Link href="/affiliate-disclosure" className={A}>
                Affiliate Disclosure
              </Link>{' '}
              have more detail on data use and Amazon links.
            </p>
          </Section>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default CookiePolicyPage;
