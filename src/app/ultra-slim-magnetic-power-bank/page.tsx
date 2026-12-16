import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/ultra-slim-magnetic-power-bank";
const ASIN = "AE-ORICO-KADA-MAGNETIC-PB";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "ORICO Kada Slim Magnetic Power Bank 5000mAh",
    description: "ORICO Kada magnetic power bank: a slim 5,000mAh aluminium pack with 15W magnetic wireless charging and 20W USB-C, sold by ORICO's own AliExpress store. Who it suits, specs and drawbacks.",
    kind: "powerbank",
    ogImage: "https://www.gadgets-finds.com/og/card/ultra-slim-magnetic-power-bank",
    cardTitle: "ORICO Kada Slim Magnetic Power Bank",
  });
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/powerbank.svg",
  "category": "Power",
  "name": "ORICO Kada Slim Magnetic Power Bank (5,000mAh)",
  "headings": {
    "whoFor": "Who this thin pack suits",
    "goodFit": "It makes sense if you",
    "skipIf": "Look elsewhere if you",
    "specs": "What the sources list",
    "details": "Capacity and magnets",
    "strengths": "What I like on paper",
    "drawbacks": "Where it falls short",
    "alternatives": "Other options on the site",
    "tips": "Before you rely on it"
  },
  "intro": "This page used to cover UGREEN's MagFlow Air. I found no genuine brand-store listing for that pack on AliExpress, so it now covers a slim magnetic power bank that ORICO sells through its own store there: the ORICO Kada, a 5,000mAh pack in an aluminium shell.",
  "short": "A thin 5,000mAh pack is a top-up tool, not a second battery. Expect it to rescue an evening, not carry you through a second day. If you regularly need a full phone charge on the road, buy a 10,000mAh or larger pack and accept the extra weight.",
  "whoFor": "Someone whose phone is at 25% by dinner and who hates carrying anything bulky. The Kada is built to be thin and to snap onto the back of a magnetic iPhone, so phone and battery can travel as one piece. It's a poor fit if you were hoping for lots of extra power, because 5,000mAh is what it is and wireless charging loses some of that to heat.",
  "goodFit": [
    "Use an iPhone 12 or later with magnetic charging, or a phone with a magnetic case",
    "Want a slim pack rather than a chunky one",
    "Only need a partial top-up on a bad day",
    "Want to buy from the brand's own store"
  ],
  "skipIf": [
    "Often end the day nearly empty and need more than one top-up",
    "Plan to charge a tablet or a laptop",
    "Own a phone with no magnet and no magnetic case, and don't want to use a cable"
  ],
  "specs": [
    ["Capacity", "5,000mAh"],
    ["Thickness", "0.37 inch (9to5Toys)"],
    ["Shell", "Aluminium (9to5Toys)"],
    ["Wireless output", "Up to 15W magnetic wireless charging"],
    ["USB-C output", "Up to PD 20W"],
    ["Wireless compatibility", "iPhone 12, 13, 14, 15 and 16 series (ORICO's listing text, via 9to5Toys)"],
    ["In the box", "Power bank, 0.15 m USB-C to USB-C cable, manual"],
    ["Store", "Orico Official Store"]
  ],
  "specsNote": "Capacity, outputs, compatibility and box contents come from ORICO's product text as quoted by 9to5Toys. Thickness and the aluminium shell are from 9to5Toys. These are maker figures, not independent measurements. Weight and wired input speed were not confirmed.",
  "details": [
    "The headline number is 5,000mAh, measured at the cell's internal voltage. What reaches the phone is less, and wireless charging throws away some of it as heat. My rough expectation: a useful partial charge on a standard iPhone, less on a larger Pro Max. Use the USB-C cable when you need every bit of it.",
    "9to5Toys highlights the aluminium shell and the 0.37-inch thickness, and notes battery indicators along the side. It also says the pack can charge two devices at once, one magnetically and one over USB-C.",
    "Magnets are the thing to check before ordering. ORICO's text, as quoted by 9to5Toys, recommends a MagSafe case or no case at all to get enough hold. A thick or non-magnetic case will weaken it."
  ],
  "strengths": [
    ["Slim aluminium body", "9to5Toys puts it at 0.37 inch thick, which is easy to carry with the phone."],
    ["Two ways to charge", "Magnetic wireless up to 15W, or USB-C up to PD 20W."],
    ["Brand store", "The listing is in ORICO's own AliExpress store."]
  ],
  "drawbacks": [
    ["Not much capacity", "5,000mAh won't give a full second day, and wireless charging wastes some of what it has."],
    ["Case matters", "The magnetic hold works best with a MagSafe case or no case."],
    ["Few sales so far", "The listing showed 49 sales when I checked, so there isn't much buyer feedback yet."],
    ["Unconfirmed details", "I couldn't confirm the weight or how quickly the pack itself recharges."]
  ],
  "alternatives": [
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "bigger packs, including a 20,000mAh realme bank with a built-in cable."
    },
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W charger",
      "text": "a small wall charger to refill a pack like this."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "Magnetic phone stand wallet",
      "text": "a different idea: cards and a stand on the back instead of extra battery."
    }
  ],
  "tips": [
    "Take thick or non-magnetic cases off if the hold feels weak.",
    "Use the USB-C port when you're in a hurry, since it avoids wireless losses.",
    "Keep it out of a hot car. Wireless charging is already warm work."
  ],
  "faq": [
    {
      "q": "Will it fully charge my phone?",
      "a": "Probably not once, especially over wireless. A cable gets you closer."
    },
    {
      "q": "Does it work with Android?",
      "a": "Through the USB-C port, yes, with any USB-C phone. Magnetic charging needs a phone or case with magnets."
    },
    {
      "q": "Can it go in carry-on?",
      "a": "A 5,000mAh pack is far below the usual 100Wh airline limit. Power banks go in the cabin, not checked bags. Check your airline's rules if you're unsure."
    },
    {
      "q": "Why did this page change?",
      "a": "It used to cover the UGREEN MagFlow Air. I couldn't find a genuine brand-store listing for that pack on AliExpress, so it now covers the ORICO Kada from ORICO's own store."
    }
  ],
  "sources": [
    {
      "label": "9to5Toys: ORICO Kada slim aluminium 5,000mAh MagSafe power bank",
      "url": "https://9to5toys.com/2025/09/19/orico-kada-slim-power-bank/"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
