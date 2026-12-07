import { getAmazonItem } from "./catalog";

/**
 * Which Amazon product photo stands in for a guide or article card that links to
 * one of our own pages. Each entry is the product the card (or the anchored section)
 * is about; guides without an anchor use their top pick. Routes not listed, or whose
 * product has no own listing, keep their illustration.
 */
export const ROUTE_ASIN: Record<string, string> = {
  "/best-amazon-deals-this-week": "B0G4XRP464",
  "/best-budget-robot-vacuums-under-300": "B0F3337BV7",
  "/best-cheap-tablets-under-150": "B0CVDN4QS6",
  "/best-gaming-consoles-2026": "B0FTMY4YZ2",
  "/best-gaming-consoles-2026#playstation-5-pro": "B0FTMY4YZ2",
  "/best-gaming-consoles-2026#xbox-series-x-digital": "B0DCD9LGHY",
  "/best-graphics-cards-2026": "B0DS6WTXGP",
  "/best-graphics-cards-2026#rtx-5090": "B0DS2X13PH",
  "/best-laptops-developers-2026": "B0FWD623D1",
  "/best-macbooks-2026": "B0GR19X8DC",
  "/best-macbooks-2026#macbook-air-13-m5": "B0GR19X8DC",
  "/best-macbooks-2026#macbook-pro-14-m5": "B0FWD623D1",
  "/best-macbooks-2026#macbook-pro-16-m5-max": "B0GR1F53WV",
  "/best-macbooks-2026#macbook-pro-proled-xdr": "B0HPM6QTTM",
  "/best-mini-gadgets-under-30": "B0DPKRC84P",
  "/best-noise-cancelling-headphones-2026": "B0F3PT1VBL",
  "/best-noise-cancelling-headphones-2026#sony-wh-1000xm6": "B0F3PT1VBL",
  "/best-phones-2026": "B0G4SWDH8P",
  "/best-phones-2026#galaxy-s26-ultra": "B0G4SWDH8P",
  "/best-phones-2026#iphone-17-vs-galaxy-s26-ultra": "B0G4SWDH8P",
  "/best-portable-chargers-for-travel": "B0CXDQXC3Q",
  "/best-ps5-accessories-2026": "B0C47ZX1WB",
  "/best-ps5-accessories-2026#cooling-station": "B0CXSWDHM6",
  "/best-ps5-accessories-2026#racing-wheel": "B00Z0UWWYC",
  "/best-smartwatches-under-350": "B0FQFW7M9H",
  "/black-friday-gaming-pc": "B0H4X2M3NY",
  "/iphone-18-pro-max": "B0HJHXTRFQ",
  "/samsung-9100-pro-2tb-article": "B0DX2DPJZ5",
  "/macbook-neo-13-article": "B0GR6BVYS5",
  "/hisense-75-u6-pro": "B0GT4Q3LCV",
  "/msi-aegis-r2": "B0GLLCT2H9",
  "/flashforge-creator-5": "B0GST9NRL4",
  "/samsung-odyssey-g93sc": "B0CDQMQQS2",
  "/samsung-galaxy-s26-ultra": "B0G4SX9GDX",
  "/black-friday-robot-vacuums": "B0GXF7ZQPY",
  "/black-friday-smartwatches": "B0HJB1CGR3",
  "/genz-semi-automatic-slingshot-article": "B0HB4HCB8L",
  "/iphone-duo-cases": "B0HDST6F85",
  "/roborock-saros-z70-article": "B0DSLBZV3F",
  "/roborock-vs-roomba-2026": "B0GGRSMXKN",
  "/samsung-65-s85h-oled-article": "B0GQ6YWP33",
  "/samsung-990-pro-4tb-article": "B0CHGT1KFJ",
  "/ytt-touchscreen-cleaner": "B07MB8P28S",
  "/outlet-extender-stick": "B0H3P79YX2",
  "/ultra-slim-magnetic-power-bank": "B0F6NFHB31",
  "/apple-airtag": "B0GJTFXNRX",
  "/usb-c-power-meter": "B07MGQZHGM",
  "/mini-gan-charger-65w": "B091BGMKYS",
  "/phone-cooler-ice-card": "B0F4D7M75J",
  "/ultra-mini-webcam": "B0D9W7J9SK",
  "/anker-maggo-power-bank": "B0CFDQ9QH5",
  "/keysmart-smartcard-tracker": "B0G7NB2MH9",
  "/olight-imini-2-flashlight": "B0C54ZH8WW",
  "/ugreen-nexode-mini-30w": "B0CBJQMC9H",
  "/starlink-mini-kit": "B0DH3PLZ6N",
  "/selore-usb-c-dual-hdmi-dock": "B0BTD871Y3",
  "/macbook-pro-16-proled-xdr-m5-pro": "B0HPM9B9Q4",
  "/macbook-pro-16-m5-pro": "B0GR1DS3YP",
  "/macbook-air-13-m5-midnight": "B0GR1JTFP8",
  "/macbook-pro-16-proled-m5-max": "B0HPMGM3QW",
  "/surface-laptop-13": "B0GWFK9PTD",
  "/sensibo-sky": "B07MTGD3D9",
  "/ipad-pro-13-m5": "B0FWD1MS82",
  "/whoop-5-mg-screenless": "B0DY2SWV16",
  "/roborock-qrevo-edge-3-pro": "B0H1WCKGPX",
  "/hp-67-black-tri-color-ink": "B08412HXK9",
  "/macbook-neo-vs-air-m5": "B0GR6BVYS5",
  "/samsung-990-pro-vs-9100-pro": "B0DX2DPJZ5",
  "/tech-trends-2026/6g-networks-begin-global-rollout": "B0G4SWDH8P",
  "/best-mesh-wifi-systems-2026": "B08ZK2BHP2",
  "/best-mid-range-robot-vacuums-2026": "B0GGRSMXKN",
  "/best-podcast-microphones-2026": "B0C2G4PGYS",
  "/led-keychain-light": "B0B74V4861",
  "/magnetic-phone-stand-wallet": "B0DJNFRXVH",
  "/mini-electric-air-duster": "B0FH6PT5GC",
  "/mini-ssd-enclosure": "B0DRX4X7VD",
  "/portable-phone-tripod": "B01MRUMUVZ",
  "/usb-c-cable-organizer": "B0GGQM4V1G",
  "/best-gaming-consoles-2026#ps5-ghost-of-yotei-bundle": "B0FP6H8BRZ",
  "/best-gaming-consoles-2026#playstation-5": "B0FRGMYJMG",
  "/best-foldable-phones-2026#older-models": "B0DK2GD38Y",
  "/best-graphics-cards-2026#intel-arc-b580": "B0DW9GXBGD",
  "/black-friday-gaming-pc#case": "B0DQPSPPSZ",
  "/smart-home-security-systems-article": "B08HSTJPM5",
};


/** Amazon photo URLs for card links, keyed by the link. Only fresh photos are returned. */
export async function photosForRoutes(routes: string[]): Promise<Record<string, string>> {
  const unique = [...new Set(routes)].filter((route) => ROUTE_ASIN[route]);
  const entries = await Promise.all(
    unique.map(async (route) => [route, (await getAmazonItem(ROUTE_ASIN[route]))?.image?.url ?? null] as const),
  );
  return Object.fromEntries(entries.filter((entry): entry is readonly [string, string] => Boolean(entry[1])));
}

/** Every route that has a card photo. */
export const PHOTO_ROUTES = Object.keys(ROUTE_ASIN);
