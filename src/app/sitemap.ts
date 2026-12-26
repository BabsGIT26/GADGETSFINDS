import { MetadataRoute } from 'next';
import { PAGE_DATES, SITE_UPDATED } from '@/lib/page-dates';

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = 'https://www.gadgets-finds.com';

  const staticPages = [
    '',
    '/about-us',
    '/privacy-policy',
    '/terms-of-service',
    '/cookies',
    '/contact-us',
    '/how-we-research',
    '/affiliate-disclosure',
  ];

  const articlePages = [
    '/smart-home-security-systems-article',
  ];

  const buyingGuides = [
    '/best-cheap-tablets-under-150',
    '/best-wireless-headphones-under-100',
    '/best-budget-gaming-mouse-and-keyboard',
    '/best-portable-chargers-for-travel',
    '/best-smartwatches-under-350',
    '/best-mini-gadgets-under-30',
    '/best-e-readers-2026',
    '/best-mesh-wifi-systems-2026',
    '/best-podcast-microphones-2026',
    '/tech-gift-guide',
    '/best-phones-2026',
    '/best-noise-cancelling-headphones-2026',
    '/best-mini-pcs-2026',
    '/best-portable-projectors-2026',
    '/best-4k-laser-projectors-2026',
  ];

  const productPages = [
    '/selore-usb-c-dual-hdmi-dock',
    '/macbook-pro-16-proled-m5-max',
    '/sensibo-sky',
    '/flashforge-creator-5',
    '/hisense-75-u6-pro',
    '/surface-laptop-13',
    '/msi-aegis-r2',
    '/samsung-odyssey-g93sc',
    '/samsung-galaxy-s26-ultra',
    '/apple-airtag',
    '/keysmart-smartcard-tracker',
    '/mini-ssd-enclosure',
    '/ugreen-nexode-mini-30w',
    '/ultra-mini-webcam',
    '/ultra-slim-magnetic-power-bank',
    '/usb-c-cable-organizer',
    '/iphone-16-pro-refurbished',
  ];

  const allPages = [...staticPages, ...buyingGuides, ...productPages, ...articlePages];

  return allPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: PAGE_DATES[path] ?? SITE_UPDATED,
    priority: path === '' ? 1.0 : buyingGuides.includes(path) ? 0.9 : path.includes('article') ? 0.7 : 0.8,
  }));
}
