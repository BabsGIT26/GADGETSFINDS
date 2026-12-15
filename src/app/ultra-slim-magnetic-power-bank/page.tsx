import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/ultra-slim-magnetic-power-bank";
const AMAZON = "https://www.amazon.com/UGREEN-5000mAh-Ultra-Magnetic-Power/dp/B0F6NFHB31?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "UGREEN MagFlow Air 5000mAh Slim Power Bank",
    description: "UGREEN MagFlow Air: an 8.6 mm, 127 g Qi2 15W magnetic power bank with 20W USB-C in and out and a trickle mode. Who it suits, key specs, drawbacks and options.",
    kind: "powerbank",
    ogImage: "https://www.gadgets-finds.com/og/card/ultra-slim-magnetic-power-bank",
    cardTitle: "UGREEN MagFlow Air 5000mAh Slim Magnetic Power Bank",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/powerbank.svg",
  "category": "Power",
  "name": "UGREEN MagFlow Air 5000mAh Slim Magnetic Power Bank",
  "headings": {
    "whoFor": "Who this thin pack suits",
    "goodFit": "It makes sense if you",
    "skipIf": "Look elsewhere if you",
    "specs": "Numbers from UGREEN",
    "details": "Capacity, heat and fit",
    "strengths": "What it does well",
    "drawbacks": "Where it falls short",
    "alternatives": "Related picks on this site",
    "tips": "Using it day to day"
  },
  "intro": "UGREEN's MagFlow Air is a 5,000mAh magnetic battery that is 8.6 mm thick and weighs 127 g. It snaps onto the back of a MagSafe iPhone, charges it over Qi2 at up to 15W, and has a USB-C port that takes up to 20W in or out.",
  "short": "A thin 5,000mAh pack is a top-up tool, not a second battery. Expect it to rescue an evening, not carry you through a second day. If you regularly need a full phone charge on the road, buy a 10,000mAh pack and accept the extra weight.",
  "whoFor": "Think of someone whose phone is at 25% by dinner and who hates carrying anything extra. The pack is thin enough that phone plus battery still goes into a jeans pocket, which is the whole argument for it. It is a bad deal if you were hoping for a lot of juice, because 5,000mAh is what it is and wireless charging loses a fair amount to heat.",
  "goodFit": [
    "Use an iPhone with MagSafe, or an Android phone with a magnetic case",
    "Want something you forget you're holding",
    "Only need 30 to 60% extra on a bad day",
    "Charge earbuds or a watch now and then"
  ],
  "skipIf": [
    "Often end the day below 10%",
    "Plan to charge a tablet or anything bigger than a phone",
    "Own a phone with no magnet and no magnetic case"
  ],
  "specs": [
    [
      "Capacity",
      "5,000mAh (19.6Wh)"
    ],
    [
      "Thickness",
      "8.6 mm"
    ],
    [
      "Size",
      "104.9 × 69.7 mm"
    ],
    [
      "Weight",
      "127 g"
    ],
    [
      "Wireless output",
      "Qi2, up to 15W"
    ],
    [
      "USB-C",
      "Up to 20W input and output"
    ],
    [
      "Recharge time",
      "About 1.5 hours (UGREEN figure)"
    ],
    [
      "Trickle mode",
      "Hold the button for 3 seconds for low-current devices"
    ],
    [
      "Safety",
      "Dual NTC temperature sensors, kept under 48°C"
    ],
    [
      "Cycle life",
      "300 cycles to 80% capacity"
    ],
    [
      "Colours",
      "Space Gray, Starlight Blue, Lunar White"
    ]
  ],
  "specsNote": "All figures come from UGREEN's own product page for the MagFlow Air (5000mAh, Qi2 15W). The recharge time and cycle rating are the maker's claims, not independent measurements.",
  "details": [
    "The headline number is 5,000mAh, but that is measured at the cell's internal voltage. UGREEN's own sheet works out to 19.6Wh, and that is the figure to think about. Wireless charging then throws away a chunk as heat, so what reaches the phone is noticeably less. My rough expectation from the numbers: a decent partial charge on a standard iPhone, a smaller one on a Pro Max. Plug in with a cable when you need every bit of it.",
    "Qi2 at 15W is the useful bit. The magnets line the coils up, so the charge doesn't wander off the way it does on a flat Qi pad. UGREEN says two temperature sensors keep the pack under 48°C. That matters because a thin case has little room to shed heat, and heat is also what makes iPhones slow wireless charging down.",
    "Then there's the trickle mode: hold the button for three seconds. Plenty of power banks cut out when an earbud case or a fitness band pulls only a tiny current. This one has a low-current setting on purpose. Small thing, but it's the sort of detail that decides whether the pack is useful with a watch.",
    "Fit is the thing to check before ordering. One buyer on UGREEN's own store page returned it because it hung below the bottom edge of an iPhone 17 Pro. That is a single review, so take it as a prompt to compare your phone's dimensions with the 104.9 × 69.7 mm footprint, not as a verdict."
  ],
  "strengths": [
    [
      "Thin and light",
      "At 8.6 mm and 127 g you can still use the phone one-handed, which is not true of most 10,000mAh packs."
    ],
    [
      "Two-way USB-C",
      "The same port charges the pack or charges something else from it, so you can keep one cable in your bag."
    ],
    [
      "Quick refill",
      "UGREEN quotes about an hour and a half with a 20W charger."
    ]
  ],
  "drawbacks": [
    [
      "Not much capacity",
      "It will not give a full second day, and wireless charging wastes some of what it has."
    ],
    [
      "Cycle life",
      "UGREEN rates it at 300 cycles to 80%. If you drain it daily, that is under a year before it feels weaker."
    ],
    [
      "No stand, no screen",
      "Battery level is shown by LED dots. There is no kickstand for video calls or watching something."
    ],
    [
      "15W only",
      "Qi2.2 phones that can take 25W won't get it from this pack."
    ],
    [
      "Phone fit",
      "Footprint is a bit tall for smaller phones and one buyer reported overhang on an iPhone 17 Pro."
    ]
  ],
  "alternatives": [
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "twice the capacity with a screen and a fold-out stand. It's heavier, so decide whether you carry a bag."
    },
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W charger",
      "text": "small enough to leave in a jacket and sufficient to refill this pack at its full 20W."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "a different idea: cards and a stand on the back instead of extra battery."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "bigger packs for flights and long days out."
    }
  ],
  "tips": [
    "Take thick or non-magnetic cases off if the connection feels weak. A case with a magnet ring is a better fix.",
    "Charge the pack over USB-C when it is at 0%, then use the cable to top up your phone if you're in a hurry.",
    "Keep it out of a hot car. Wireless charging is already warm work."
  ],
  "faq": [
    {
      "q": "Will it fully charge my phone?",
      "a": "Probably not once. 19.6Wh minus wireless losses lands short of a full charge on most current iPhones. A cable gets you closer."
    },
    {
      "q": "Does it work with Android?",
      "a": "Yes through the USB-C port, which works with any USB-C phone. Wireless needs a phone with Qi charging plus a magnetic ring or case to hold it on."
    },
    {
      "q": "How long to refill it?",
      "a": "UGREEN says about 1.5 hours on a 20W USB-C charger. Slower chargers take longer."
    },
    {
      "q": "Can it go in carry-on?",
      "a": "At 19.6Wh it is far below the usual 100Wh airline limit. Power banks go in the cabin, not checked bags. Check your airline's rules if you're unsure."
    },
    {
      "q": "Does it run hot?",
      "a": "UGREEN says two temperature sensors keep it under 48°C. Wireless charging still makes heat, so don't leave the phone and pack in a hot car."
    }
  ],
  "sources": [
    {
      "label": "UGREEN: MagFlow Air magnetic power bank (5000mAh, Qi2 15W)",
      "url": "https://us.ugreen.com/products/magflow-air-magnetic-power-bank-5000mah-qi2-15w"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
