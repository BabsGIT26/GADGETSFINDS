import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/ytt-touchscreen-cleaner";
const AMAZON = "https://www.amazon.com/Touchscreen-Cleaner-Versatile-Cleaners-Microfiber/dp/B07MB8P28S?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "YTT Touchscreen Cleaner Spray: How to Use It",
    description: "YTT touchscreen cleaner: a pocket spray with a built-in microfiber cloth for phone, tablet, laptop and car screens. Who it suits, safe cleaning tips, limits.",
    kind: "cleaner",
    cardTitle: "YTT Touchscreen Cleaner Spray and Cloth",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/cleaner.svg",
  "category": "Screen Care",
  "name": "YTT Touchscreen Cleaner Spray and Cloth",
  "intro": "The YTT touchscreen cleaner is a small two-in-one bottle: a cleaning spray on one end and a microfiber cloth built into the cap. It is made for wiping fingerprints and smudges off phones, tablets, laptop screens and car touchscreens, and is small enough for a bag, desk drawer or car door pocket.",
  "short": "If you want a simple way to keep phone and car screens clean on the go, a pocket spray with a built-in cloth is convenient and cheap. The key is using it the right way: spray onto the cloth, not the screen, and wipe gently. For heavy grime, a wider separate microfiber cloth works better than the small built-in pad.",
  "whoFor": "It suits commuters who want a clean phone screen, drivers who share a car touchscreen, parents dealing with sticky tablets and anyone who works at a laptop all day. The all-in-one design means you always have both the liquid and the cloth together.",
  "goodFit": [
    "want a cleaner you can carry in a bag or car",
    "clean phone, tablet and car screens often",
    "want the cloth and spray in one piece",
    "prefer a gentle cleaner to wipes"
  ],
  "skipIf": [
    "need to clean large TVs or monitors often",
    "want disinfecting wipes for hard surfaces",
    "prefer to use only a dry microfiber cloth",
    "want a refillable glass bottle"
  ],
  "specs": [
    [
      "Format",
      "Pocket spray bottle with microfiber cloth in the cap"
    ],
    [
      "Use on",
      "Phones, tablets, laptops, car touchscreens and other electronics"
    ],
    [
      "Colour",
      "Grey (as listed)"
    ],
    [
      "Size",
      "Compact, pocket and bag size"
    ],
    [
      "Cloth",
      "Built-in microfiber pad"
    ]
  ],
  "specsNote": "Details from the linked YTT listing. We could not find an official YTT product page, so ingredient and volume details should be checked on the packaging.",
  "details": [
    "Screen makers recommend a gentle approach. Apple's cleaning guidance, for example, says to use a soft, lint-free cloth, avoid abrasive materials and avoid spraying cleaners directly onto a device. The safe way to use any screen spray is to mist it onto the cloth, then wipe the screen, so no liquid runs into ports, speaker grilles or the edges of a laptop display.",
    "Most smudges on a phone are skin oil. A slightly damp microfiber cloth lifts oil better than a dry one, which mostly spreads it around. Wipe in straight lines or small circles with light pressure, then buff with a dry part of the cloth. Avoid kitchen roll and tissues, which can leave lint and fine scratches on coatings.",
    "Car touchscreens often have anti-glare coatings that can be damaged by household glass cleaners containing ammonia or alcohol in high concentration. A screen-specific spray used on a cloth is gentler. Check your car manual for any specific advice and clean the screen when the car is off and the screen is cool."
  ],
  "strengths": [
    [
      "Two in one",
      "Spray and cloth in one piece, so you always have both."
    ],
    [
      "Pocket-sized",
      "Fits a bag, glovebox or desk drawer."
    ],
    [
      "Works on many screens",
      "Phones, tablets, laptops and car displays."
    ],
    [
      "Cheaper than wipes",
      "One bottle lasts many cleanings."
    ],
    [
      "Gentler than household cleaners",
      "Made for screens rather than glass or kitchens."
    ]
  ],
  "drawbacks": [
    [
      "Small cloth",
      "The built-in pad is small for big laptop screens or TVs."
    ],
    [
      "Cloth gets dirty",
      "It needs washing or replacing over time."
    ],
    [
      "Limited listing details",
      "Volume and ingredients are not clearly published online."
    ],
    [
      "Not a disinfectant",
      "It cleans smudges; it is not a disinfecting wipe."
    ]
  ],
  "alternatives": [
    {
      "href": "/mini-electric-air-duster",
      "name": "Fanttik B10 Pro Max air duster",
      "text": "blow dust out of keyboards and ports before wiping screens."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "more small desk and car gadgets."
    },
    {
      "href": "/usb-c-cable-organizer",
      "name": "UGREEN magnetic cable clips",
      "text": "tidy the desk while you are cleaning it."
    },
    {
      "href": "/best-cheap-tablets-under-150",
      "name": "Best cheap tablets under $150",
      "text": "tablets that will thank you for a clean screen."
    }
  ],
  "tips": [
    "Turn off the device or car screen before cleaning; smudges are easier to see on a black screen.",
    "Spray onto the cloth, not directly onto the screen.",
    "Wipe gently; pressing hard does not clean better and can damage coatings.",
    "Wash the microfiber cloth in warm water without fabric softener, and let it air dry.",
    "Keep the bottle out of hot cars in summer for long periods."
  ],
  "faq": [
    {
      "q": "Is it safe for iPhone and iPad screens?",
      "a": "Use it the way device makers recommend for any cleaner: spray onto the soft cloth, not the screen, wipe gently and keep liquid away from openings. Check the packaging for ingredients."
    },
    {
      "q": "Can I use it on a car touchscreen?",
      "a": "Yes, it is listed for car touchscreens. Spray onto the cloth and wipe gently, with the screen off and cool. Check your car manual for any specific advice."
    },
    {
      "q": "Can I use it on a laptop or TV screen?",
      "a": "It works on laptop screens and small displays. For big TVs, a larger separate microfiber cloth is easier."
    },
    {
      "q": "Does it disinfect?",
      "a": "It is a screen cleaner for smudges and fingerprints, not a disinfectant."
    },
    {
      "q": "How do I clean the cloth?",
      "a": "Rinse or wash the microfiber in warm water without fabric softener and let it dry fully before putting it back."
    }
  ],
  "sources": [
    {
      "label": "Apple Support: How to clean your Apple products",
      "url": "https://support.apple.com/en-us/103258"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
