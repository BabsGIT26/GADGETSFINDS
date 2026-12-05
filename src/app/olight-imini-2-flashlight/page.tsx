import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/olight-imini-2-flashlight";
const AMAZON = "https://www.amazon.com/OLIGHT-Rechargeable-Keychain-Flashlight-Emergencies/dp/B0C54ZH8WW?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "OLIGHT imini 2 Keychain Light: Specs, Tips",
    description: "OLIGHT imini 2: a tiny 50-lumen rechargeable keychain light that switches on when pulled from its magnetic cap and charges by USB-A plug. Fit and drawbacks.",
    kind: "flashlight",
    ogImage: "https://www.gadgets-finds.com/og/card/olight-imini-2-flashlight",
    cardTitle: "OLIGHT imini 2 Rechargeable Keychain Light",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/flashlight.svg",
  "category": "EDC",
  "name": "OLIGHT imini 2 Rechargeable Keychain Light",
  "intro": "The OLIGHT imini 2 is one of the simplest keychain lights you can buy. Pull the aluminium body off its magnetic cap and it turns on at 50 lumens; put it back and it turns off. The cap stays on your keys and hides a USB plug, so you recharge the light by plugging it straight into a USB-A port.",
  "short": "If you want a light you will actually carry every day, the imini 2 is hard to beat for simplicity: no buttons, no modes, no cables. It is bright enough for keyholes, bags and short walks to the car, and it sticks to metal surfaces. It is not for long outdoor use: one mode and about an hour of runtime per charge.",
  "whoFor": "The imini 2 suits people who want a just-in-case light on their keys without thinking about modes or batteries: commuters, students, parents and older relatives who find button sequences fiddly. The magnetic base also makes it useful for quick jobs, such as sticking it under a car bonnet or on a fuse box while you work.",
  "goodFit": [
    "want the simplest possible keychain light",
    "need light for keyholes, bags and short walks",
    "like charging without a cable",
    "want something to stick to metal while you work"
  ],
  "skipIf": [
    "need more than about an hour of light",
    "want brighter or dimmer modes",
    "only have USB-C ports on your devices",
    "want a light for camping or long hikes"
  ],
  "specs": [
    [
      "Output",
      "50 lumens, single mode"
    ],
    [
      "Beam distance",
      "21 m (68 ft)"
    ],
    [
      "Runtime",
      "About 60 minutes"
    ],
    [
      "Battery",
      "Built-in 10180 lithium-ion, 80mAh"
    ],
    [
      "Charging",
      "USB-A plug in the magnetic cap, about 60 minutes to full"
    ],
    [
      "Size",
      "2.17 in long, 0.59 in body diameter"
    ],
    [
      "Weight",
      "0.69 oz (about 20 g)"
    ],
    [
      "Body",
      "Aluminium, 1.5 m drop resistance"
    ],
    [
      "Switch",
      "Turns on when detached from the magnetic cap"
    ]
  ],
  "specsNote": "Specs from OLIGHT's imini 2 product page and the imini 2 user manual.",
  "details": [
    "The imini 2's design is its main feature. Most tiny lights have a small button or a twist head that can be hard to use with cold fingers. Here the magnet in the cap acts as the switch: separate the two parts and the light comes on. That also means it cannot accidentally switch on in a pocket, as long as the body stays docked.",
    "50 lumens sounds modest next to lights that claim hundreds, but for close-range tasks it is plenty and avoids blinding glare. The 21-metre beam distance is enough to light a path or check the far side of a room. The trade-off is runtime: the tiny 80mAh battery gives roughly an hour, so top it up every few weeks if you use it often.",
    "The built-in USB plug is the older USB-A type. That is convenient with laptops, car ports and wall chargers that still have USB-A, but if all your gear is USB-C, you will need a small adapter. OLIGHT quotes about an hour for a full charge."
  ],
  "strengths": [
    [
      "No buttons to learn",
      "Detach to turn on, reattach to turn off, which anyone can use in the dark."
    ],
    [
      "Cable-free charging",
      "The USB plug lives in the cap, so you never need to find a cable."
    ],
    [
      "Tiny and light",
      "About 20 g and just over 2 inches long, it disappears on a key ring."
    ],
    [
      "Magnetic base",
      "Sticks to steel surfaces for hands-free light."
    ],
    [
      "Tough aluminium body",
      "OLIGHT rates it for 1.5 m drops."
    ]
  ],
  "drawbacks": [
    [
      "Single mode",
      "No low mode to stretch runtime, and no high mode for longer distances."
    ],
    [
      "Short runtime",
      "About an hour per charge."
    ],
    [
      "USB-A only",
      "USB-C-only laptops and chargers need an adapter."
    ],
    [
      "Cap can be misplaced",
      "If you take the body off and set it down, the cap stays on your keys and the light can wander."
    ]
  ],
  "alternatives": [
    {
      "href": "/led-keychain-light",
      "name": "RovyVon Aurora A8",
      "text": "much brighter, with red, white and UV sidelights, for people who want more capability."
    },
    {
      "href": "/apple-airtag",
      "name": "Apple AirTag (2nd generation)",
      "text": "keep track of the keys the light hangs on."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "other small gadgets at a similar price."
    },
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "KeySmart SmartCard Gen 3",
      "text": "a slim tracker for your wallet."
    }
  ],
  "tips": [
    "Charge it fully when it arrives; a full charge takes about an hour.",
    "Top it up every few weeks if you use it often, since the battery is small.",
    "Use the magnet to stick it on a car, fridge or toolbox when you need both hands.",
    "Keep a small USB-C to USB-A adapter on your keys or in your bag if your laptop only has USB-C.",
    "Do not leave it plugged into a hot car charger all day in summer."
  ],
  "faq": [
    {
      "q": "How do you turn on the OLIGHT imini 2?",
      "a": "Pull the light body off the magnetic cap and it switches on. Put it back on the cap to turn it off."
    },
    {
      "q": "How long does it last on a charge?",
      "a": "About 60 minutes at its single 50-lumen output, according to OLIGHT."
    },
    {
      "q": "How do I charge it?",
      "a": "The cap has a USB-A plug. Plug it into a USB-A port; a full charge takes about an hour. USB-C ports need an adapter."
    },
    {
      "q": "Is it waterproof?",
      "a": "OLIGHT highlights drop resistance and an aluminium body for the imini 2. Treat it as splash-resistant and avoid submerging it."
    },
    {
      "q": "Is 50 lumens bright enough?",
      "a": "For keyholes, bags, under seats and short walks, yes. For trails or searching large areas, choose a brighter light."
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
