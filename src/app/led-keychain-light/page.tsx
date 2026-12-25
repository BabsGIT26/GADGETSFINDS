import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/led-keychain-light";
const ASIN = "B0B74V4861";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "RovyVon Aurora A8 Keychain Light Guide",
    description: "RovyVon Aurora A8 4th gen: a 650-lumen USB-C keychain flashlight with coloured sidelights and a pocket clip. Who it suits, key specs, drawbacks and tips.",
    kind: "flashlight",
    ogImage: "https://www.gadgets-finds.com/og/card/led-keychain-light",
    cardTitle: "RovyVon Aurora A8 Keychain Flashlight (4th gen)",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/flashlight.svg",
  "category": "EDC",
  "name": "RovyVon Aurora A8 Keychain Flashlight (4th gen)",
  "headings": {
    "whoFor": "Who carries one",
    "goodFit": "Sold on it if you",
    "skipIf": "Hold off if you",
    "specs": "What RovyVon lists",
    "details": "Output, variants and the lockout",
    "strengths": "What stands out",
    "drawbacks": "What doesn't",
    "alternatives": "Other pocket lights and add-ons",
    "tips": "Getting the most out of it"
  },
  "intro": "RovyVon's Aurora A8 (fourth generation) is a 60.5 mm, 17.6 g keychain light with a 650-lumen front LED and a second set of LEDs along the side. On the version linked here that's UV, red and a white sidelight. It charges over USB-C and ships with magnetic clip and tail accessories.",
  "short": "It's two lights in one: a strong front beam for when you need to see, and sidelights for the odd jobs. The 650-lumen number is a short burst, as on every light this size. Buy it if you want UV and red on a key ring. If you just want a light you'll never think about, the OLIGHT imini 2 is easier to live with.",
  "whoFor": "Campers, dog walkers, mechanics, and anyone who gets curious about what UV shows up. Red is the better night-vision choice on a trail or in a car. UV is for pet stains, banknote security marks and fluorescent dye. It's all in your pocket. It's fiddly if you hate learning button sequences.",
  "goodFit": [
    "Want real brightness on a key ring",
    "Actually have a use for red or UV light",
    "Like USB-C charging",
    "Need a magnet to hang the light on a hood or toolbox"
  ],
  "skipIf": [
    "Want full brightness for more than a minute or two",
    "Want a simple one-mode light",
    "Want an aluminium body. It's polycarbonate"
  ],
  "specs": [
    [
      "Front LED",
      "6500K cool white, up to 650 lumens (4000K high-CRI option is 420 lumens)"
    ],
    [
      "Front levels",
      "Moon, Low, Medium, High, plus momentary-on"
    ],
    [
      "Sidelights",
      "Vary by version. Linked listing: UV (365 nm), red, and white"
    ],
    [
      "Battery",
      "330mAh built-in, USB-C, cable not included"
    ],
    [
      "Runtime",
      "Up to 72 hours on Moon mode (RovyVon)"
    ],
    [
      "Charge time",
      "About 60 minutes (seller's listing)"
    ],
    [
      "Size and weight",
      "60.5 × 15.6 mm, about 17.6 g"
    ],
    [
      "Materials",
      "Polycarbonate body, stainless-steel bezel, metal switch"
    ],
    [
      "Rating",
      "IPX6 and 1.5 m impact. Not for immersion"
    ],
    [
      "Controls",
      "One button, electronic lockout (5 quick clicks)"
    ]
  ],
  "specsNote": "From RovyVon's Aurora A8 G4 page and the seller's listing. Output and runtime are RovyVon's figures and vary with the sidelight configuration. I couldn't find independent runtime tests.",
  "strengths": [
    [
      "Properly bright",
      "650 lumens in a 17.6 g body."
    ],
    [
      "Real sidelights",
      "Red keeps your eyes dark-adapted. UV shows marks."
    ],
    [
      "Lockout",
      "Five clicks, and it stays off in a pocket."
    ],
    [
      "Metal switch and stainless bezel",
      "The parts you press and the edge that takes knocks aren't plastic."
    ]
  ],
  "drawbacks": [
    [
      "Short turbo",
      "It steps down fast."
    ],
    [
      "Button patterns",
      "Front and sidelights share one button."
    ],
    [
      "Plastic body",
      "Polycarbonate scratches more than aluminium."
    ],
    [
      "Variant confusion",
      "Sidelight layouts differ per listing."
    ],
    [
      "No cable included",
      "Per the seller's listing."
    ],
    [
      "Runtime claim is the maker's",
      "72 hours is the lowest setting only."
    ]
  ],
  "alternatives": [
    {
      "href": "/olight-imini-2-flashlight",
      "name": "OLIGHT imini 2",
      "text": "simpler, smaller and dimmer: 50 lumens, no buttons, pull it from its cap and it's on."
    },
    {
      "href": "/apple-airtag",
      "name": "Apple AirTag (2nd generation)",
      "text": "clips on the same ring if you also want to find the keys."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "cheaper pocket tools."
    },
    {
      "href": "/mini-electric-air-duster",
      "name": "Fanttik B10 Pro Max air duster",
      "text": "another rechargeable tool with a built-in lamp."
    }
  ],
  "tips": [
    "Unlock it before first use. Five clicks, or plug in a cable.",
    "Lock it before it goes in a pocket.",
    "Use Moon or Low for most tasks.",
    "Never shine UV into eyes.",
    "Pick the 4000K high-CRI version if you care about true colours."
  ],
  "faq": [
    {
      "q": "How long does it run?",
      "a": "RovyVon says up to 72 hours on Moon mode. Higher modes use the 330mAh battery much faster, and 650 lumens drops back after a short time."
    },
    {
      "q": "What's the red for?",
      "a": "It keeps night vision and is less glaring for people next to you. Red beacon and flash are also there."
    },
    {
      "q": "Is it waterproof?",
      "a": "RovyVon says IPX6 and a 1.5 m impact rating. IPX6 doesn't cover immersion."
    },
    {
      "q": "Does the cable come with it?",
      "a": "The seller's listing says no."
    }
  ],
  "sources": [
    {
      "label": "RovyVon: Aurora A8 keychain flashlight with sidelights (4th generation)",
      "url": "https://www.rovyvon.com/products/aurora-a8-keychain-flashlight-with-sidelights-4th-generation"
    }
  ],
  "details": [
    "The 650 lumens won't last. A light this small can't shed the heat, so it steps down quickly. For most things you'll use Low or Medium, and High is a glance across a car park. That's normal for a 330mAh battery. The listing's momentary-on is handy: hold the button for instant high, let go and it's off.",
    "RovyVon sells the A8 in three sidelight layouts, UV/Red/Warm, Warm/UV/Warm, and Amber/Red/Blue, and two front LEDs. One seller's listing says red, white and UV. Check the variant on whatever listing you click. They're alternatives, not all on one unit. RovyVon also notes the high-CRI front LED is 4000K, CRI 95 or above, and less bright than the cool-white version.",
    "Lockout is the feature I'd use first. Five quick clicks locks the button, and the light blinks twice. A key-ring light that switches on in a pocket is a flat battery by lunchtime. The listing also says that plugging in a USB-C cable unlocks it."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
