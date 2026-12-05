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
  "intro": "The UGREEN Nexode 65W is a compact gallium nitride (GaN) wall charger with two USB-C ports and one USB-A port behind a foldable US plug. One USB-C port alone can deliver up to 65W, enough for most 13 to 14-inch laptops, while the other ports let you charge a phone and earbuds at the same time.",
  "short": "If you want one small charger in your bag for a laptop, phone and one more gadget, the Nexode 65W is a sensible, widely sold choice. It is much smaller than a typical laptop brick and the plug folds away. Just remember that the 65W is shared: plug in a second device and the laptop port drops to 45W.",
  "whoFor": "This charger suits students, remote workers and travellers who carry a USB-C laptop such as a MacBook Air, an ultrabook or a Chromebook, plus a phone. It also works well as a single desk charger for a phone, tablet and watch. UGREEN's GaN II design keeps it roughly the size of an older 20W phone charger stack, at 2.6 × 1.57 × 1.22 inches and about 0.38 lb.",
  "goodFit": [
    "charge a USB-C laptop that needs 65W or less",
    "want to replace several chargers with one",
    "travel and want a foldable plug",
    "still have one or two USB-A gadgets"
  ],
  "skipIf": [
    "use a 16-inch laptop that wants 96W or more",
    "need full laptop power while also charging a phone",
    "want a charger with a built-in cable or display",
    "travel internationally without an adapter (US plug)"
  ],
  "specs": [
    [
      "Ports",
      "2 × USB-C, 1 × USB-A"
    ],
    [
      "Max output",
      "65W from either USB-C port alone"
    ],
    [
      "USB-A max",
      "Up to 22.5W"
    ],
    [
      "Two USB-C devices",
      "Splits to about 45W + 20W"
    ],
    [
      "All three ports",
      "About 45W + 8.5W + 8.5W"
    ],
    [
      "Protocols",
      "USB Power Delivery 3.0, PPS, Quick Charge"
    ],
    [
      "Input",
      "100–240V AC, 50/60Hz (works on worldwide voltage with a plug adapter)"
    ],
    [
      "Size and weight",
      "2.6 × 1.57 × 1.22 in, about 0.38 lb"
    ],
    [
      "Plug",
      "Foldable US prongs"
    ]
  ],
  "specsNote": "Specs are from UGREEN's Nexode 65W 3-port product page and port chart; port splits can differ slightly between hardware revisions, so check the chart printed in the manual.",
  "details": [
    "The most important thing to understand with any multi-port charger is power sharing. The 65W total is available on a single USB-C port. As soon as you plug in a second device, the charger renegotiates and divides the power, typically 45W for the laptop and 20W for a phone on the second USB-C port. 45W still charges most thin laptops well, just more slowly under heavy load.",
    "GaN (gallium nitride) transistors waste less energy as heat than older silicon parts, which lets brands fit more power in a smaller box. That is why a 65W GaN charger can be close to the size of a deck of cards. It will still get warm when delivering full power for a long time; that is normal, but keep it out from under pillows or bags while charging.",
    "For laptops, the cable matters as much as the charger. Use a USB-C cable rated for at least 60W, and ideally 100W, so it does not limit charging. Many phone cables are only rated for 60W, which is fine here, but cheap cables may only carry 15W or 30W."
  ],
  "strengths": [
    [
      "Laptop-capable in a small box",
      "65W covers most 13 to 14-inch laptops, tablets and handheld game consoles."
    ],
    [
      "Three devices at once",
      "Two USB-C and one USB-A port cover new and older gadgets."
    ],
    [
      "Foldable plug",
      "The prongs fold in so they do not scratch other things in a bag."
    ],
    [
      "Wide fast-charge support",
      "PD 3.0 and PPS cover iPhones, Samsung Super Fast Charging and most Android phones."
    ],
    [
      "Worldwide voltage",
      "100–240V input means it works abroad with a simple plug adapter."
    ]
  ],
  "drawbacks": [
    [
      "Shared power",
      "With two or three devices plugged in, the laptop port drops to 45W."
    ],
    [
      "USB-A ports slow down when shared",
      "In three-port mode, the USB-A and second USB-C fall to about 8.5W each."
    ],
    [
      "Not for big laptops",
      "Large gaming or 16-inch workstation laptops want more than 65W."
    ],
    [
      "No cable included on many listings",
      "Check what is in the box; you may need a USB-C cable rated for 60W or more."
    ]
  ],
  "alternatives": [
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W",
      "text": "a smaller single-port charger if you only charge a phone, tablet or MacBook Air slowly."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a magnetic battery that this charger can refill while also charging your laptop."
    },
    {
      "href": "/usb-c-power-meter",
      "name": "USB-C power meter",
      "text": "check how many watts your devices actually draw from this charger."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "our wider guide to travel power."
    }
  ],
  "tips": [
    "Plug the laptop into the top USB-C port (usually marked C1) for the highest output, and check the port chart in the manual.",
    "If the laptop charges slowly, unplug other devices to free up the full 65W.",
    "Use a cable rated for at least 60W for laptops.",
    "Unplug the charger from the wall when you leave the house; GaN chargers draw very little idle power, but it is still good practice.",
    "Abroad, use a simple plug adapter rather than a voltage converter; the charger already handles 100–240V."
  ],
  "faq": [
    {
      "q": "Can the UGREEN Nexode 65W charge a MacBook?",
      "a": "Yes. A MacBook Air charges at full speed, and a 14-inch MacBook Pro charges more slowly than with Apple's higher-wattage adapters. For a 16-inch MacBook Pro, a 96W or 140W charger is a better match."
    },
    {
      "q": "What happens when I plug in more than one device?",
      "a": "The 65W is shared. With two USB-C devices you get about 45W plus 20W, and with all three ports about 45W, 8.5W and 8.5W, according to UGREEN's port chart."
    },
    {
      "q": "Does it fast charge iPhones and Samsung phones?",
      "a": "Yes. USB Power Delivery fast charges iPhones, and PPS supports Samsung Super Fast Charging on compatible models."
    },
    {
      "q": "Can I use it abroad?",
      "a": "The charger accepts 100–240V, so you only need a plug adapter for the local socket shape."
    },
    {
      "q": "Is a GaN charger safe?",
      "a": "Yes. GaN is simply a more efficient semiconductor material. Buy from known brands like UGREEN that list safety certifications, and avoid covering the charger while it works hard."
    }
  ],
  "sources": [
    {
      "label": "UGREEN: Nexode 65W 3-port charger product page",
      "url": "https://us.ugreen.com/products/65w-3-ports-gan-fast-charger"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
