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
  "intro": "Anker's MagGo Power Bank 10K (model A1654) is a 10,000mAh magnetic battery that snaps to the back of a MagSafe iPhone, charges it wirelessly at up to 15W through Qi2, and folds out a small stand so the phone can stay upright while it charges. A small screen on the side shows how much charge is left.",
  "short": "If you want one magnetic battery that can refill a modern iPhone roughly once and a half to twice, show you exactly how much charge is left, and prop the phone up for video, the MagGo 10K is a strong, well-documented pick. If you mainly want something thin for a pocket, a 5,000mAh slim pack is easier to carry.",
  "whoFor": "The MagGo 10K suits iPhone owners who are away from a wall outlet for long days: commuters, travellers, students and anyone who films or streams on the phone. Qi2 certification means the magnets line up the charging coil the same way Apple's MagSafe does, so charging is faster and more consistent than older magnetic packs that only managed 7.5W. The built-in stand also makes it handy on a plane tray or a desk, where you can watch something while the phone tops up.",
  "goodFit": [
    "use a MagSafe iPhone (iPhone 12 or newer, not mini models for the best fit)",
    "want a charge level you can read at a glance instead of four LEDs",
    "like propping the phone up for video calls or streaming",
    "also want a USB-C port to charge earbuds or a second device"
  ],
  "skipIf": [
    "want the thinnest, lightest pack possible",
    "use an Android phone without magnets or a magnetic case",
    "mostly need to charge a laptop or tablet",
    "already carry a 20,000mAh brick and want to keep one battery"
  ],
  "specs": [
    [
      "Capacity",
      "10,000mAh (38.5Wh, 3.85V)"
    ],
    [
      "Wireless output",
      "Qi2 certified, up to 15W"
    ],
    [
      "USB-C output",
      "Up to 27W (5V⎓3A / 9V⎓3A)"
    ],
    [
      "USB-C input",
      "Up to about 20W (5V⎓3A / 9V⎓2.22A)"
    ],
    [
      "Recharge time",
      "About 165 minutes (Anker figure)"
    ],
    [
      "Size",
      "107.3 × 68.8 × 19.8 mm (4.22 × 2.71 × 0.78 in)"
    ],
    [
      "Weight",
      "250 g (8.82 oz)"
    ],
    [
      "Extras",
      "Smart display, fold-out stand, pass-through charging, 60 cm USB-C cable in the box"
    ],
    [
      "Compatibility listed by Anker",
      "iPhone 15, 14, 13 and 12 series"
    ]
  ],
  "specsNote": "Figures are from Anker's product page and user guide for model A1654. Real-world refills depend on the phone, the case and temperature.",
  "strengths": [
    [
      "Qi2 speed and alignment",
      "Certified Qi2 charging at up to 15W lines the coils up magnetically, so the phone charges faster and wastes less energy as heat than unaligned pads."
    ],
    [
      "A display that actually helps",
      "The side screen shows battery percentage and estimated time to full, which takes the guesswork out of whether the pack will last the day."
    ],
    [
      "Built-in stand",
      "The fold-out stand holds the phone in landscape or portrait for video, recipes or navigation without an extra accessory."
    ],
    [
      "Wired fast charging too",
      "The single USB-C port can push up to 27W to a phone, earbuds or a small tablet and doubles as the input for recharging the bank."
    ],
    [
      "Pass-through charging",
      "You can charge the bank and the phone at the same time from one wall charger, handy in hotel rooms with few outlets."
    ]
  ],
  "drawbacks": [
    [
      "Heavy for a pocket",
      "At 250 g and nearly 2 cm thick, it noticeably adds bulk to the phone; it is better in a bag or jacket pocket."
    ],
    [
      "Wireless is slower than wired",
      "Even at 15W, wireless charging is less efficient than a cable, so you will get fewer full refills from the 10,000mAh cell than the number suggests."
    ],
    [
      "Only one port",
      "There is one USB-C port, so you cannot charge two wired devices at once."
    ],
    [
      "Slow-ish to refill",
      "With about 20W input, Anker quotes around 2 hours 45 minutes for a full recharge."
    ]
  ],
  "alternatives": [
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "UGREEN MagFlow Air 5000mAh",
      "text": "half the capacity but only 8.6 mm thick and about half the weight, for people who want a pocket-friendly top-up."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "our wider guide if you also need to charge a laptop or several devices."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "if what you really want is the stand and card storage rather than extra battery."
    },
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W charger",
      "text": "a compact wall charger that can refill this bank and a laptop at the same time."
    }
  ],
  "tips": [
    "Remove thick or non-magnetic cases. Anker recommends magnetic cases no thicker than about 2.5 mm for reliable wireless charging.",
    "If the phone stops at 80%, it is usually iOS protecting the battery when it gets warm; let it cool and charging resumes.",
    "Use the USB-C cable when you need speed, for example before a flight; it is faster and more efficient than wireless.",
    "Recharge the bank with a 20W or stronger USB-C charger to get Anker's quoted recharge time.",
    "For air travel, 38.5Wh is well under the common 100Wh carry-on limit, but keep it in your cabin bag, not checked luggage."
  ],
  "faq": [
    {
      "q": "How many times can the Anker MagGo 10K charge an iPhone?",
      "a": "It depends on the model and on whether you charge wirelessly or by cable. Wireless charging loses some energy as heat, so expect roughly one and a half full charges for a recent standard iPhone and fewer for a Pro Max; a cable gets you more."
    },
    {
      "q": "Does it work with iPhone 16 or iPhone 17?",
      "a": "Anker's page lists the iPhone 12 to 15 series. Newer iPhones keep MagSafe magnets and Qi2 support, so they attach and charge, but check Anker's current compatibility list for any model-specific notes."
    },
    {
      "q": "Can I use it with an Android phone?",
      "a": "Only with a magnetic ring or magnetic case, and the phone needs Qi or Qi2 wireless charging. The USB-C port works with any USB-C phone."
    },
    {
      "q": "Is it allowed on planes?",
      "a": "At 38.5Wh it is below the usual 100Wh limit for power banks in carry-on bags. Power banks are generally not allowed in checked luggage, and some airlines restrict in-flight use, so check your airline's rules."
    },
    {
      "q": "Does the screen drain the battery?",
      "a": "The display turns on briefly when the bank is in use or when you press the button, so its effect on capacity is small."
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
    "The 10,000mAh figure is the capacity of the cells inside at 3.85V. Every power bank loses some energy converting that to the voltage a phone needs, and wireless charging loses more as heat, so the energy that reaches your iPhone is noticeably less than the label. That is normal and applies to every brand; it is why a 10,000mAh magnetic pack gives roughly one and a half refills to a typical iPhone rather than three.",
    "Qi2 is the open wireless standard built on Apple's MagSafe magnet layout. A Qi2-certified pack like this one aligns itself on the phone and can deliver up to 15W, twice the 7.5W that older magnetic packs offered to iPhones. Newer Qi2.2 products can reach 25W on the latest iPhones; this model tops out at 15W, which is still quick enough to add a meaningful charge during a coffee break.",
    "Anker's stand folds flat into the back when not in use. In practice it is most useful in landscape for video or in portrait for FaceTime and recipes. Because the bank is fairly heavy, it can make a phone top-heavy on soft surfaces like a bed, so it works best on a table."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
