import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/keysmart-smartcard-tracker";
const AMAZON = "https://www.amazon.com/KeySmart-SmartCard-MFI-Certified-Compatible-Rechargeable/dp/B0G7NB2MH9?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "KeySmart SmartCard Gen 3 Wallet Tracker",
    description: "KeySmart SmartCard Gen 3: a 1.8 mm rechargeable wallet tracker for Apple Find My or Google Find Hub, with Qi charging and IPX8. Fit, drawbacks and tips.",
    kind: "tracker",
    ogImage: "https://www.gadgets-finds.com/og/card/keysmart-smartcard-tracker",
    cardTitle: "KeySmart SmartCard Gen 3 Wallet Tracker",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/tracker.svg",
  "category": "Tracking",
  "name": "KeySmart SmartCard Gen 3 Wallet Tracker",
  "headings": {
    "whoFor": "Who this is for",
    "goodFit": "Why you'd want one",
    "skipIf": "Why you might not",
    "specs": "What KeySmart claims",
    "details": "Where it falls short, according to owners",
    "strengths": "What it gets right",
    "drawbacks": "Complaints and limits",
    "alternatives": "Other ways to avoid losing things",
    "tips": "Sensible habits"
  },
  "intro": "KeySmart's SmartCard Gen 3 is a 1.8 mm tracker the size of a bank card. It slides into a wallet slot, charges on a Qi wireless pad, and reports its location through either Google's Find Hub or Apple's Find My network, depending on which version you set up.",
  "short": "It solves a real problem, which is that a round tag won't fit in a wallet, and 1.8 mm will. But I'd go in with low expectations. Owner complaints on KeySmart's own store page keep circling the same things: false left-behind alerts, random beeping, and slow warranty support. If you can live with that, it's a smart idea. If you want the most dependable tracker, buy an AirTag and a holder.",
  "whoFor": "Someone who loses a slim wallet, and uses either an iPhone or an Android phone, not both in the same house. Also fine for a passport holder or card case. The Amazon link on this page is the Android and Google Find Hub version. iPhone users need the Find My listing instead, so check before ordering.",
  "goodFit": [
    "Carry a slim wallet and want to find it",
    "Prefer recharging twice a year to replacing coin cells",
    "Have a Qi wireless pad already"
  ],
  "skipIf": [
    "Want the most reliable tracker on the market",
    "Need an on-screen arrow to the item (there's no Ultra Wideband)",
    "Don't own a Qi charger",
    "Want left-behind alerts that don't misfire"
  ],
  "specs": [
    [
      "Thickness",
      "1.8 mm"
    ],
    [
      "Battery",
      "150mAh rechargeable, up to 11 months per charge (KeySmart)"
    ],
    [
      "Charging",
      "Qi wireless pad, charger not included. KeySmart's help centre says about 4 hours"
    ],
    [
      "Water resistance",
      "IPX8"
    ],
    [
      "Bluetooth range",
      "Up to 200 ft (60 m) per KeySmart's spec sheet"
    ],
    [
      "Chip",
      "KeySmart Atlas Gen 3"
    ],
    [
      "Network",
      "Google Find Hub or Apple Find My, depending on the version set up"
    ],
    [
      "Android",
      "Android 9 or later for Find Hub versions"
    ],
    [
      "Warranty",
      "2 years (KeySmart)"
    ],
    [
      "Not compatible with",
      "Apple Watch chargers"
    ]
  ],
  "specsNote": "From KeySmart's own SmartCard Gen 3 page and the Amazon listing for the Android version. Battery life, range and chip claims are KeySmart's. I haven't seen an independent test of them.",
  "strengths": [
    [
      "Fits in a wallet",
      "1.8 mm is about two credit cards thick."
    ],
    [
      "No coin batteries",
      "A pad and a few hours, a couple of times a year."
    ],
    [
      "IPX8",
      "It should survive a drop in a puddle."
    ]
  ],
  "drawbacks": [
    [
      "Mixed owner reports",
      "False alerts, odd beeping and slow support turn up in reviews on KeySmart's site."
    ],
    [
      "Pick the right version",
      "Android and iPhone versions are separate listings."
    ],
    [
      "No arrow",
      "No Ultra Wideband, so no AirTag-style direction finder."
    ],
    [
      "Left-behind alerts on Android",
      "KeySmart says Find Hub doesn't support them."
    ],
    [
      "Charger sold separately",
      "And Apple Watch chargers won't work."
    ],
    [
      "Battery claim is the maker's",
      "Also, one owner reported swelling."
    ]
  ],
  "alternatives": [
    {
      "href": "/apple-airtag",
      "name": "Apple AirTag (2nd generation)",
      "text": "better for keys and bags on iPhone. Arrow, louder chime, swappable battery."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "cards that live on the phone, which you're less likely to lose than a wallet."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "cheaper everyday carry ideas."
    },
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "UGREEN MagFlow Air 5000mAh",
      "text": "a thin battery for the phone you track it with, if the phone is what dies first."
    }
  ],
  "tips": [
    "Confirm the listing matches your phone before ordering.",
    "Charge it fully before setup.",
    "If left-behind alerts are noisy, check which places you've marked safe. Turning the alert off defeats the purpose, though.",
    "Keep it in the same slot so you don't mistake it for a bank card."
  ],
  "faq": [
    {
      "q": "Does it work with iPhone and Android?",
      "a": "KeySmart says one card can be set up for Find My or Find Hub. On Amazon they sell separate listings by phone. The one linked here is the Android version."
    },
    {
      "q": "How long does the battery last?",
      "a": "KeySmart quotes up to 11 months. Ringing it often will shorten that."
    },
    {
      "q": "Is it waterproof?",
      "a": "KeySmart rates it IPX8."
    },
    {
      "q": "Is it as reliable as an AirTag?",
      "a": "I haven't found a head-to-head test. The AirTag has Apple's network, an arrow on recent iPhones and a replaceable battery. The SmartCard's advantage is the shape, and that's the reason to buy it."
    }
  ],
  "sources": [
    {
      "label": "KeySmart: SmartCard (Gen 3) product page",
      "url": "https://www.getkeysmart.com/products/keysmart-smartcard"
    },
    {
      "label": "KeySmart help centre: SmartCard specs and compatibility",
      "url": "https://keysmart.gorgias.help"
    }
  ],
  "details": [
    "A 1.8 mm card has no room for a loud speaker or an Ultra Wideband chip, so you're finding it by map and by ringing it when you're close. That's enough for knowing whether you left the wallet at the café or in a taxi. It isn't enough for hunting through a messy flat, where an AirTag's arrow would help.",
    "Reviews on KeySmart's store page are blunt about what goes wrong. Some owners report left-behind alerts firing a couple of times a day even with the wallet in a back pocket. A few report random beeps with no pattern. One reports a swollen battery after about six months, which is only a single report, but worth knowing about with any pouch battery in a wallet. One reviewer said Bluetooth range indoors was much shorter than the spec suggests, and a couple describe slow warranty support. These are customer posts on the maker's site, not tests, but they point the same direction.",
    "The network question is simple once you know. KeySmart says one card can work with Find My or Find Hub, but you set it up with one network and one phone account. On Amazon, they sell separate listings by phone type. The one linked here is the Android version for Find Hub, and Google's network doesn't offer left-behind alerts, per KeySmart.",
    "Charging is easy enough: put it on a pad for a few hours. KeySmart's quoted 11 months is its own figure. If you ring it a lot, that shrinks."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
