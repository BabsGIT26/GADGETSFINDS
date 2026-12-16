import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/keysmart-smartcard-tracker";
const ASIN = "AE-UGREEN-FINDER-CARD";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "Wallet Tracker Card: UGREEN Smart Finder Tracker Card",
    description: "A card-shaped Bluetooth tracker for a wallet: the UGREEN Smart Finder tracker card, sold by UGREEN's own AliExpress store. What to check before buying, who it suits and alternatives.",
    kind: "tracker",
    ogImage: "https://www.gadgets-finds.com/og/card/keysmart-smartcard-tracker",
    cardTitle: "UGREEN Smart Finder Tracker Card",
  });
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/tracker.svg",
  "category": "Tracking",
  "name": "UGREEN Smart Finder Tracker Card",
  "headings": {
    "whoFor": "Who this is for",
    "goodFit": "Why you'd want one",
    "skipIf": "Why you might not",
    "specs": "What I could confirm",
    "details": "What to check on the listing",
    "strengths": "What it gets right",
    "drawbacks": "Limits",
    "alternatives": "Other ways to avoid losing things",
    "tips": "Sensible habits"
  },
  "intro": "This page used to be about the KeySmart SmartCard Gen 3. I found no genuine brand-store listing for that tracker on AliExpress, so it now covers a card-shaped tracker that UGREEN sells through its own store there: the UGREEN Smart Finder tracker card, listed as a dual system model.",
  "short": "A card-shaped tracker solves the problem a round tag has, which is that it won't slide into a wallet slot. This one is sold by UGREEN's own store and has more than 10,000 sales. I could not confirm its thickness, battery or which finding networks it supports, so check those on the listing before ordering.",
  "whoFor": "Someone who loses a slim wallet and wants a tracker that fits in a card slot. Before buying, confirm on the listing that it works with your phone.",
  "goodFit": [
    "Carry a slim wallet and want to find it",
    "Prefer a flat card to a round tag",
    "Want to buy from the brand's own store"
  ],
  "skipIf": [
    "Cannot confirm from the listing that it works with your phone",
    "Need an on-screen arrow to the item",
    "Want a tracker for keys or luggage, where a round tag is fine"
  ],
  "specs": [
    ["Form", "Card, for a wallet"],
    ["Store", "Ugreen Official Store"],
    ["Listing title", "UGREEN Smart Finder Dual System Tracker Card"],
    ["Thickness, battery, networks", "Not confirmed; check the listing"]
  ],
  "specsNote": "Only the listing title, store and sales count were confirmed. Thickness, battery life and supported networks were not, so check them on the listing.",
  "details": [
    "The listing title says dual system. That suggests it works with more than one finding network, but I could not confirm which ones, so do not assume it supports your phone until the listing says so.",
    "For comparison, Cult of Mac and iGeeksBlog reviewed UGREEN's square Smart Finder and say it works only with Apple Find My and uses a replaceable CR2032 battery. The card may be different, so treat those details as background only.",
    "Card trackers are usually thin, but I have not confirmed the thickness of this one. If your wallet is tight, check the dimensions on the listing."
  ],
  "strengths": [
    ["Card shape", "Fits where a round tag does not."],
    ["Brand store", "Sold by UGREEN's own store."],
    ["Popular listing", "More than 10,000 sales and a 4.9 rating on the listing."]
  ],
  "drawbacks": [
    ["Specs not confirmed", "Thickness, battery and networks need checking."],
    ["Phone compatibility", "Confirm it supports your phone."]
  ],
  "alternatives": [
    {
      "href": "/apple-airtag",
      "name": "UGREEN Smart Finder for iPhone",
      "text": "a square Find My tracker for keys and bags."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets",
      "text": "small chargers, hubs, cables and trackers."
    }
  ],
  "tips": [
    "Check the supported phones and networks on the listing.",
    "Check the thickness if your wallet is tight.",
    "Pair it and test the alert at home before travelling with it."
  ],
  "faq": [
    {
      "q": "Does the tracker card work with Android?",
      "a": "I could not confirm that. The listing says dual system, so check the supported networks on the listing."
    },
    {
      "q": "Is it sold by UGREEN?",
      "a": "The listing is in the Ugreen Official Store on AliExpress."
    }
  ],
  "sources": [
    {
      "label": "Cult of Mac: UGREEN Smart Finder tracker review (square model, for background)",
      "url": "https://www.cultofmac.com/reviews/ugreen-finetrack-smart-finder-review"
    },
    {
      "label": "iGeeksBlog: UGREEN Smart Finder review (square model, for background)",
      "url": "https://www.igeeksblog.com/ugreen-smart-finder-review/"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
