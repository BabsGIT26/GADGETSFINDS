import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/olight-imini-2-flashlight";
const ASIN = "B0C54ZH8WW";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "OLIGHT imini 2 Keychain Light: Specs, Tips",
    description: "OLIGHT imini 2: a tiny 50-lumen rechargeable keychain light that switches on when pulled from its magnetic cap and charges by USB-A plug. Fit and drawbacks.",
    kind: "flashlight",
    ogImage: "https://www.gadgets-finds.com/og/card/olight-imini-2-flashlight",
    cardTitle: "OLIGHT imini 2 Rechargeable Keychain Light",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/flashlight.svg",
  "category": "EDC",
  "name": "OLIGHT imini 2 Rechargeable Keychain Light",
  "headings": {
    "whoFor": "Who should carry it",
    "goodFit": "You'll like it if you",
    "skipIf": "It will annoy you if you",
    "specs": "Specs from the manual",
    "details": "Brightness, runtime, and charging",
    "strengths": "What works",
    "drawbacks": "What doesn't",
    "alternatives": "If it's not quite right",
    "tips": "Small things worth knowing"
  },
  "intro": "The imini 2 is Olight's smallest keychain light, and the whole trick is the magnet. Pull the aluminium body off its cap and it lights at 50 lumens. Snap it back and it's off. The cap stays on your key ring and carries a USB-A plug, so there's no charging cable to find.",
  "short": "I like it for one reason: it's so simple that you'll still be carrying it next year. One brightness, one hour of light, no buttons. It's a keyhole and bag-rummaging light, not a camping one. If you want modes or USB-C, look at the RovyVon instead.",
  "whoFor": "This is for the person who wants a just-in-case light and doesn't want to learn click sequences. Older relatives, kids, anyone with cold hands. The magnet also helps with small jobs: stick it to a car hood or fuse box and you've got both hands free. Anyone who wants real runtime won't be happy, since an hour is all you get.",
  "goodFit": [
    "Hate fiddling with modes",
    "Mostly need light for locks, bags and car footwells",
    "Want to charge without carrying a cable",
    "Work under cars or in cabinets where a magnet helps"
  ],
  "skipIf": [
    "Want to read or work for more than an hour in one go",
    "Have only USB-C chargers and don't want an adapter",
    "Camp or walk trails at night"
  ],
  "specs": [
    [
      "Output",
      "50 lumens, one mode"
    ],
    [
      "Peak intensity",
      "115 cd, 21 m beam distance"
    ],
    [
      "Runtime",
      "About 60 minutes"
    ],
    [
      "Battery",
      "10180 lithium, 80mAh, 3.7V (0.296Wh)"
    ],
    [
      "Charging",
      "USB-A plug in the cap, 5V at 0.16A input, about 60 minutes"
    ],
    [
      "Size",
      "55 × 15.1 mm"
    ],
    [
      "Weight",
      "19.5 g (0.69 oz) with battery"
    ],
    [
      "Rating",
      "IPX6 and 1.5 m drop on the main body"
    ],
    [
      "Switch",
      "Detach to turn on, attach to turn off"
    ],
    [
      "Warranty",
      "2 years from Olight (30 days via the seller)"
    ]
  ],
  "specsNote": "From Olight's product page and the printed user manual (hosted by B&H). Olight says its figures follow ANSI/NEMA FL 1 and were measured in its own labs, so they're maker numbers, not independent ones.",
  "details": [
    "Most keychain lights have a tiny button that nobody can find with a glove on. Here, the cap magnet is the switch. Pull it, light's on. That's also why it can't switch on in a pocket, unless the body falls off the cap, which is the one thing I'd watch for on a loose key ring.",
    "Don't be put off by 50 lumens. The 115 candela peak figure gives roughly 21 metres, which is enough to find a path or the far wall of a room. At close range, it's actually comfortable. A brighter, bare 300 lumen light at arm's length in a car footwell is just glare.",
    "Runtime is the compromise. An 80mAh cell is 0.296Wh, so about an hour is believable. There's no low mode to stretch it. That's the price of the simplicity, and I'd say it's the right price. But if you leave the light on for 20 minutes every night you'll be charging it every week.",
    "Charging is USB-A only, and the manual lists a 0.16A input. That's slow and gentle, and also why it takes an hour. If your laptop has only USB-C ports, a tiny adapter fixes it, though one more thing on the key ring somewhat defeats the point. The manual also shows an indicator: red while charging, green when done."
  ],
  "strengths": [
    [
      "Zero learning curve",
      "Detach and it's on. I can't think of a simpler interface on a light."
    ],
    [
      "Charges anywhere with a USB-A port",
      "Laptop, wall plug, car adapter. No cable."
    ],
    [
      "IPX6 body",
      "Maker rates the main body for jets of water, so rain isn't a worry."
    ],
    [
      "Magnetic cap",
      "It holds to steel for hands-free light."
    ]
  ],
  "drawbacks": [
    [
      "One mode only",
      "No low setting, no high setting."
    ],
    [
      "About an hour per charge",
      "Fine for emergencies, not for projects."
    ],
    [
      "USB-A plug",
      "Needs an adapter on a USB-C-only laptop."
    ],
    [
      "Separates in two",
      "If you set the body down somewhere, you can end up with a cap and no light."
    ],
    [
      "Small battery wears",
      "Tiny lithium cells fade with use. Olight's warranty runs 2 years, which is useful."
    ]
  ],
  "alternatives": [
    {
      "href": "/led-keychain-light",
      "name": "RovyVon Aurora A8",
      "text": "a different animal. More lumens, a red and UV sidelight, but more buttons and more to understand."
    },
    {
      "href": "/apple-airtag",
      "name": "Apple AirTag (2nd generation)",
      "text": "if the worry is losing the keys the light hangs from."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "more small useful things at this budget."
    },
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "KeySmart SmartCard Gen 3",
      "text": "a wallet-card tracker, if the wallet is what goes missing."
    }
  ],
  "tips": [
    "Give it a full charge out of the box. About an hour.",
    "If the light lives on your keys, check it once a month. A tiny cell that sits flat can end up empty.",
    "Check the body is seated on the cap before you toss your keys in a bag, so it doesn't come apart and switch itself on.",
    "Add a small USB-C to USB-A adapter to your bag if that's the only port you have."
  ],
  "faq": [
    {
      "q": "How does the switch work?",
      "a": "There isn't one. Detach the body from the magnetic cap and it lights. Reattach and it goes dark."
    },
    {
      "q": "Can I get it wet?",
      "a": "The manual gives the main body an IPX6 rating, which covers heavy splashing. I wouldn't deliberately drop it in a pool, and I wouldn't plug it in to charge while it's wet."
    },
    {
      "q": "Will 50 lumens do?",
      "a": "For keyholes, bags and short walks, yes. For anything bigger, buy something with a bigger battery."
    },
    {
      "q": "Does it work with a USB-C wall charger?",
      "a": "Only with a USB-C to USB-A adapter, or through a USB-A port."
    },
    {
      "q": "What comes in the box?",
      "a": "Olight's manual lists the light, a key chain and USB port covers."
    }
  ],
  "sources": [
    {
      "label": "OLIGHT: imini 2 rechargeable mini flashlight",
      "url": "https://www.olight.com/store/imini-2-rechargeable-mini-flashlight"
    },
    {
      "label": "OLIGHT imini 2 user manual (B&H)",
      "url": "https://www.bhphotovideo.com/lit_files/1024187.pdf"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
