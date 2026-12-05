import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/led-keychain-light";
const AMAZON = "https://www.amazon.com/dp/B0B74V4861?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "RovyVon Aurora A8 Keychain Light Guide",
    description: "RovyVon Aurora A8 4th gen: a 650-lumen USB-C keychain flashlight with coloured sidelights and a pocket clip. Who it suits, key specs, drawbacks and tips.",
    kind: "flashlight",
    ogImage: "https://www.gadgets-finds.com/og/card/led-keychain-light",
    cardTitle: "RovyVon Aurora A8 Keychain Flashlight (4th gen)",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/flashlight.svg",
  "category": "EDC",
  "name": "RovyVon Aurora A8 Keychain Flashlight (4th gen)",
  "intro": "The RovyVon Aurora A8 is a finger-length keychain flashlight that packs up to 650 lumens from a built-in rechargeable battery, plus a strip of coloured sidelights along the body. It charges over USB-C, has a pocket clip, and on the version linked here adds red, white and UV sidelights with a magnetic clip and tail for hands-free use.",
  "short": "The Aurora A8 is for people who want far more light than a basic keychain torch and like the extra tools that sidelights bring: red light to keep night vision, UV for spotting stains or checking notes, and a soft glow for tents. It is small and rechargeable, but the 650-lumen burst is short and the body gets warm, so think of it as a very capable pocket light, not a replacement for a full-size flashlight.",
  "whoFor": "Everyday-carry fans, campers, dog walkers, mechanics and anyone who often digs through dark bags or car footwells will get the most out of the A8. The main LED handles the everyday tasks, while the sidelights cover jobs where a bright white beam is wrong: red for reading a map at night without dazzling yourself, UV for pet stains, scorpions or checking banknotes. RovyVon sells several sidelight layouts and two main LED options (cool white or high-CRI neutral white), so check which version a listing ships before you buy.",
  "goodFit": [
    "want a bright light that fits on a key ring",
    "would use red or UV light for camping, pets or inspection work",
    "like USB-C charging instead of buying batteries",
    "want a magnetic tail to stick the light to a car or toolbox"
  ],
  "skipIf": [
    "want a light that runs at full brightness for a long time",
    "prefer a simple single-mode light with no button sequences to learn",
    "want a metal body (the A8 is polycarbonate)",
    "need a weapon-mounted or long-throw search light"
  ],
  "specs": [
    [
      "Max output",
      "Up to 650 lumens (short burst)"
    ],
    [
      "Main LED options",
      "6500K cool white (high output) or 5000K neutral white, CRI above 90"
    ],
    [
      "Sidelights",
      "Layouts such as UV/red/warm, warm/UV/warm, or amber/red/blue; the Amazon listing here has red, white and UV"
    ],
    [
      "Battery",
      "330mAh built-in rechargeable"
    ],
    [
      "Charging",
      "USB-C"
    ],
    [
      "Runtime",
      "Up to 72 hours on the lowest setting (RovyVon figure)"
    ],
    [
      "Body",
      "Polycarbonate with pocket clip"
    ],
    [
      "Controls",
      "Single button with lockout and momentary-on"
    ],
    [
      "Water resistance",
      "IPX6 on the Amazon listing"
    ]
  ],
  "specsNote": "Specs are from RovyVon's Aurora A8 product page; the sidelight layout, magnetic clip and IPX6 rating come from the linked Amazon listing for this version.",
  "strengths": [
    [
      "Very bright for its size",
      "650 lumens is far beyond typical keychain lights, enough to light a car park or a trail for a moment."
    ],
    [
      "Useful sidelights",
      "Red, UV and warm sidelights add real functions, from preserving night vision to spotting stains or fluorescent marks."
    ],
    [
      "Lockout mode",
      "Locking the button stops it switching on in a pocket and draining the battery."
    ],
    [
      "USB-C charging",
      "Charges from the same cable as most phones and laptops."
    ],
    [
      "High-CRI option",
      "The neutral-white version shows colours more naturally, which helps for wiring, first aid or reading labels."
    ]
  ],
  "drawbacks": [
    [
      "Short turbo time",
      "Like all tiny lights, it steps down from maximum output quickly to manage heat and the small 330mAh battery."
    ],
    [
      "Learning curve",
      "Several modes and sidelights share one button, so expect to read the manual."
    ],
    [
      "Plastic body",
      "The polycarbonate shell is light and lets the glow show through, but scratches more easily than aluminium."
    ],
    [
      "Version confusion",
      "Sidelight layouts and LED options vary by listing, so check the exact variant."
    ]
  ],
  "alternatives": [
    {
      "href": "/olight-imini-2-flashlight",
      "name": "OLIGHT imini 2",
      "text": "a much simpler, smaller 50-lumen light that turns on when you pull it off its magnetic cap."
    },
    {
      "href": "/apple-airtag",
      "name": "Apple AirTag (2nd generation)",
      "text": "pairs well on the same key ring if you also want to find lost keys."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "more pocket gadgets in a similar price range."
    },
    {
      "href": "/mini-electric-air-duster",
      "name": "Fanttik B10 Pro Max air duster",
      "text": "another rechargeable tool with a built-in light for desk and car cleaning."
    }
  ],
  "tips": [
    "Turn on lockout before putting the light in a pocket or bag.",
    "Use the lowest main mode or a sidelight for most tasks; it stretches runtime to days.",
    "Charge it after a long session of high output; the small battery empties quickly at full power.",
    "Do not shine UV light into eyes, and keep it away from children.",
    "If you need a light mostly for reading or first aid, pick the high-CRI neutral-white version."
  ],
  "faq": [
    {
      "q": "How long does the RovyVon A8 last on a charge?",
      "a": "RovyVon quotes up to 72 hours on the lowest setting. Higher modes use the 330mAh battery much faster, and the 650-lumen burst lasts only a short time before stepping down."
    },
    {
      "q": "What are the sidelights for?",
      "a": "Red helps keep your night vision and is less disturbing to others, UV makes pet stains and some markings glow, and warm or amber light gives a soft area glow for tents or reading."
    },
    {
      "q": "Is the Aurora A8 waterproof?",
      "a": "The linked Amazon listing gives IPX6, which covers strong water jets and rain. It is not rated for submersion."
    },
    {
      "q": "How does it charge?",
      "a": "Through a USB-C port on the light, using a standard USB-C cable."
    },
    {
      "q": "Which main LED should I choose?",
      "a": "The 6500K cool-white version is brighter, while the 5000K high-CRI version shows colours more accurately. The listing tells you which one you are buying."
    }
  ],
  "sources": [
    {
      "label": "RovyVon: Aurora A8 keychain flashlight with sidelights (4th generation)",
      "url": "https://www.rovyvon.com/products/aurora-a8-keychain-flashlight-with-sidelights-4th-generation"
    }
  ],
  "details": [
    "Lumen numbers on tiny flashlights are peak figures. A light the size of a finger cannot shed the heat of 650 lumens for long, so the A8, like its rivals, drops to a lower level after a short burst. In practice the lower and medium modes are what you will use most of the time, and the high mode is there for a quick look across a dark field or car park.",
    "The sidelights are what set the Aurora series apart. They run on the same battery but at much lower power, which is why RovyVon can quote up to 72 hours at the lowest setting. Red light is popular with astronomers and campers because it does not ruin night vision, and UV is useful for finding pet accidents, checking security marks or spotting leaks with UV dye.",
    "RovyVon offers the A8 in several layouts, so two listings with similar names may ship different sidelight colours or a different main LED. Read the variant name carefully: the version linked here lists red, white and UV sidelights, a magnetic clip and a magnetic tail."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
