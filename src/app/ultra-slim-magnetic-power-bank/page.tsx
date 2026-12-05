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
  "intro": "The UGREEN MagFlow Air is a 5,000mAh magnetic power bank only 8.6 mm thick and 127 g, made to sit on the back of a MagSafe iPhone without turning it into a brick. It charges wirelessly through Qi2 at up to 15W and has a USB-C port that works both ways at up to 20W.",
  "short": "If a big battery feels like too much to carry, a thin 5,000mAh pack like the MagFlow Air is the easy everyday option: it adds a solid top-up, roughly half to three quarters of a charge for most iPhones, and slides into a pocket with the phone. Choose a 10,000mAh pack instead if you need a full charge or more away from outlets.",
  "whoFor": "The MagFlow Air suits people whose phone gets to the evening on 20 to 40% and who just need a safety net: office workers, students, concert-goers and travellers who do not want to carry a bag. At 8.6 mm, it is about as thin as an iPhone itself, so the phone and pack together still fit most pockets.",
  "goodFit": [
    "want a top-up, not a full extra day",
    "care most about thinness and weight",
    "use a MagSafe iPhone or a magnetic case",
    "like charging earbuds or a watch from USB-C in a pinch"
  ],
  "skipIf": [
    "need more than one full phone charge",
    "want to charge a tablet or laptop",
    "use a non-magnetic Android phone without a ring",
    "want the fastest Qi2.2 25W wireless speeds"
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
  "specsNote": "Specs from UGREEN's MagFlow Air (5000mAh, Qi2 15W) product page.",
  "details": [
    "5,000mAh is the capacity at the battery's internal voltage. After conversion and wireless losses, a pack this size typically adds around half to three quarters of a charge to a modern iPhone, more to a small one and less to a Pro Max. That makes it a top-up battery rather than a full spare, and it is the trade-off for the thin body.",
    "Qi2 at 15W means the magnets align the coils and charge about twice as fast as older 7.5W magnetic packs. Wireless charging creates heat, and UGREEN uses two temperature sensors to keep the pack under 48°C. If you want to save energy, the USB-C cable is the more efficient way to charge.",
    "The trickle mode, turned on by holding the button for three seconds, delivers a lower current suited to earbuds, smartwatches and fitness bands that some power banks shut off because they draw so little."
  ],
  "strengths": [
    [
      "Very thin and light",
      "8.6 mm and 127 g, it barely changes how the phone feels in a pocket."
    ],
    [
      "Qi2 15W",
      "Certified magnetic alignment and twice the speed of older magnetic packs."
    ],
    [
      "Quick to refill",
      "About 1.5 hours with a 20W charger."
    ],
    [
      "Two-way USB-C",
      "Charge it, or charge earbuds and phones, from the same port."
    ],
    [
      "Temperature control",
      "Dual sensors keep it under 48°C."
    ]
  ],
  "drawbacks": [
    [
      "Top-up only",
      "Expect less than one full iPhone charge."
    ],
    [
      "300-cycle rating",
      "UGREEN rates it for 300 cycles to 80%, so heavy daily users may notice capacity fall after a year or so."
    ],
    [
      "No stand or display",
      "Battery level is shown by LEDs, and there is no kickstand."
    ],
    [
      "15W, not 25W",
      "It does not support the newer Qi2.2 25W speeds."
    ]
  ],
  "alternatives": [
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "double the capacity, a smart display and a stand, at twice the weight."
    },
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W charger",
      "text": "a small charger that refills this pack at its full 20W."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "if you want cards and a stand on the phone instead."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "bigger batteries for long trips."
    }
  ],
  "tips": [
    "Remove thick or non-MagSafe cases for reliable Qi2 charging.",
    "Use the USB-C cable when you need the most energy out of the pack.",
    "Hold the button for three seconds to switch to trickle mode for earbuds and watches.",
    "Do not leave it on the phone in direct sun or a hot car.",
    "Store it around half charged if you will not use it for months."
  ],
  "faq": [
    {
      "q": "How much charge does the MagFlow Air give an iPhone?",
      "a": "Usually around half to three quarters of a charge for most iPhones after wireless losses, less for Pro Max models and more for smaller ones."
    },
    {
      "q": "How thin is it?",
      "a": "UGREEN lists 8.6 mm thick and 127 g."
    },
    {
      "q": "Does it work with Android phones?",
      "a": "With a magnetic ring or case and Qi wireless charging, yes. The USB-C port works with any USB-C phone."
    },
    {
      "q": "How long does it take to recharge?",
      "a": "About 1.5 hours with a 20W USB-C charger, according to UGREEN."
    },
    {
      "q": "Can I take it on a plane?",
      "a": "At 19.6Wh it is well under the usual 100Wh carry-on limit. Keep power banks in your cabin bag and check your airline's rules."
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
