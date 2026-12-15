import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/mini-gan-charger-65w";
const AMAZON = "https://www.amazon.com/UGREEN-Gallium-Nitride-Charger-Black/dp/B091BGMKYS?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "UGREEN Nexode 65W 3-Port GaN Charger Guide",
    description: "UGREEN Nexode 65W GaN charger: two USB-C ports and one USB-A, a foldable plug, and enough power for a laptop. How the power splits, who it suits, drawbacks.",
    kind: "charger",
    ogImage: "https://www.gadgets-finds.com/og/card/mini-gan-charger-65w",
    cardTitle: "UGREEN Nexode 65W 3-Port GaN Charger",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/charger.svg",
  "category": "Charging",
  "name": "UGREEN Nexode 65W 3-Port GaN Charger",
  "headings": {
    "whoFor": "Who carries this",
    "goodFit": "Fits well if you",
    "skipIf": "The wrong brick if you",
    "specs": "Port by port",
    "details": "The power-sharing catch",
    "strengths": "The good",
    "drawbacks": "The catch list",
    "alternatives": "Neighbouring picks",
    "tips": "Getting full speed"
  },
  "intro": "UGREEN's Nexode 65W (model CD244) is a small GaN wall charger with two USB-C ports, one USB-A port and a foldable US plug. One USB-C port by itself can push 65W, which is enough for most 13 and 14-inch laptops. Add a second device and the power gets divided.",
  "short": "Good charger, with one catch that decides whether you'll like it: the 65W is shared, and the port you pick matters. Use the USB-C1 port for the laptop and don't hang a second device on it if you're in a hurry. For a phone-only household, the 30W Nexode is smaller and enough.",
  "whoFor": "People carrying a USB-C laptop (MacBook Air, thin Windows ultrabook, Chromebook) plus a phone, who want one brick instead of two. It's also a decent desk charger for phone, tablet and watch. It's the wrong thing for a 16-inch laptop that wants 96W, and it's an odd choice if you never charge a laptop.",
  "goodFit": [
    "Carry a laptop that charges over USB-C at 65W or less",
    "Want one brick for laptop, phone and one other gadget",
    "Still own a USB-A cable or two"
  ],
  "skipIf": [
    "Have a 16-inch laptop that wants 96W or more",
    "Need full laptop speed while also charging a phone",
    "Use a Samsung phone and want 45W Super Fast Charging 2.0",
    "Plan to use it abroad with no plug adapter (US plug)"
  ],
  "specs": [
    [
      "Ports",
      "2 USB-C, 1 USB-A"
    ],
    [
      "Single-port max",
      "65W on either USB-C, 22.5W on USB-A"
    ],
    [
      "Protocols",
      "PD 3.0/2.0, PPS, QC 4+/4.0/3.0/2.0, AFC, SCP"
    ],
    [
      "Input",
      "100 to 240V, 50/60Hz"
    ],
    [
      "Size",
      "2.59 × 1.57 × 1.22 in, 4.58 oz"
    ],
    [
      "C1 + C2 together",
      "About 45W + 20W (per a write-up of UGREEN's manual)"
    ],
    [
      "C1 + USB-A together",
      "About 45W + 18W (same source)"
    ],
    [
      "C2 + USB-A together",
      "About 8.5W each (same source)"
    ],
    [
      "All three",
      "About 45W + 8.5W + 8.5W"
    ],
    [
      "Samsung",
      "25W Super Fast Charging 1.0 only. Not 45W SFC 2.0 (UGREEN's listing)"
    ]
  ],
  "specsNote": "Single-port maximums, protocols and size are from UGREEN's US product page. The multi-port splits aren't printed there. They're from a third-party write-up of the CD244 instruction guide, so check the chart in your own box.",
  "details": [
    "Multi-port power is where cheap-looking spec lists lie. The 65W is a ceiling for one port. Plug in a second device and UGREEN's manual, as relayed by one write-up, drops the laptop port to 45W and gives the other 20W. Add the USB-A port and it gets odder. C2 and USB-A together drop to about 8.5W each. So which socket you use, and in what order, changes what you get.",
    "UGREEN's own page adds two small warnings: leave an unused cable in a port and it can restrict the other ports, and don't charge an Apple Watch from USB-A while C2 is in use. Plus a note that Samsung phones get 25W, not 45W. That's useful to know before you buy it for a Galaxy S-series.",
    "A 45W laptop feed is fine for a MacBook Air or an ultrabook. It's slow for a 14-inch MacBook Pro under load. And the cable matters: use one rated for at least 60W. A phone cable limited to 15W or 30W will quietly throttle the laptop."
  ],
  "strengths": [
    [
      "Laptop-capable in a small box",
      "65W on one port is real."
    ],
    [
      "Three outputs",
      "Two USB-C plus one USB-A cover old and new."
    ],
    [
      "Foldable prongs",
      "Stops it stabbing the inside of a bag."
    ]
  ],
  "drawbacks": [
    [
      "Shared power",
      "Two devices means the laptop gets 45W."
    ],
    [
      "USB-A and C2 together are weak",
      "About 8.5W each, per the manual's chart."
    ],
    [
      "No 45W Samsung charging",
      "UGREEN says it supports 25W only."
    ],
    [
      "Not for big laptops",
      "16-inch workstations want more."
    ],
    [
      "Split table is hard to find",
      "UGREEN's US page doesn't print it."
    ]
  ],
  "alternatives": [
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W",
      "text": "smaller and single-port, if you only charge phones, tablets or a MacBook Air slowly."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a pack you can refill from the second port while the laptop charges."
    },
    {
      "href": "/usb-c-power-meter",
      "name": "USB-C power meter",
      "text": "how you'd confirm what each port is really giving you."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "if you need a battery rather than a wall brick."
    }
  ],
  "tips": [
    "Laptop in C1, other things elsewhere. Check the port label on the charger.",
    "If the laptop is charging slowly, unplug everything else.",
    "Pull cables out of unused ports.",
    "Use a 60W-rated cable or better for the laptop."
  ],
  "faq": [
    {
      "q": "Will it charge a MacBook?",
      "a": "A MacBook Air, yes. A 14-inch Pro, slowly. A 16-inch Pro is a poor match, since those want 96W or more."
    },
    {
      "q": "What happens with more than one device?",
      "a": "The power gets split. Two USB-C devices get roughly 45W and 20W. All three ports about 45W, 8.5W and 8.5W."
    },
    {
      "q": "Does it charge Samsung phones quickly?",
      "a": "UGREEN says 25W Super Fast Charging 1.0. It doesn't support the 45W version."
    },
    {
      "q": "Can I use it abroad?",
      "a": "It takes 100 to 240V, so you just need a plug adapter for the socket shape."
    }
  ],
  "sources": [
    {
      "label": "UGREEN: Nexode 65W 3-port charger product page",
      "url": "https://us.ugreen.com/products/65w-3-ports-gan-fast-charger"
    },
    {
      "label": "Blogs and Travels: UGREEN Nexode 65W CD244 write-up (source for the multi-port split table)",
      "url": "https://blogsandtravels.com/ugreen-nexode-65w-charger-review/"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
