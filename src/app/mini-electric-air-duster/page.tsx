import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/mini-electric-air-duster";
const ASIN = "B0FH6PT5GC";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "Fanttik B10 Pro Max Electric Air Duster",
    description: "Fanttik B10 Pro Max: a cordless air duster with a 130,000 RPM motor, six speeds, a light and a power-bank port. Who it suits, specs, drawbacks and tips.",
    kind: "gadget",
    ogImage: "https://www.gadgets-finds.com/og/card/mini-electric-air-duster",
    cardTitle: "Fanttik B10 Pro Max Electric Air Duster",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/gadget.svg",
  "category": "Desk",
  "name": "Fanttik B10 Pro Max Electric Air Duster",
  "headings": {
    "whoFor": "Who benefits",
    "goodFit": "Likely a good buy if you",
    "skipIf": "Likely not worth it if you",
    "specs": "What Fanttik states",
    "details": "Quirks from the maker's FAQ",
    "strengths": "What I'd like about it",
    "drawbacks": "The catches",
    "alternatives": "What to pair it with",
    "tips": "Using it without wrecking anything"
  },
  "intro": "Fanttik's B10 Pro Max is a cordless electric duster. Think of a small jet-engine fan in a palm-sized body: a brushless motor that Fanttik rates up to 130,000 RPM, six speed levels, an LED light, and a couple of brushes and nozzles. It's meant to replace the cans of compressed air you keep buying for keyboards and PC cases.",
  "short": "If you buy canned air more than a couple of times a year, this is worth it. It never runs cold or sprays propellant, it keeps going until the battery's out, and you can pick the speed. It's loud, and it blows dust around rather than collecting it. If you dust once a year, a can is fine.",
  "whoFor": "PC builders who blow out case fans every few months. Camera owners who want dust off a bag. Anyone who has a car with vent slats and a pile of crumbs. Fanttik also sells it as a small inflator for air beds and pool rings, which I'd treat as a bonus, not the reason to buy. It won't suck up dust, and you'll want to use it near a window.",
  "goodFit": [
    "Buy canned air regularly",
    "Clean a PC, keyboard, console or car interior",
    "Want steady airflow without can chill"
  ],
  "skipIf": [
    "Want something that collects dust rather than moves it",
    "Work in a quiet shared office",
    "Clean once or twice a year",
    "Need to inflate big mattresses regularly"
  ],
  "specs": [
    [
      "Motor",
      "Brushless, up to 130,000 RPM"
    ],
    [
      "Air speed",
      "Up to 65 m/s"
    ],
    [
      "Speeds",
      "6 levels, plus a Max mode held with a button"
    ],
    [
      "Battery",
      "Two 4,000mAh cells, 28.8Wh total"
    ],
    [
      "Runtime",
      "Up to 210 minutes on gear 1"
    ],
    [
      "Charging",
      "10W USB-C, about 3.5 hours"
    ],
    [
      "Power bank use",
      "Up to 15W out. The blower can't run while charging or acting as a power bank"
    ],
    [
      "Size",
      "5.6 × 3.0 × 1.6 in"
    ],
    [
      "In the box",
      "4 nozzles, 2 brushes (soft and stiff), USB-C cable, plus extras per listing"
    ]
  ],
  "specsNote": "From Fanttik's own B10 Pro Max page and its FAQ. Runtime and air speed are the maker's figures. The weight (about 327 g) isn't on Fanttik's page. It comes from the retail listing.",
  "strengths": [
    [
      "Steady, adjustable airflow",
      "Six levels, and the Max button for stubborn stuff."
    ],
    [
      "Light and screen",
      "An LED lamp and a small readout for the speed gear."
    ],
    [
      "Reusable",
      "No cans, no propellant."
    ],
    [
      "Useful extras",
      "Two brushes for loosening dust, and 15W backup power."
    ]
  ],
  "drawbacks": [
    [
      "Loud",
      "I'd expect it to be loud at the top settings, since it's a high-RPM fan."
    ],
    [
      "Blows rather than collects",
      "Do the job near a window."
    ],
    [
      "Slow to charge",
      "10W in, 3.5 hours."
    ],
    [
      "Can't work while charging",
      "Plugged in, it won't blow at all."
    ],
    [
      "Gauge only works on gear 1",
      "Fanttik confirms it."
    ]
  ],
  "alternatives": [
    {
      "href": "/ytt-touchscreen-cleaner",
      "name": "YTT touchscreen cleaner spray",
      "text": "blow the grit off first, then wipe the fingerprints."
    },
    {
      "href": "/usb-c-cable-organizer",
      "name": "UGREEN magnetic cable clips",
      "text": "clean the desk, then stop the cables falling behind it again."
    },
    {
      "href": "/best-ps5-accessories-2026",
      "name": "Best PS5 accessories",
      "text": "consoles gather dust in their vents too."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "a cheaper pile of small tools."
    }
  ],
  "tips": [
    "Hold fans still while you blow them.",
    "Start on gear 1 for keyboards and cameras. Step up only if needed.",
    "Power electronics off first, and unplug.",
    "Open a window, or take the PC outside.",
    "Don't leave the battery flat for months."
  ],
  "faq": [
    {
      "q": "Can I use it while it's charging?",
      "a": "No. Fanttik's FAQ says the blower cannot run while charging or acting as a power bank."
    },
    {
      "q": "Does it replace canned air completely?",
      "a": "For keyboards, PC cases and car vents, mostly yes. Cans still reach tiny gaps with a straw."
    },
    {
      "q": "Why doesn't the battery gauge show on higher gears?",
      "a": "Fanttik says it's a software limit. The reading shows on gear 1."
    }
  ],
  "sources": [
    {
      "label": "Fanttik: B10 Pro Max electric air duster",
      "url": "https://fanttik.com/products/fanttik-b10-pro-max-electric-air-duster"
    }
  ],
  "details": [
    "Fanttik's FAQ has a few things the headline spec sheet skips. The blower can't run while it's charging, or while it's acting as a power bank. The battery gauge only shows a number on gear 1, since the readout is an estimate of discharge rate. And the vents on the body are there for cooling, so a little air escaping around a nozzle is not a seal failure.",
    "Runtime is quoted at the lowest gear. 210 minutes sounds like a lot, but nobody blows out a PC at gear 1. Fanttik gives no runtime at higher speeds, so for a big job I'd plan on stopping to recharge. And charging at 10W takes about 3.5 hours.",
    "The difference from a can is steadiness. A can loses pressure and goes cold in a long burst. A motor doesn't. On the other hand, a can is silent until you press it and gets into very narrow gaps with its straw. For a GPU heatsink, a can with a straw might still win."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
