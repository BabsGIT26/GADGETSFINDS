import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/magnetic-phone-stand-wallet";
const AMAZON = "https://www.amazon.com/dp/B0DJNFRXVH?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "ESR Magnetic Wallet Stand: Fit and Tips",
    description: "ESR's magnetic wallet stand holds five cards on a MagSafe iPhone, folds into a kickstand and blocks RFID scans. Who it suits, key specs, drawbacks and options.",
    kind: "phone-stand",
    ogImage: "https://www.gadgets-finds.com/og/card/magnetic-phone-stand-wallet",
    cardTitle: "ESR Magnetic Wallet Stand (5 cards)",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/phone-stand.svg",
  "category": "Phone",
  "name": "ESR Magnetic Wallet Stand (5 cards)",
  "intro": "ESR's Classic Magnetic Wallet Stand is a card holder that snaps onto the back of a MagSafe iPhone and opens into a kickstand. It holds up to five cards, blocks RFID scans, and uses a stronger 3,200 g magnetic hold so it does not slide off as easily as many cheaper wallets.",
  "short": "If you want to leave the separate wallet at home and carry a few essential cards on your phone, this ESR wallet is a practical choice: it holds more cards than most MagSafe wallets, doubles as a stand for video, and includes a magnetic ring for cases without magnets. It adds thickness and has to come off for wireless charging, so it suits light carry rather than a full wallet's worth of cards.",
  "whoFor": "It is aimed at iPhone owners who carry an ID, a bank card or two and a transit card, and want them attached to the phone. The fold-out stand is handy for watching videos on a train or making a video call on a desk. ESR says it is compatible with iPhone 12 and later MagSafe models (including 17e) and phones in Apple or ESR magnetic cases, but not with the iPhone 12 mini or 13 mini.",
  "goodFit": [
    "carry up to five cards and want them on your phone",
    "watch videos or video-call often and want a stand",
    "use a MagSafe iPhone or a magnetic case",
    "want RFID blocking for contactless cards"
  ],
  "skipIf": [
    "carry lots of cards, receipts or cash",
    "charge wirelessly many times a day and do not want to remove the wallet",
    "use an iPhone 12 mini or 13 mini",
    "want the slimmest possible phone"
  ],
  "specs": [
    [
      "Capacity",
      "Up to 5 cards: 3 card slots plus a clear ID window"
    ],
    [
      "Magnetic hold",
      "3,200 g holding force (ESR figure)"
    ],
    [
      "Stand",
      "Fold-out stand for portrait or landscape viewing"
    ],
    [
      "Security",
      "Built-in RFID blocking"
    ],
    [
      "Card access",
      "20 mm oval slot at the bottom to push cards out"
    ],
    [
      "Compatibility",
      "iPhone 12 and later with MagSafe (incl. 17e), Apple or ESR magnetic cases; not iPhone 12/13 mini"
    ],
    [
      "Non-magnetic cases",
      "Works with an ESR Universal Ring (the linked listing includes a ring)"
    ],
    [
      "Material",
      "Vegan leather finish"
    ]
  ],
  "specsNote": "Specs are from ESR's product page for the Classic Magnetic Wallet Stand for 5 cards; the included ring is listed on the linked Amazon listing.",
  "strengths": [
    [
      "Holds more than most",
      "Five cards, including a clear window for ID, is more than the two or three many magnetic wallets take."
    ],
    [
      "Strong magnets",
      "ESR rates the hold at 3,200 g, which helps it stay put when sliding the phone into a pocket."
    ],
    [
      "Built-in stand",
      "The wallet folds into a kickstand, so you do not need a separate phone stand."
    ],
    [
      "RFID blocking",
      "Shields contactless cards from casual scanning."
    ],
    [
      "Ring for other cases",
      "The included ring lets it work with non-magnetic cases on supported iPhones."
    ]
  ],
  "drawbacks": [
    [
      "Remove it to charge wirelessly",
      "Cards and the wallet block MagSafe and Qi charging, so it has to come off first."
    ],
    [
      "Extra thickness",
      "A full wallet makes the phone noticeably thicker in a pocket."
    ],
    [
      "Can shift on big camera bumps",
      "Some owners mention it sits close to the lowest camera on large Pro phones; check the alignment."
    ],
    [
      "Not for mini models",
      "ESR says it does not fit the iPhone 12 mini or 13 mini."
    ]
  ],
  "alternatives": [
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "KeySmart SmartCard Gen 3",
      "text": "a card-shaped tracker that can live in a wallet slot so you can find your cards if they go missing."
    },
    {
      "href": "/portable-phone-tripod",
      "name": "JOBY GripTight ONE Micro Stand",
      "text": "a dedicated phone clamp and mini tripod for steadier video and photos."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a magnetic battery with its own stand, if charging matters more than carrying cards."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "other low-cost phone accessories."
    }
  ],
  "tips": [
    "Never stick the wallet on a phone on a wireless charger; remove it first to avoid heat and stray magnets near the cards.",
    "Hotel key cards and some old magnetic-stripe cards can be erased by strong magnets; chip and contactless cards are fine.",
    "If you use a case, choose a MagSafe-compatible one or fit the included ring centred on the phone's charging coil.",
    "Use the bottom slot to push cards out instead of prying them, which keeps the slots from stretching.",
    "Load your most-used card nearest the push slot."
  ],
  "faq": [
    {
      "q": "Which phones does the ESR wallet stand work with?",
      "a": "ESR lists iPhone 12 and later MagSafe models, including the 17e, and phones in Apple or ESR magnetic cases. It does not fit the iPhone 12 mini or 13 mini. Other phones need a magnetic ring."
    },
    {
      "q": "Will it damage my cards?",
      "a": "Chip and contactless cards are not affected by the magnets. Hotel key cards and older magnetic-stripe cards can sometimes be demagnetised, so keep those elsewhere."
    },
    {
      "q": "Can I charge my phone wirelessly with it attached?",
      "a": "No. Take the wallet off before using MagSafe or a Qi charger."
    },
    {
      "q": "How many cards fit?",
      "a": "Up to five: three in the card slots plus one in the clear ID window, according to ESR."
    },
    {
      "q": "Does it really block RFID?",
      "a": "ESR says it has built-in RFID blocking for cards inside the wallet. It does not stop you paying with your phone."
    }
  ],
  "sources": [
    {
      "label": "ESR: Classic Magnetic Wallet Stand for 5 cards",
      "url": "https://www.esrtech.com/products/classic-magnetic-wallet-stand-for-5-cards-midnight-black"
    }
  ],
  "details": [
    "Magnetic wallets rely on the ring of magnets inside a MagSafe iPhone or a MagSafe case. Thick, non-magnetic cases weaken the hold a lot, so if you use a case, make sure it says MagSafe compatible. For a non-magnetic case, the included ring can be stuck on, but it needs to be centred so it does not block wireless charging when the wallet is off.",
    "The stand works by folding the wallet's back panel out at an angle, so the phone rests against it in portrait or landscape. That is handy for watching a show on a plane tray or keeping a recipe on screen in the kitchen. Because it is held by magnets rather than a hinge on the phone itself, a firm tap can knock it off, so it is best on flat surfaces.",
    "Five cards is the practical limit: an ID, two payment cards, a transit card and a membership card is a typical load. Fill it beyond that and the cards become hard to remove and the magnetic hold weakens as the wallet bulges."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
