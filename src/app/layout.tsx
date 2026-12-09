import Script from "next/script";
import React from 'react';
import type { Metadata, Viewport } from 'next';
import '../styles/index.css';
import AmazonDisclosureGate from '@/components/common/AmazonDisclosureGate';
import AmazonClickTracker from '@/components/common/AmazonClickTracker';
import { Analytics } from "@vercel/analytics/next";
import BreadcrumbJsonLd from '@/components/common/BreadcrumbJsonLd';

// Re-render every page at most hourly (ISR) so live Amazon prices stay under 24h old
// without new deploys. Pages that set their own revalidate keep the lower value.
export const revalidate = 3600;

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1
};

export const metadata: Metadata = {
  title: "Gadgets Finds — Gadget Buying Guides for 2026",
  description: "Buying guides for robot vacuums, PS5 accessories, tablets under $150, travel chargers, smartwatches under $350, and mini gadgets.",
  metadataBase: new URL('https://www.gadgets-finds.com'),
  
  openGraph: {
    title: 'Gadgets Finds — Gadget Buying Guides for 2026',
    description: 'Buying guides for robot vacuums, PS5 accessories, tablets under $150, travel chargers, smartwatches under $350, and mini gadgets.',
    url: 'https://www.gadgets-finds.com',
    siteName: 'Gadgets Finds',
    type: 'website',
    images: [{ url: '/og-home.png', width: 1200, height: 630, alt: 'Gadgets Finds' }],
  },
  twitter: {
    card: 'summary_large_image',
    site: '@Gadgets_finds',
    creator: '@Gadgets_finds',
    title: 'Gadgets Finds — Gadget Buying Guides for 2026',
    description: 'Buying guides for robot vacuums, PS5 accessories, tablets under $150, travel chargers, smartwatches under $350, and mini gadgets.',
    images: ['/og-home.png'],
  },
  icons: {
    icon: [{ url: "/favicon.ico", type: "image/x-icon" }],
    apple: "/apple-touch-icon.png",
  },
  verification: {
    other: {
      "msvalidate.01": "5371D550AD732A7DAF35159E9641D9D6",
    },
  },
  other: {
    "google-adsense-account": "ca-pub-9296171356976476",
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Gadgets Finds',
  legalName: 'Best Gadgets Finds LLC',
  url: 'https://www.gadgets-finds.com',
  logo: 'https://www.gadgets-finds.com/assets/images/c25f7797a5e24e21877a902e49174fd6-1768753589028.png',
  email: 'info@gadgets-finds.com',
  telephone: '+1-229-850-8834',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '2105 Vista Oeste NW Suite E #3494',
    addressLocality: 'Albuquerque',
    addressRegion: 'NM',
    postalCode: '87120',
    addressCountry: 'US'
  },
  sameAs: [
    'https://x.com/Gadgets_finds',
    'https://www.pinterest.com/best_gadgets_finds/'
  ],
  contactPoint: {
    '@type': 'ContactPoint',
    email: 'info@gadgets-finds.com',
    telephone: '+1-229-850-8834',
    contactType: 'customer support',
    availableLanguage: 'English'
  }
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Gadgets Finds",
  alternateName: ["GadgetsFinds", "gadgets-finds.com"],
  url: "https://www.gadgets-finds.com/",
};

export default function RootLayout({
  children
}: Readonly<{children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <head>
        <meta name="impact-site-verification" {...{ value: "da23a869-647e-491e-8859-3d7ef888b00e" }} />
        <script
  dangerouslySetInnerHTML={{
    __html: `(function(){try{var t=localStorage.getItem('theme');if(t==='dark'){document.documentElement.classList.add('dark')}}catch(e){}})();`,
  }}
/>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        <script
          async
          src="https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9296171356976476"
          crossOrigin="anonymous"
        />
      </head>
      <body>
        <AmazonDisclosureGate />
        <AmazonClickTracker />
        <Analytics />
        <BreadcrumbJsonLd />
        {children}
        <Script
          src="https://www.googletagmanager.com/gtag/js?id=G-XVZBC35EG6"
          strategy="afterInteractive"
        />
        <Script id="ga4" strategy="afterInteractive">
          {`
            window.dataLayer = window.dataLayer || [];
            function gtag(){dataLayer.push(arguments);}
            gtag('js', new Date());
            gtag('config', 'G-XVZBC35EG6');
          `}
        </Script>
        <Script id="x-pixel" strategy="afterInteractive">
          {`
            !function(e,t,n,s,u,a){e.twq||(s=e.twq=function(){s.exe?s.exe.apply(s,arguments):s.queue.push(arguments);},s.version='1.1',s.queue=[],u=t.createElement(n),u.async=!0,u.src='https://static.ads-twitter.com/uwt.js',a=t.getElementsByTagName(n)[0],a.parentNode.insertBefore(u,a))}(window,document,'script');
            twq('config','pwfa9');
          `}
        </Script>
      </body>
    </html>
  );
}
