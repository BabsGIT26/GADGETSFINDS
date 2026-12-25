import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/ytt-touchscreen-cleaner";
const ASIN = "B07MB8P28S";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "YTT Touchscreen Cleaner Spray: How to Use It",
    description: "YTT touchscreen cleaner: a pocket spray with a built-in microfiber cloth for phone, tablet, laptop and car screens. Who it suits, safe cleaning tips, limits.",
    kind: "cleaner",
    cardTitle: "YTT Touchscreen Cleaner Spray and Cloth",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/cleaner.svg",
  "category": "Screen Care",
  "name": "YTT Touchscreen Cleaner Spray and Cloth",
  "headings": {
    "whoFor": "Who ends up using one",
    "goodFit": "Fits you if you",
    "skipIf": "Not worth it if you",
    "specs": "What the listing says",
    "details": "Cleaning advice and the spray-on-screen problem",
    "strengths": "The case for it",
    "drawbacks": "The case against",
    "alternatives": "Pair it with",
    "tips": "Using it properly"
  },
  "intro": "The YTT touchscreen cleaner is a lipstick-sized bottle. One end is a fine-mist spray, the other is a microfiber pad built into the body. It's sold for phones, tablets, laptops and car touchscreens, and it's meant to live in a bag or a door pocket.",
  "short": "It's a convenience product, and I'd treat it as one. A damp microfiber cloth does most of what this does, and Apple says that outright. What you're paying for is not having to carry both bits separately. Fine for a car console. Overkill if you already own a decent cloth.",
  "whoFor": "Mostly people who keep losing the loose cloth. Drivers who want something in the console for a fingerprinted infotainment screen. Parents dealing with a sticky tablet. Anyone who wants a clean phone before a video call. It won't make sense for you if you clean a big TV or monitor, because the pad is tiny.",
  "goodFit": [
    "Keep a screen cleaner in a car, bag or desk",
    "Want the liquid and the cloth to stay together",
    "Have a phone, tablet or car display to wipe, not a TV",
    "Don't want to think about it"
  ],
  "skipIf": [
    "Already own a decent microfiber cloth and a spray bottle of water",
    "Have a large TV or desktop monitor",
    "Want to know exactly what's in the spray",
    "Need to disinfect, not just wipe off fingerprints"
  ],
  "specs": [
    [
      "Format",
      "Two-in-one: fine mist spray plus built-in microfiber pad"
    ],
    [
      "Size",
      "Pocket size, described as lipstick-sized on a related YTT listing"
    ],
    [
      "Listed uses",
      "Phones, tablets, laptops, monitors, TVs and car touchscreens"
    ],
    [
      "Warranty",
      "2 years (seller's claim)"
    ],
    [
      "Volume",
      "Not stated on the listing"
    ],
    [
      "Ingredients",
      "Not stated on the listing"
    ]
  ],
  "specsNote": "From the YTT listing. There's no official YTT product page I could find, and the listing gives no volume or ingredient list, so check the bottle. One listing field reports a weight of 1.65 pounds, which can't be right for a pocket spray, so I've ignored it.",
  "details": [
    "There's one thing on the listing I'd push back on: the instructions say to apply a small amount of mist to the screen, then wipe. Apple's support page says the opposite: don't spray cleaners directly onto the item, don't use aerosol sprays, and use only a soft lint-free cloth. Whatever you own, the safer habit is a light mist onto the pad first. That also stops liquid running into speaker grilles and the edges of a laptop display.",
    "Most of what's on a phone screen is skin oil. A slightly damp microfiber lifts it better than a dry one, which mostly smears it around. Light pressure, straight lines, then buff dry. Kitchen roll and tissues leave lint and can scratch coatings.",
    "Apple's page also allows 70 percent isopropyl alcohol wipes on hard surfaces, including displays. So a spray like this isn't solving a problem a damp cloth couldn't. What it does solve is convenience and the lost cloth. The listing says it won't damage screen coatings, but it doesn't name the ingredients, so I can't tell you why that would be true. For a car screen, I'd follow the car's manual first."
  ],
  "strengths": [
    [
      "It stays together",
      "Spray and cloth in one object, which is the main selling point."
    ],
    [
      "Fits a console or a jacket pocket",
      "Small enough that you'll actually leave it somewhere."
    ],
    [
      "Nothing to run out of separately",
      "One bottle, one pad, one thing to remember."
    ]
  ],
  "drawbacks": [
    [
      "No ingredients or volume published",
      "I can't tell you what's in the spray, and neither can the listing."
    ],
    [
      "Tiny pad",
      "Wiping a big screen means lots of passes."
    ],
    [
      "Instructions say spray the screen",
      "That's not what Apple recommends."
    ],
    [
      "The pad can't be swapped",
      "Once it's loaded with oil, you replace the whole bottle."
    ],
    [
      "Not a disinfectant",
      "It cleans fingerprints. Nothing more is claimed."
    ]
  ],
  "alternatives": [
    {
      "href": "/mini-electric-air-duster",
      "name": "Fanttik B10 Pro Max air duster",
      "text": "blow loose dust off the screen and out of the keyboard first so you're not dragging grit around under the cloth."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "other small things that live in a bag."
    },
    {
      "href": "/usb-c-cable-organizer",
      "name": "UGREEN magnetic cable clips",
      "text": "if the desk's a mess too."
    },
    {
      "href": "/best-cheap-tablets-under-150",
      "name": "Best cheap tablets under $150",
      "text": "cheap tablets collect fingerprints. This is the sort of thing you'd use on one."
    }
  ],
  "tips": [
    "Mist the pad, not the screen.",
    "Turn the display off. Fingerprints show up on black glass.",
    "The pad is part of the bottle, so once it's grubby you're wiping with a dirty pad. Replace the whole thing then."
  ],
  "faq": [
    {
      "q": "Is it OK for an iPhone screen?",
      "a": "The listing says so, but I'd still follow Apple's rule: soft lint-free cloth, nothing sprayed directly on the device."
    },
    {
      "q": "Can I use it on a car touchscreen?",
      "a": "The listing mentions car displays. Mist the pad, wipe lightly, and check the car manual if the screen has a special coating."
    },
    {
      "q": "What's actually in it?",
      "a": "The listing doesn't say. Look at the bottle."
    },
    {
      "q": "Do I even need it?",
      "a": "If you've got a microfiber cloth, probably not. It's a convenience buy."
    }
  ],
  "sources": [
    {
      "label": "Apple Support: How to clean your Apple products",
      "url": "https://support.apple.com/en-us/103258"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
