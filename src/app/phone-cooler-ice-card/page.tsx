import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/phone-cooler-ice-card";
const AMAZON = "https://www.amazon.com/dp/B0F4D7M75J?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "Black Shark FunCooler 5 Phone Cooler Guide",
    description: "Black Shark FunCooler 5: a magnetic 20W Peltier phone cooler with a 6,500 RPM fan, clips for non-magnetic phones and RGB lights. Who it suits, specs, drawbacks.",
    kind: "gadget",
    ogImage: "https://www.gadgets-finds.com/og/card/phone-cooler-ice-card",
    cardTitle: "Black Shark FunCooler 5 Magnetic Phone Cooler",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/gadget.svg",
  "category": "Cooling",
  "name": "Black Shark FunCooler 5 Magnetic Phone Cooler",
  "intro": "The Black Shark FunCooler 5 (BR50) is a clip-on phone cooler for mobile gaming and streaming. It uses a 20W Peltier (thermoelectric) plate to pull heat out of the back of the phone and a 6,500 RPM fan to blow it away, attaching by magnet to MagSafe iPhones or with spring clips to other phones.",
  "short": "If your phone gets hot and slows down during long gaming sessions, livestreams or navigation in a hot car, an active Peltier cooler like the FunCooler 5 can keep it noticeably cooler and help it hold performance. It needs its own USB-C power from a 20W or stronger adapter or power bank, and it adds a lot of bulk, so it is a gaming accessory rather than something you leave attached.",
  "whoFor": "The FunCooler 5 is built for mobile gamers playing demanding titles, streamers and creators who record long clips, and anyone who uses a phone as a sat-nav in summer. Phones reduce their processor speed when they get hot to protect themselves, which shows up as stuttering frame rates and dimmer screens. Cooling the back of the phone delays that throttling.",
  "goodFit": [
    "play demanding mobile games for long sessions",
    "stream or record video on your phone",
    "use a MagSafe iPhone or a phone 66–85 mm wide",
    "have a 20W-plus USB-C charger or power bank to run it"
  ],
  "skipIf": [
    "want a cooler that runs without a cable",
    "play casual games for short periods",
    "want something pocketable to leave on the phone",
    "game in humid rooms where condensation could form"
  ],
  "specs": [
    [
      "Cooling",
      "20W Peltier (TEC) semiconductor plate"
    ],
    [
      "Fan",
      "4010 size, 7 blades, up to 6,500 RPM"
    ],
    [
      "Mounting",
      "12N magnet for iPhone 12 and later, plus clips for phones 66–85 mm wide"
    ],
    [
      "Modes",
      "Silent mode (about 30 dB) and Overclock mode"
    ],
    [
      "Lighting",
      "RGB lighting with selectable effects"
    ],
    [
      "Airflow",
      "Exhaust vents up and down, away from your hands"
    ],
    [
      "Size and weight",
      "60 × 60 × 27 mm, 82.5 g"
    ],
    [
      "Power",
      "USB-C, 5V; needs a 20W or stronger adapter (not included)"
    ],
    [
      "Claimed cooling",
      "Up to 35°C drop at the cooling plate (Black Shark figure)"
    ]
  ],
  "specsNote": "Specs from Black Shark's FunCooler 5 product page and listing. Real temperature drops depend on the phone, case, room temperature and game.",
  "details": [
    "A Peltier plate works by moving heat from one side of a semiconductor to the other when current flows through it. The cold side touches your phone; the hot side is cooled by the fan. That is far more effective than a plain fan clip, which can only blow room-temperature air. The 35°C figure Black Shark quotes refers to the cold plate itself, not to how much cooler the phone's processor gets, which will be less.",
    "Because the plate can get colder than the surrounding air, condensation is possible in humid conditions. Most coolers, including this one, include modes that limit how cold the plate runs. Use Silent mode in humid rooms and remove any thick case so the plate touches the phone directly, which improves cooling and reduces moisture risk.",
    "The cooler needs its own power. Black Shark recommends a USB-C adapter of at least 20W. You can run it from a power bank, but the Peltier plate draws a lot, so expect that bank to drain much faster than when charging a phone."
  ],
  "strengths": [
    [
      "Active Peltier cooling",
      "Cools well below room temperature, more effective than fan-only clips."
    ],
    [
      "Two ways to mount",
      "Magnet for MagSafe iPhones and clips for other phones."
    ],
    [
      "Quiet option",
      "Silent mode runs at about 30 dB for streaming or late-night play."
    ],
    [
      "Airflow away from hands",
      "Exhaust vents point up and down rather than into your palms."
    ],
    [
      "Light for its power",
      "82.5 g is manageable on a phone held in landscape."
    ]
  ],
  "drawbacks": [
    [
      "Needs a cable and charger",
      "No battery inside, and a 20W adapter is not included."
    ],
    [
      "Bulky",
      "27 mm thick and best removed when you put the phone away."
    ],
    [
      "Condensation risk",
      "Cold plates can collect moisture in humid rooms."
    ],
    [
      "Covers wireless charging",
      "You cannot charge wirelessly with it attached."
    ]
  ],
  "alternatives": [
    {
      "href": "/best-ps5-accessories-2026",
      "name": "Best PS5 accessories",
      "text": "for gamers who also play on a console."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a magnetic battery for long sessions when the cooler is off."
    },
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W charger",
      "text": "can power the cooler and charge the phone from one plug."
    },
    {
      "href": "/best-phones-2026",
      "name": "Best phones of 2026",
      "text": "if your current phone throttles badly, see which models handle heat better."
    }
  ],
  "tips": [
    "Remove thick cases so the cold plate touches the phone directly.",
    "Power the cooler with a 20W or stronger USB-C adapter for full cooling.",
    "Use Silent mode in humid rooms to reduce condensation.",
    "Wipe the cooling plate with a dry cloth after use.",
    "Detach the cooler before putting the phone in a pocket or bag."
  ],
  "faq": [
    {
      "q": "Does the FunCooler 5 work with Android phones?",
      "a": "Yes. Besides the magnet for MagSafe iPhones, it has clips that fit phones between 66 and 85 mm wide."
    },
    {
      "q": "Does it need to be plugged in?",
      "a": "Yes. It runs over USB-C and Black Shark recommends a 20W or stronger adapter, which is not included."
    },
    {
      "q": "Can a phone cooler cause condensation?",
      "a": "Peltier coolers can get colder than the air, so condensation is possible in humid conditions. Use the lower mode and avoid very humid rooms."
    },
    {
      "q": "Will it make my games run faster?",
      "a": "It will not make a phone faster than its maximum, but keeping it cool helps it hold top performance for longer instead of slowing down as it heats up."
    },
    {
      "q": "How loud is it?",
      "a": "Black Shark quotes about 30 dB in Silent mode. Overclock mode is louder."
    }
  ],
  "sources": [
    {
      "label": "Black Shark: FunCooler 5 product page",
      "url": "https://global.blackshark.com/products/black-shark-funcooler-5"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
