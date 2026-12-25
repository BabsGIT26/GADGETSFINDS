import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/phone-cooler-ice-card";
const ASIN = "B0F4D7M75J";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "Black Shark FunCooler 5 Phone Cooler Guide",
    description: "Black Shark FunCooler 5: a magnetic 20W Peltier phone cooler with a 6,500 RPM fan, clips for non-magnetic phones and RGB lights. Who it suits, specs, drawbacks.",
    kind: "gadget",
    ogImage: "https://www.gadgets-finds.com/og/card/phone-cooler-ice-card",
    cardTitle: "Black Shark FunCooler 5 Magnetic Phone Cooler",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/gadget.svg",
  "category": "Cooling",
  "name": "Black Shark FunCooler 5 Magnetic Phone Cooler",
  "headings": {
    "whoFor": "The honest audience",
    "goodFit": "Makes sense if you",
    "skipIf": "Probably not worth it if you",
    "specs": "BR50 at a glance",
    "details": "How it works, and what the numbers hide",
    "strengths": "What's good",
    "drawbacks": "What's less good",
    "alternatives": "Other gear on the site",
    "tips": "Setup advice"
  },
  "intro": "Black Shark's FunCooler 5 (model BR50) clamps onto the back of your phone and cools it with a thermoelectric Peltier plate and a small fan. It sticks by magnet to MagSafe-style iPhones, and non-magnetic phones get spring-loaded clip arms. It needs a cable to a power source the whole time.",
  "short": "A Peltier cooler like this does one specific job well: it keeps a phone from throttling during long gaming sessions, streams or hot-car navigation. It isn't an everyday add-on. It's thick, it's tethered, and the manual wants a 27W charger. If you play casually, skip it.",
  "whoFor": "Mobile gamers who play demanding titles for an hour or more, and streamers who film for a while. Phones slow themselves down when they get hot, and you notice that as dropping frame rates and a dimmer screen. Cooling the back of the case delays that. Anyone else will find the cable and bulk annoying within a day.",
  "goodFit": [
    "Play long sessions of graphics-heavy games",
    "Stream or record from the phone",
    "Have a MagSafe iPhone, or a phone 66 to 85 mm wide for the clips"
  ],
  "skipIf": [
    "Mostly play puzzle or casual games",
    "Don't want to hold a phone with a cable and a 27 mm slab on the back",
    "Game in humid rooms with a cold plate against a phone",
    "Expect wireless charging to keep working"
  ],
  "specs": [
    [
      "Cooling",
      "20W Peltier (TEC) plate, up to 35°C drop claimed"
    ],
    [
      "Fan",
      "7 blades, up to 6,500 RPM"
    ],
    [
      "Mounting",
      "Magnet for iPhone 12 and newer, clips for 66 to 85 mm wide phones (per listing)"
    ],
    [
      "Modes",
      "Starts in overclock mode, one press switches to mute mode"
    ],
    [
      "Lighting",
      "18 RGB lights, three effect settings"
    ],
    [
      "Airflow",
      "Vents at top and bottom"
    ],
    [
      "Size and weight",
      "27 mm thick, about 85 g (retail listings vary slightly)"
    ],
    [
      "Power",
      "USB-C. Manual says a 27W or higher adapter and a 3A or higher cable"
    ],
    [
      "App",
      "Optional app (per manual) for settings"
    ]
  ],
  "specsNote": "Taken from the BR50 user manual (ManualsLib copy), a reseller listing, and Black Shark's product page, which is thin. The 35°C figure is Black Shark's number and likely describes the plate under no load, not your phone's processor.",
  "details": [
    "How it works: current across a Peltier plate moves heat from one face to the other. The cold side touches your phone. The hot side gets blown off by the fan. That's a very different thing from a plain clip-on fan, which can only push room-temperature air around.",
    "The 35°C drop claim deserves a pinch of salt. It's the plate temperature, not the chip. A phone's processor will end up cooler, but by less, and it depends a lot on the case and what you're running.",
    "Power is the part people overlook. The manual calls for a 27W or higher adapter and a 3A cable, while the listing marketing mentions a 20W plate. If you plug it into a weak charger or a small power bank, don't expect full cooling. And a power bank will drain much faster than it would charge a phone, because the plate eats power the entire time.",
    "Condensation is a physics issue with any Peltier cooler. A cold surface in humid air gathers moisture. I haven't found a maker statement on how it handles this, so I'd take the case off, play in a dry room, and let the plate warm up before sliding the phone into a pocket."
  ],
  "strengths": [
    [
      "Real active cooling",
      "Peltier plus fan can pull the back of the phone well below room temperature, which a fan-only clip can't."
    ],
    [
      "Fits more than iPhones",
      "Magnet for MagSafe, clips for the rest."
    ],
    [
      "Mute mode",
      "One press drops the fan noise for streaming."
    ],
    [
      "Fan vents point away from your hands",
      "Air goes out the top and bottom, not into your palms."
    ]
  ],
  "drawbacks": [
    [
      "It's wired",
      "No battery inside. You hold a phone with a cable dangling off the back."
    ],
    [
      "Big power ask",
      "The manual wants a 27W adapter, which is more than many people have lying around."
    ],
    [
      "27 mm thick",
      "It's a gaming rig, not an accessory you leave on."
    ],
    [
      "Blocks wireless charging",
      "Plate and fan sit exactly where the coil is."
    ],
    [
      "Condensation risk",
      "I couldn't find the maker saying how it handles this."
    ]
  ],
  "alternatives": [
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "for playing away from a wall socket. Though a Peltier plate will drain it quickly."
    },
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 65W charger",
      "text": "one plug can run the cooler and charge a laptop or a second device."
    },
    {
      "href": "/best-ps5-accessories-2026",
      "name": "Best PS5 accessories",
      "text": "if you'd rather game on a console and stop fighting phone heat."
    },
    {
      "href": "/best-phones-2026",
      "name": "Best phones of 2026",
      "text": "worth a look if your current phone throttles every time you play."
    }
  ],
  "tips": [
    "Use a 27W-plus charger and a 3A cable, the way the manual says.",
    "Take thick or bulky cases off so the plate touches the phone.",
    "In a humid room, check the plate for dampness before bagging it.",
    "Press once to go quiet when you don't need maximum cooling."
  ],
  "faq": [
    {
      "q": "What charger does it need?",
      "a": "The manual says 27W or above with a 3A cable. Some listings mention 20W, which is the plate's rating. I'd follow the manual."
    },
    {
      "q": "Does it work on Android?",
      "a": "Yes. The clip arms are listed for phones from 66 to 85 mm wide. Use them if your phone isn't magnetic."
    },
    {
      "q": "Will games run faster?",
      "a": "No. It only helps the phone hold its normal top speed for longer instead of slowing down as it heats up."
    }
  ],
  "sources": [
    {
      "label": "Black Shark: FunCooler 5 product page",
      "url": "https://global.blackshark.com/products/black-shark-funcooler-5"
    },
    {
      "label": "ManualsLib: Black Shark FunCooler 5 user manual (operation page)",
      "url": "https://www.manualslib.com/manual/4590147/Black-Shark-Funcooler-5.html?page=9"
    },
    {
      "label": "FastChannel: Black Shark FunCooler 5 (BR50) listing",
      "url": "https://fastchannel.co/products/black-shark-funcooler-5-br50"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
