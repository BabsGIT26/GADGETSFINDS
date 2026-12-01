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
    '/tech-trends-2026',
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
    '/best-amazon-deals-this-week',
    '/best-ps5-accessories-2026',
    '/best-budget-robot-vacuums-under-300',
    '/best-mid-range-robot-vacuums-2026',
    '/best-mesh-wifi-systems-2026',
    '/best-podcast-microphones-2026',
    '/black-friday-robot-vacuums',
    '/black-friday-robot-vacuums/roborock-qrevo-2-pro-black',
    '/black-friday-robot-vacuums/roborock-qrevo-2-pro-white',
    '/black-friday-robot-vacuums/roborock-qrevo-curv-2-flow',
    '/black-friday-robot-vacuums/eufy-c10',
    '/black-friday-robot-vacuums/ecovacs-t90-pro-omni',
    '/black-friday-robot-vacuums/roborock-q7-m5-plus',
    '/black-friday-robot-vacuums/shark-ai-ultra',
    '/black-friday-robot-vacuums/ilife-a30s',
    '/black-friday-robot-vacuums/eufy-l60',
    '/black-friday-robot-vacuums/lefant-m210-pro',
    '/black-friday-smartwatches',
    '/black-friday-gaming-pc',
    '/cyber-monday-deals',
    '/iphone-18-pro-max',
    '/black-friday-smartwatches/apple-watch-se-3-40mm',
    '/black-friday-smartwatches/apple-watch-series-12-42mm',
    '/black-friday-smartwatches/apple-watch-series-12-cellular-46mm',
    '/black-friday-smartwatches/garmin-venu-4',
    '/black-friday-smartwatches/garmin-instinct-3-amoled',
    '/black-friday-smartwatches/whoop-5-peak',
    '/black-friday-smartwatches/carbinox-edge',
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
    '/hp-67-black-tri-color-ink',
    '/starlink-mini-kit',
    '/selore-usb-c-dual-hdmi-dock',
    '/macbook-pro-16-proled-xdr-m5-pro',
    '/roborock-saros-z70-article',
    '/samsung-65-s85h-oled-article',
    '/samsung-990-pro-4tb-article',
    '/samsung-9100-pro-2tb-article',
    '/macbook-neo-13-article',
    '/amazon-outlet-guide',
    '/outlet-extender-stick',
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
    changeFrequency: path === '' || path === '/best-amazon-deals-this-week' ? 'daily' : 'weekly',
    priority: path === '' ? 1.0 : buyingGuides.includes(path) ? 0.9 : path.includes('article') ? 0.7 : 0.8,
  }));
}
