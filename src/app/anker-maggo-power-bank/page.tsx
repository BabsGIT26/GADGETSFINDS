import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/anker-maggo-power-bank";
const AMAZON = "https://www.amazon.com/Anker-Certified-Ultra-Fast-MagSafe-Compatible-Portable/dp/B0CFDQ9QH5?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "Anker MagGo Power Bank 10K: Specs and Tips",
    description: "Anker MagGo Power Bank 10K (A1654): Qi2 15W magnetic charging, a 27W USB-C port, a smart display and a fold-out stand. Who it suits, drawbacks and options.",
    kind: "powerbank",
    ogImage: "https://www.gadgets-finds.com/og/card/anker-maggo-power-bank",
    cardTitle: "Anker MagGo Power Bank 10K (Qi2)",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/powerbank.svg",
  "category": "Power",
  "name": "Anker MagGo Power Bank 10K (Qi2)",
  "headings": {
    "whoFor": "Who this is built for",
    "goodFit": "A good match if you",
    "skipIf": "Probably not if you",
    "specs": "What Anker publishes",
    "details": "Capacity, quirks and the stand",
    "strengths": "Why I'd pick it",
    "drawbacks": "Why I might not",
    "alternatives": "Other ways to solve it",
    "tips": "Setup and care"
  },
  "intro": "Anker's MagGo 10K (model A1654) is a 10,000mAh battery that magnets onto the back of a MagSafe iPhone. It charges wirelessly over Qi2 at up to 15W, has one USB-C port, a small screen that reads out percentage and time to full, and a stand that folds out of the back.",
  "short": "This is the pick if you want one battery that is more than a rescue. The screen and stand are the interesting part, and the capacity is real. It's also 250 g, so I wouldn't want it on my phone in a pocket all day. If thin matters more than capacity, the UGREEN MagFlow Air is the better call.",
  "whoFor": "iPhone owners who spend long days away from sockets and also like to prop the phone up. Think trains, planes, conference days, or a hotel desk where you want to watch something while it tops up. If you've got an Android phone, Anker itself says it isn't compatible, so that settles it. And if all you need is 30% extra, this is more battery and more weight than you require.",
  "goodFit": [
    "Carry a bag, so 250 g isn't a big problem",
    "Want a battery with a readable percentage instead of four dots",
    "Watch video or take calls on a propped-up phone",
    "Own an iPhone 12 or newer"
  ],
  "skipIf": [
    "Want a pack that disappears on the back of the phone",
    "Use an Android phone",
    "Need to charge two wired things at once. There's one port"
  ],
  "specs": [
    [
      "Capacity",
      "10,000mAh, 3.85V, 38.5Wh"
    ],
    [
      "Wireless output",
      "Qi2 certified, 15W max"
    ],
    [
      "USB-C output",
      "5V/3A or 9V/3A, so up to 27W"
    ],
    [
      "USB-C input",
      "5V/3A or 9V/2.22A, so about 20W"
    ],
    [
      "Recharge time",
      "About 165 minutes (Anker)"
    ],
    [
      "Size",
      "107.3 × 68.8 × 19.8 mm"
    ],
    [
      "Weight",
      "250 g (8.82 oz)"
    ],
    [
      "Extras",
      "Screen, foldable stand, pass-through charging, 60 cm USB-C cable"
    ],
    [
      "Not included",
      "No trickle mode, no flashlight (Anker's own table)"
    ],
    [
      "Phones Anker lists",
      "iPhone 15, 14, 13 and 12 series"
    ]
  ],
  "specsNote": "From Anker's US product page, including its FAQ, and the A1654 user guide. Everything is the maker's own numbers. Anker's own FAQ says to expect an effective 6,000 to 7,000mAh once conversion losses are taken out.",
  "strengths": [
    [
      "Real capacity",
      "38.5Wh is enough for more than a full iPhone charge, even after Anker's own 30 to 45% loss estimate."
    ],
    [
      "The display",
      "It shows percentage and recharge time. After four-LED packs, that matters more than it sounds."
    ],
    [
      "The stand",
      "Built-in, folds away."
    ],
    [
      "Wired fast charging",
      "Up to 27W out of the USB-C port."
    ]
  ],
  "drawbacks": [
    [
      "Heavy",
      "250 g and 19.8 mm thick. It makes the phone feel like a brick."
    ],
    [
      "Wireless drops to 5W while USB-C is in use",
      "Anker says so in its FAQ."
    ],
    [
      "Single port",
      "One USB-C. No second device at the same time."
    ],
    [
      "Takes nearly three hours to refill",
      "Anker quotes 165 minutes."
    ],
    [
      "No trickle mode",
      "Some earbuds and trackers draw so little current they're cut off. Anker lists trickle as 'N'."
    ],
    [
      "Android not supported",
      "Anker states it plainly."
    ]
  ],
  "alternatives": [
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "UGREEN MagFlow Air 5000mAh",
      "text": "half the capacity at about half the weight, with a trickle mode that this Anker doesn't have."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "for laptops, tablets and long trips where phone-only isn't enough."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "if all you wanted was the kickstand."
    },
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W charger",
      "text": "refill this pack and a laptop from one plug."
    }
  ],
  "tips": [
    "Use Apple's magnetic cases or something thin. Anker says avoid cases thicker than 2.5 mm.",
    "Update iOS first. Anker names 17.4 and 17.2 as the minimums.",
    "If the phone sticks at 80%, that's iOS pausing for heat. Let it cool.",
    "Use the cable when you're in a hurry. It's quicker and wastes less energy.",
    "Keep it in your cabin bag on flights. At 38.5Wh it's under the usual 100Wh limit."
  ],
  "faq": [
    {
      "q": "How many charges is that actually?",
      "a": "Anker says to expect roughly 6,000 to 7,000mAh of usable power after losses. That's more than one full iPhone charge, though how many more depends on the phone."
    },
    {
      "q": "Will the screen eat the battery?",
      "a": "Anker doesn't say. It's a small display and I'd expect the effect to be minor."
    },
    {
      "q": "Does it work with the iPhone 17?",
      "a": "Anker's page lists the 12 through 15 series. Newer phones should work, since they use the same magnet layout, but that's inference."
    },
    {
      "q": "Is it allowed on a plane?",
      "a": "At 38.5Wh it's under the usual 100Wh carry-on limit. Pack it in the cabin, not checked luggage."
    },
    {
      "q": "Can I charge the pack and my phone together?",
      "a": "Anker lists pass-through charging, so yes. Remember that wireless output drops to 5W whenever the USB-C port is in use."
    }
  ],
  "sources": [
    {
      "label": "Anker: MagGo Power Bank (10K) product page and specs",
      "url": "https://www.anker.com/products/a1654-maggo-10000mah-qi2-power-bank-magsafe-compatible"
    },
    {
      "label": "Anker: MagGo Power Bank (10,000mAh, 15W) user guide (A1654)",
      "url": "https://ankertechnologycompanyltd.my.site.com/ankerenexternal/s/article/Anker-MagGo-Power-Bank-10-000mAh-15W-User-Guide-A1654-2024-08-14-034034"
    }
  ],
  "details": [
    "The 10,000mAh label is the number on the cells. Anker's own FAQ says energy loss in the cells and conversion circuitry is 30% to 45%, so a full pack delivers an estimated 6,000 to 7,000mAh. That's an honest figure, and it's why 10K doesn't mean three phone charges. Think comfortably more than one full phone charge, not three.",
    "One quirk worth knowing before you buy: Anker says that if the USB-C port is charging something, the wireless output drops to 5W. So you can't run a cable to your earbuds and still get 15W magnetically. If you pass through a wall charger to refill the bank while the phone charges, check how it behaves.",
    "The stand is the reason to choose this over a plain pack. It folds flat when not in use, and holds the phone for video or calls. It also adds weight behind the phone, so on a soft surface like a bed I'd expect it to get top-heavy. On a table it should be fine.",
    "Anker lists iPhone 12 to 15 on its page. Newer iPhones have the same magnets and Qi2, so they should attach and charge, but that's my inference from the standard, not an Anker statement. For the 12 to 13 series, Anker says you need iOS 17.4 or later (iPhone 12) or 17.2 or later (13 and up) to get the full 15W and the charging indicator."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
