/** @type {import('next').NextConfig} */
const nextConfig = {
  productionBrowserSourceMaps: false,
  distDir: process.env.DIST_DIR || '.next',

  typescript: {
      ignoreBuildErrors: false,
    },

  eslint: {
    ignoreDuringBuilds: true,
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pexels.com',
      },
      {
        protocol: 'https',
        hostname: 'images.pixabay.com',
      },
      {
        protocol: 'https',
        hostname: 'img.rocket.new',
      },
      {
        // Amazon Creators API product photos (hotlinked, rendered unoptimized).
        protocol: 'https',
        hostname: 'm.media-amazon.com',
      },
      {
        protocol: 'https',
        hostname: 'cdn.idealo.com',
      },
      {
        // Apple Newsroom press photo (homepage Vision Pro card), rendered unoptimized.
        protocol: 'https',
        hostname: 'www.apple.com',
      },
    ],
  },

      async redirects() {
  return [
    {
      source: '/:path*',
      has: [{ type: 'host', value: 'gadgets-finds.com' }],
      destination: 'https://www.gadgets-finds.com/:path*',
      permanent: true,
    },
    {
      source: '/contact',
      destination: '/contact-us',
      permanent: true,
    },
    {
      source: '/terms',
      destination: '/terms-of-service',
      permanent: true,
    },
    {
      source: '/careers',
      destination: '/about-us',
      permanent: true,
    },
    { source: '/homepage', destination: '/', statusCode: 301 },
    {
      source: '/early-black-friday-deals',
      destination: '/',
      permanent: true,
    },
    {
      // Old October Prime Day page; send visitors to the evergreen deals page.
      source: '/october-deals',
      destination: '/tech-gift-guide',
      statusCode: 301,
    },
    // Slug cleanup for the product articles: drop "-article". Next.js keeps the query string
    // (utm_*, twclid, etc.) when a redirect destination has none, so paid-ad URLs keep tracking.
    { source: '/sensibo-sky-article', destination: '/sensibo-sky', statusCode: 301 },
    { source: '/flashforge-creator-5-article', destination: '/flashforge-creator-5', statusCode: 301 },
    { source: '/hisense-75-u6-pro-article', destination: '/hisense-75-u6-pro', statusCode: 301 },
    { source: '/surface-laptop-13-article', destination: '/surface-laptop-13', statusCode: 301 },
    { source: '/msi-aegis-r2-article', destination: '/msi-aegis-r2', statusCode: 301 },
    { source: '/samsung-odyssey-g93sc-article', destination: '/samsung-odyssey-g93sc', statusCode: 301 },
    { source: '/samsung-galaxy-s26-ultra-article', destination: '/samsung-galaxy-s26-ultra', statusCode: 301 },
    // Stage 3: thin single-product pages merged into roundups (anchor = section).
    { source: '/macbook-pro-m4-article', destination: '/best-macbooks-2026#macbook-pro-14-m5', statusCode: 301 },
    { source: '/macbook-air-m5-13-article', destination: '/best-macbooks-2026#macbook-air-13-m5', statusCode: 301 },
    { source: '/macbook-pro-m5-max-article', destination: '/best-macbooks-2026#macbook-pro-16-m5-max', statusCode: 301 },
    { source: '/apple-macbook-pro-oled-proled-xdr', destination: '/best-macbooks-2026#macbook-pro-proled-xdr', statusCode: 301 },
    { source: '/nvidia-rtx-50-series-lowest-prices', destination: '/best-graphics-cards-2026', statusCode: 301 },
    { source: '/nvidia-rtx-50-series-lowest-prices-amazon', destination: '/best-graphics-cards-2026', statusCode: 301 },
    { source: '/nvidia-rtx-5090-ti-article', destination: '/best-graphics-cards-2026#rtx-5090-ti', statusCode: 301 },
    { source: '/intel-arc-b-series-article', destination: '/best-graphics-cards-2026#intel-arc-b580', statusCode: 301 },
    { source: '/playstation-5-article', destination: '/best-gaming-consoles-2026#playstation-5', statusCode: 301 },
    { source: '/playstation-5-pro-article', destination: '/best-gaming-consoles-2026#playstation-5-pro', statusCode: 301 },
    { source: '/playstation-5-digital-renewed-article', destination: '/best-gaming-consoles-2026#playstation-5', statusCode: 301 },
    { source: '/xbox-series-x-digital-article', destination: '/best-gaming-consoles-2026#xbox-series-x-digital', statusCode: 301 },
    { source: '/ghost-of-yotei-complete-edition', destination: '/best-gaming-consoles-2026#ps5-ghost-of-yotei-bundle', statusCode: 301 },
    { source: '/playstation-5-dualsense-article', destination: '/best-ps5-accessories-2026#dualsense', statusCode: 301 },
    { source: '/ps5-cooling-station-article', destination: '/best-ps5-accessories-2026#cooling-station', statusCode: 301 },
    { source: '/logitech-g29-driving-force-article', destination: '/best-ps5-accessories-2026#racing-wheel', statusCode: 301 },
    { source: '/iphone-17-vs-galaxy-s26-ultra', destination: '/best-phones-2026#iphone-17-vs-galaxy-s26-ultra', statusCode: 301 },
    { source: '/i-phone-16-pro-vs-samsung-comparison-article', destination: '/best-phones-2026#iphone-17-vs-galaxy-s26-ultra', statusCode: 301 },
    { source: '/samsung-galaxy-z-fold-6-article', destination: '/best-foldable-phones-2026#older-models', statusCode: 301 },
    { source: '/sony-wh-2000xm6-review-article', destination: '/best-noise-cancelling-headphones-2026#sony-wh-1000xm6', statusCode: 301 },
    { source: '/article-detail-page', destination: '/', statusCode: 301 },
    { source: '/cyber-monday-deals', destination: '/tech-gift-guide', statusCode: 301 },
    { source: '/black-friday-50-off', destination: '/tech-gift-guide', statusCode: 301 },
    // Restored or retired news URLs still earning Search Console impressions.
    { source: '/live-news-feed', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/ai-productivity-tools-2026-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/ces-2026-hub', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/apple-vision-pro-article', destination: '/apple-vision-pro-2-article', statusCode: 301 },
    { source: '/tesla-robotaxi-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/sony-playstation-6-article', destination: '/best-gaming-consoles-2026', statusCode: 301 },
    { source: '/nvidia-rtx-6090-ti-live-news-article', destination: '/best-graphics-cards-2026', statusCode: 301 },
    { source: '/openai-gpt-5-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/google-gemini-3-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/apple-m4-chip-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/meta-quest-4-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/microsoft-azure-quantum-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/ibm-quantum-processor-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/quantum-computing-ibm-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/spacex-starlink-gen-3-article', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/tech-trends-2026/neural-interface-technology-enters-consumer-market', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/tech-trends-2026/ai-powered-personal-health-assistants-go-mainstream', destination: '/tech-trends-2026', statusCode: 301 },
    { source: '/tech-trends-2026/quantum-computing-reaches-commercial-viability', destination: '/tech-trends-2026', statusCode: 301 },
    // Dec 2026 cleanup: thin, seasonal and overlapping pages removed or merged into fuller guides.
    { source: '/black-friday-robot-vacuums/eufy-c10', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/eufy-l60', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/ilife-a30s', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/lefant-m210-pro', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/shark-ai-ultra', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/roborock-q7-m5-plus', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/ecovacs-t90-pro-omni', destination: '/best-mid-range-robot-vacuums-2026', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/roborock-qrevo-2-pro-black', destination: '/best-mid-range-robot-vacuums-2026', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/roborock-qrevo-2-pro-white', destination: '/best-mid-range-robot-vacuums-2026', statusCode: 301 },
    { source: '/black-friday-robot-vacuums/roborock-qrevo-curv-2-flow', destination: '/best-mid-range-robot-vacuums-2026', statusCode: 301 },
    { source: '/black-friday-smartwatches/apple-watch-se-3-40mm', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-smartwatches/apple-watch-series-12-42mm', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-smartwatches/apple-watch-series-12-cellular-46mm', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-smartwatches/carbinox-edge', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-smartwatches/garmin-instinct-3-amoled', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-smartwatches/garmin-venu-4', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-smartwatches/whoop-5-peak', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-robot-vacuums', destination: '/best-budget-robot-vacuums-under-300', statusCode: 301 },
    { source: '/black-friday-smartwatches', destination: '/best-smartwatches-under-350', statusCode: 301 },
    { source: '/black-friday-gaming-pc', destination: '/best-graphics-cards-2026', statusCode: 301 },
    { source: '/amazon-outlet-guide', destination: '/tech-gift-guide', statusCode: 301 },
    { source: '/hp-67-black-tri-color-ink', destination: '/', statusCode: 301 },
    { source: '/samsung-990-pro-4tb-article', destination: '/mini-ssd-enclosure', statusCode: 301 },
    { source: '/samsung-9100-pro-2tb-article', destination: '/mini-ssd-enclosure', statusCode: 301 },
    { source: '/macbook-pro-16-proled-xdr-m5-pro', destination: '/best-macbooks-2026#macbook-pro-proled-xdr', statusCode: 301 },
    { source: '/best-amazon-deals-this-week', destination: '/tech-gift-guide', statusCode: 301 },
    // Dec 25 2026 SEO cleanup: pages with no AliExpress product merged into the closest active guide.
    { source: '/anker-maggo-power-bank', destination: '/ultra-slim-magnetic-power-bank', statusCode: 301 },
    { source: '/ipad-pro-13-m5', destination: '/best-cheap-tablets-under-150', statusCode: 301 },
    { source: '/iphone-18-pro-max', destination: '/best-phones-2026', statusCode: 301 },
    { source: '/iphone-duo-cases', destination: '/best-phones-2026', statusCode: 301 },
    { source: '/samsung-990-pro-vs-9100-pro', destination: '/mini-ssd-enclosure', statusCode: 301 },
    { source: '/mini-gan-charger-65w', destination: '/ugreen-nexode-mini-30w', statusCode: 301 },
  ];
},
};
export default nextConfig;
