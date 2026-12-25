import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/magnetic-phone-stand-wallet";
const ASIN = "B0DJNFRXVH";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "ESR Magnetic Wallet Stand: Fit and Tips",
    description: "ESR's magnetic wallet stand holds up to five cards on a MagSafe iPhone and folds into a kickstand. Who it suits, key specs, drawbacks and options.",
    kind: "phone-stand",
    ogImage: "https://www.gadgets-finds.com/og/card/magnetic-phone-stand-wallet",
    cardTitle: "ESR Magnetic Wallet Stand (5 cards)",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/phone-stand.svg",
  "category": "Phone",
  "name": "ESR Magnetic Wallet Stand (5 cards)",
  "headings": {
    "whoFor": "Who would carry it",
    "goodFit": "Handy if you",
    "skipIf": "Not for you if you",
    "specs": "What ESR says",
    "details": "The RFID contradiction and the rest",
    "strengths": "The better bits",
    "drawbacks": "Where it gets awkward",
    "alternatives": "Other ways to carry cards or prop a phone",
    "tips": "Day to day"
  },
  "intro": "ESR's Classic Magnetic Wallet Stand snaps onto the back of a MagSafe iPhone, holds a handful of cards and folds out into a kickstand. ESR says its magnets are twice as strong as Apple's own MagSafe wallet.",
  "short": "A good way to leave the bulky wallet at home on days you carry two or three cards. The kickstand is the underrated part. Just know two things before you buy: it has to come off to charge wirelessly, and ESR's own page contradicts itself on RFID blocking, so I wouldn't buy it for that.",
  "whoFor": "Mostly iPhone owners who carry an ID, a bank card and a transit pass, and who watch things on their phone in bed or on trains. Not for people with a pile of cards, and not for anyone who charges wirelessly all day. It also doesn't fit the iPhone 12 mini or 13 mini.",
  "goodFit": [
    "Carry a few cards and want them on the phone",
    "Watch video or video-call, so a kickstand earns its place",
    "Have an iPhone with MagSafe or a magnetic case",
    "Hate stuffing a wallet into a back pocket"
  ],
  "skipIf": [
    "Carry cash and a pile of cards",
    "Charge wirelessly through the day",
    "Own an iPhone 12 or 13 mini",
    "Are buying it mainly for RFID protection"
  ],
  "specs": [
    [
      "Cards",
      "Up to 5, with 3 card slots and a clear ID window (ESR doesn't give the per-slot split)"
    ],
    [
      "Magnet strength",
      "3,200 g holding force, 'twice as strong as Apple's MagSafe wallet' (ESR)"
    ],
    [
      "Stand",
      "Folds out for portrait or sideways viewing"
    ],
    [
      "Card access",
      "20 mm oval push slot at the bottom"
    ],
    [
      "Magnetic stripe cards",
      "ESR says an anti-degaussing lining protects them"
    ],
    [
      "Compatibility",
      "iPhone 12 series and later with MagSafe, including 17e. Not iPhone 12 mini or 13 mini"
    ],
    [
      "Non-magnetic cases",
      "Needs ESR's Universal Ring"
    ],
    [
      "Charging",
      "Must be removed for wireless charging (ESR FAQ)"
    ]
  ],
  "specsNote": "From ESR's product page for the Classic Magnetic Wallet Stand for 5 cards. Heads up: that page says both that the wallet has built-in RFID blocking and, in its FAQ, that it does not block RFID signals. I've treated RFID protection as unproven.",
  "strengths": [
    [
      "It doubles as a stand",
      "Saves buying a separate one."
    ],
    [
      "Strong magnets",
      "By ESR's account, stronger than Apple's own wallet."
    ],
    [
      "Clear ID window",
      "You can show a card without taking it out."
    ]
  ],
  "drawbacks": [
    [
      "Off for wireless charging",
      "ESR's FAQ says so plainly."
    ],
    [
      "RFID claims are contradictory",
      "ESR's page says yes and no."
    ],
    [
      "Vague card count",
      "Five is the headline, but the slot list doesn't obviously add up."
    ],
    [
      "Adds thickness",
      "A wallet on the back makes the phone fatter."
    ],
    [
      "Mini phones excluded",
      "Not for iPhone 12 or 13 mini."
    ]
  ],
  "alternatives": [
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "KeySmart SmartCard Gen 3",
      "text": "a card-shaped tracker for the day the wallet itself goes missing."
    },
    {
      "href": "/portable-phone-tripod",
      "name": "JOBY GripTight ONE Micro Stand",
      "text": "a proper clamp and tripod if you want a steady stand for video."
    },
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a magnetic battery with its own stand. Charging matters more than cards."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "other cheap phone add-ons."
    }
  ],
  "tips": [
    "Take it off before putting the phone on a wireless charger.",
    "Use the bottom slot to push cards out, rather than prying.",
    "Put the card you use most nearest the slot.",
    "If you use a non-magnetic case, centre the ring on the back before sticking it."
  ],
  "faq": [
    {
      "q": "Does it work with my phone?",
      "a": "ESR lists iPhone 12 series and later with MagSafe, including the 17e, and phones in Apple or ESR magnetic cases. Not the 12 mini or 13 mini."
    },
    {
      "q": "Can I charge wirelessly with it on?",
      "a": "No. ESR's FAQ says it must come off."
    },
    {
      "q": "Does it block RFID?",
      "a": "ESR's page contradicts itself. The product copy says it does, the FAQ says it doesn't. I wouldn't count on it."
    },
    {
      "q": "How many cards fit?",
      "a": "ESR says five. It lists three slots and a clear ID window, so I'd expect four comfortably."
    }
  ],
  "sources": [
    {
      "label": "ESR: Classic Magnetic Wallet Stand for 5 cards",
      "url": "https://www.esrtech.com/products/classic-magnetic-wallet-stand-for-5-cards-midnight-black"
    }
  ],
  "details": [
    "Start with the RFID mess. ESR's product copy calls it 'built-in RFID blocking'. A few paragraphs down, the FAQ answers 'Does it block RFID signals?' with 'No', and says contactless payments work with cards inside. Both can't be true. If you want to stop card-skimming, buy a proper RFID sleeve. For day-to-day carry, the wallet is just a wallet.",
    "Magnets are the whole point. ESR claims 3,200 g of holding force and an extra strip of magnets for alignment. That's a claim about the wallet alone, and it'll drop with a thick or non-magnetic case. Take care that you use a MagSafe case, or ESR's own Universal Ring on a plain one, centred on the phone.",
    "On the stand: it's handy, but it's a lean-back angle, not a precise one. Fine for a show on a tray table, less so for typing. Card count is also vague. ESR says five cards, but it only lists three slots and an ID window, so I'd plan on four to be safe and push cards out by the bottom slot rather than pulling."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
