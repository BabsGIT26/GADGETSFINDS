import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/apple-airtag";
const ASIN = "AE-UGREEN-BT-TRACKER-IOS";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "AirTag Alternative: UGREEN Smart Finder Tracker for iPhone",
    description: "Looking for an AirTag alternative? The UGREEN Smart Finder works with Apple Find My, uses a replaceable CR2032 battery and costs less. Who it suits, drawbacks and options.",
    kind: "tracker",
    ogImage: "https://www.gadgets-finds.com/og/card/apple-airtag",
    cardTitle: "UGREEN Smart Finder Tracker",
  });
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/tracker.svg",
  "category": "Tracking",
  "name": "UGREEN Smart Finder (iOS)",
  "headings": {
    "whoFor": "Is it for you",
    "goodFit": "A smart buy if you",
    "skipIf": "A poor fit if you",
    "specs": "What reviewers list",
    "details": "How it compares with an AirTag",
    "strengths": "The good",
    "drawbacks": "The catch list",
    "alternatives": "Neighbouring picks",
    "tips": "Living with it"
  },
  "intro": "This page used to be about the Apple AirTag. Apple products have no genuine brand-store listing on AliExpress, so it now covers a tracker that UGREEN sells through its own store there and that works with Apple's Find My network: the UGREEN Smart Finder for iPhone and iPad.",
  "short": "If you use an iPhone and want a cheap way to keep track of keys or a bag, the UGREEN Smart Finder does the basic job through the Find My app. It lacks the ultra-wideband chip that lets an AirTag point you in the right direction, so you find things by Bluetooth signal and the map instead.",
  "whoFor": "iPhone, iPad or Mac owners who want Find My tracking for keys, luggage or a bag without paying for an AirTag. It is not for Android users, because reviewers say it works only with Apple devices.",
  "goodFit": [
    "Use an iPhone or iPad and already use the Find My app",
    "Want a tracker for keys, a bag or luggage",
    "Want a replaceable battery"
  ],
  "skipIf": [
    "Use an Android phone",
    "Want precise directional finding like an AirTag with ultra-wideband",
    "Need a card shape for a wallet (see the tracker card guide)"
  ],
  "specs": [
    ["Network", "Apple Find My, iOS 14.5 or later"],
    ["Size (Cult of Mac)", "36 x 36 x 7.4 mm, slightly larger than an AirTag"],
    ["Battery", "Replaceable CR2032, about 24 months"],
    ["Bluetooth", "5.0"],
    ["Ultra-wideband", "No"],
    ["Android", "Not supported"]
  ],
  "specsNote": "Details are from Cult of Mac and iGeeksBlog reviews of the UGREEN Smart Finder. Check the listing for the exact model and pack size.",
  "details": [
    "Cult of Mac describes the standard Smart Finder as a compact square, 36 x 36 x 7.4 mm, with a lanyard hole for keys or bags. It works only with Apple's Find My network.",
    "iGeeksBlog says setup is simple: open Find My and pair it. Once paired you can see its location, use Lost Mode, and get notified when another Apple device passes near it, because it uses the Find My network.",
    "The main gap against an AirTag is precision. iGeeksBlog notes there is no ultra-wideband, so you rely on Bluetooth signal strength and the map rather than an arrow pointing to the item."
  ],
  "strengths": [
    ["Works with Find My", "Uses the same app and network as an AirTag."],
    ["Replaceable battery", "A CR2032 rated for about two years."],
    ["Lanyard hole", "Easy to attach to keys or a bag."]
  ],
  "drawbacks": [
    ["Apple only", "No Android support."],
    ["No ultra-wideband", "No directional finding."],
    ["Slightly larger than an AirTag", "Per Cult of Mac."]
  ],
  "alternatives": [
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "UGREEN Smart Finder tracker card",
      "text": "a card-shaped tracker for a wallet."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets",
      "text": "small chargers, hubs, cables and trackers."
    }
  ],
  "tips": [
    "Attach it with the lanyard hole or a holder.",
    "Turn on Lost Mode if the item goes missing.",
    "Replace the CR2032 when the battery runs low."
  ],
  "faq": [
    {
      "q": "Does the UGREEN Smart Finder work with Android?",
      "a": "No. Cult of Mac and iGeeksBlog say it works only with Apple Find My."
    },
    {
      "q": "Does it have Precision Finding?",
      "a": "No. It has no ultra-wideband, so you use Bluetooth signal strength and the map."
    },
    {
      "q": "What battery does it use?",
      "a": "A replaceable CR2032, rated for about two years."
    }
  ],
  "sources": [
    {
      "label": "Cult of Mac: UGREEN Smart Finder tracker review",
      "url": "https://www.cultofmac.com/reviews/ugreen-finetrack-smart-finder-review"
    },
    {
      "label": "iGeeksBlog: UGREEN Smart Finder review",
      "url": "https://www.igeeksblog.com/ugreen-smart-finder-review/"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
