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
    '/best-laptops-developers-2026',
  ];

  const articlePages = [
    '/smart-home-security-systems-article',
    '/genz-semi-automatic-slingshot-article',
    '/tech-trends-2026/6g-networks-begin-global-rollout',
    '/tesla-optimus-gen-3-article',
    '/apple-vision-pro-2-article',
  ];

  const buyingGuides = [
    '/best-cheap-tablets-under-150',
    '/best-wireless-headphones-under-100',
    '/best-laptops-under-500',
    '/best-budget-gaming-mouse-and-keyboard',
    '/best-portable-chargers-for-travel',
    '/best-smartwatches-under-350',
    '/best-mini-gadgets-under-30',
    '/best-e-readers-2026',
    '/best-streaming-devices-2026',
    '/best-ps5-accessories-2026',
    '/best-budget-robot-vacuums-under-300',
    '/best-mid-range-robot-vacuums-2026',
    '/best-mesh-wifi-systems-2026',
    '/best-podcast-microphones-2026',
    '/tech-gift-guide',
    '/iphone-18-pro-max',
    '/roborock-vs-roomba-2026',
    '/best-foldable-phones-2026',
    '/best-macbooks-2026',
    '/best-graphics-cards-2026',
    '/best-gaming-consoles-2026',
    '/best-phones-2026',
    '/best-noise-cancelling-headphones-2026',
    '/iphone-duo-cases',
  ];

  const productPages = [
    '/roborock-qrevo-edge-3-pro',
    '/ipad-pro-13-m5',
    '/whoop-5-mg-screenless',
    '/starlink-mini-kit',
    '/selore-usb-c-dual-hdmi-dock',
    '/macbook-pro-16-proled-m5-max',
    '/macbook-air-13-m5-midnight',
    '/macbook-pro-16-m5-pro',
    '/sensibo-sky',
    '/flashforge-creator-5',
    '/hisense-75-u6-pro',
    '/surface-laptop-13',
    '/msi-aegis-r2',
    '/samsung-odyssey-g93sc',
    '/samsung-galaxy-s26-ultra',
    '/roborock-saros-z70-article',
    '/samsung-65-s85h-oled-article',
    '/macbook-neo-13-article',
    '/anker-maggo-power-bank',
    '/apple-airtag',
    '/keysmart-smartcard-tracker',
    '/led-keychain-light',
    '/magnetic-phone-stand-wallet',
    '/mini-electric-air-duster',
    '/mini-gadgets',
    '/mini-gan-charger-65w',
    '/mini-ssd-enclosure',
    '/olight-imini-2-flashlight',
    '/phone-cooler-ice-card',
    '/portable-phone-tripod',
    '/ugreen-nexode-mini-30w',
    '/ultra-mini-webcam',
    '/ultra-slim-magnetic-power-bank',
    '/usb-c-cable-organizer',
    '/usb-c-power-meter',
    '/ytt-touchscreen-cleaner',
    '/macbook-neo-vs-air-m5',
    '/samsung-990-pro-vs-9100-pro',
  ];

  const allPages = [...staticPages, ...buyingGuides, ...productPages, ...articlePages];

  return allPages.map((path) => ({
    url: `${baseUrl}${path}`,
    lastModified: PAGE_DATES[path] ?? SITE_UPDATED,
    priority: path === '' ? 1.0 : buyingGuides.includes(path) ? 0.9 : path.includes('article') ? 0.7 : 0.8,
  }));
}
