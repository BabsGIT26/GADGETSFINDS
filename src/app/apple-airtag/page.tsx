import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/apple-airtag";
const AMAZON = "https://www.amazon.com/Apple-AirTag-2nd-Generation-Precision/dp/B0GJTFXNRX?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "Apple AirTag 2nd Gen: Specs and Who It Suits",
    description: "Apple AirTag 2nd generation: longer Precision Finding range, a louder speaker, IP67 and a swappable CR2032. What changed, who it suits, drawbacks and options.",
    kind: "tracker",
    ogImage: "https://www.gadgets-finds.com/og/card/apple-airtag",
    cardTitle: "Apple AirTag (2nd generation)",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/tracker.svg",
  "category": "Tracking",
  "name": "Apple AirTag (2nd generation)",
  "headings": {
    "whoFor": "Is it for you",
    "goodFit": "A smart buy if you",
    "skipIf": "A poor fit if you",
    "specs": "What Apple lists",
    "details": "How it finds things, and where it can't",
    "strengths": "What's better this time",
    "drawbacks": "What hasn't changed",
    "alternatives": "Other ways to not lose things",
    "tips": "Getting it set up"
  },
  "intro": "Apple's second-generation AirTag arrived in January 2026 in the same coin shape as the original. Inside, it has a newer Ultra Wideband chip, a louder speaker and an upgraded Bluetooth chip. It reports its position through Apple's Find My network, which means other people's iPhones do the legwork when yours is out of range.",
  "short": "If you own an iPhone, this is still the default tracker, and the update is more than cosmetic. The finding arrow works from farther away and the chime is easier to hear. If you use Android, forget it. And if you already own a first-gen AirTag that works fine, I wouldn't rush to replace it.",
  "whoFor": "iPhone people who lose keys, bags or suitcases. The headline improvement, longer Precision Finding range, only applies with an iPhone 15 or newer or iPhone Air; Apple excludes the 16e and 17e. Older iPhones still locate the tag, with the earlier range. A household that mixes iPhone and Android is a poor fit, because only Apple devices can set one up.",
  "goodFit": [
    "Use an iPhone, ideally a recent one",
    "Want a battery you can swap yourself",
    "Check luggage on flights and want to share its location with an airline",
    "Lose things in big spaces where range matters"
  ],
  "skipIf": [
    "Use Android as your main phone",
    "Want a tracker for a wallet slot. This one is 8 mm thick",
    "Hate buying a holder. There's no keyring hole",
    "Want real-time GPS for a pet or a car"
  ],
  "specs": [
    [
      "Size",
      "31.9 mm across, 8.0 mm thick"
    ],
    [
      "Weight",
      "11.8 g"
    ],
    [
      "Water and dust",
      "IP67, 1 m for up to 30 minutes"
    ],
    [
      "Battery",
      "User-replaceable CR2032"
    ],
    [
      "Radios",
      "Second-generation Ultra Wideband, upgraded Bluetooth, NFC for Lost Mode"
    ],
    [
      "Precision Finding",
      "Up to 50% farther than the previous generation (iPhone 15 or later, iPhone Air, not 16e or 17e)"
    ],
    [
      "Speaker",
      "50% louder, audible from up to 2x farther (Apple)"
    ],
    [
      "Requires",
      "iPhone on iOS 26 or iPad on iPadOS 26, plus an Apple Account"
    ],
    [
      "Apple Watch",
      "Precision Finding on Series 9 or later and Ultra 2 or later, watchOS 26.2.1"
    ],
    [
      "Temperature",
      "-20 to 60°C operating"
    ]
  ],
  "specsNote": "All from Apple's newsroom post of January 2026 and Apple Support's tech specs page for the 2nd-generation AirTag. These are Apple's own figures.",
  "strengths": [
    [
      "Precision Finding range",
      "The most meaningful upgrade, though only with a recent iPhone."
    ],
    [
      "A louder chime",
      "Apple says 50% louder. Good news for keys under cushions."
    ],
    [
      "Find My network",
      "Hard to beat for reach in cities."
    ],
    [
      "Replaceable battery",
      "A CR2032 from a shop, no charging."
    ],
    [
      "Share Item Location",
      "Useful for luggage."
    ]
  ],
  "drawbacks": [
    [
      "iPhone only",
      "Android phones can only warn you about unknown tags."
    ],
    [
      "No keyring hole",
      "Plan to buy a holder."
    ],
    [
      "8 mm thick",
      "Awkward in wallets."
    ],
    [
      "Not live tracking",
      "Update frequency depends on passing Apple devices."
    ]
  ],
  "alternatives": [
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "KeySmart SmartCard Gen 3",
      "text": "a card-shaped tracker for wallets. It's the one to get if the AirTag's thickness is the problem."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "a few small carry items to pair with it."
    },
    {
      "href": "/led-keychain-light",
      "name": "RovyVon Aurora A8 keychain light",
      "text": "hangs on the same ring."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "cards that stay on the phone instead of the wallet."
    }
  ],
  "tips": [
    "Update to iOS 26 first. Apple lists it as a requirement.",
    "Turn on Lost Mode the minute something goes missing. Anyone who taps the tag with an NFC phone sees your message.",
    "If a new battery doesn't work, try a different brand. Some coin cells have a coating that blocks contact.",
    "Keep it away from small children. A coin cell is a swallowing hazard."
  ],
  "faq": [
    {
      "q": "What's actually new?",
      "a": "A second-gen Ultra Wideband chip for up to 50% more Precision Finding range, a speaker 50% louder, upgraded Bluetooth, and Precision Finding on a supported Apple Watch."
    },
    {
      "q": "Does it work with an iPhone 14?",
      "a": "It works with phones that run iOS 26. The longer range needs an iPhone 15 or newer, or an iPhone Air, per Apple's footnote."
    },
    {
      "q": "Can I use one with Android?",
      "a": "No. Android phones can warn you if an unknown AirTag is traveling with you, but they can't set one up."
    },
    {
      "q": "Can I drop it in water?",
      "a": "Apple rates it IP67, which means up to 1 metre for 30 minutes. It's not made for swimming."
    },
    {
      "q": "How does it help with lost luggage?",
      "a": "Share Item Location gives an airline a temporary link to the tag's position. Apple says it expires after seven days."
    }
  ],
  "sources": [
    {
      "label": "Apple Newsroom: Apple introduces new AirTag (January 2026)",
      "url": "https://www.apple.com/newsroom/2026/01/apple-introduces-new-airtag-with-expanded-range-and-improved-findability/"
    },
    {
      "label": "Apple Support: AirTag (2nd generation) tech specs",
      "url": "https://support.apple.com/en-us/126203"
    }
  ],
  "details": [
    "The arrow on your iPhone comes from Ultra Wideband. The chip measures distance and direction to the tag. Apple says the second-gen chip lets Precision Finding start from up to 50 percent farther away than before. In practice that's the difference between hunting for a bag across a car park with just a sound, or already having an arrow pointing at it.",
    "When the tag isn't near your phone, Find My takes over. Passing Apple devices detect the tag over Bluetooth and report an approximate location, anonymously, back to you. It works well where there are lots of people. In a remote place, updates can be hours apart. This isn't a live GPS tracker, and Apple says it's meant for objects, not people or pets.",
    "Share Item Location is the feature I'd actually remember. You can give an airline a temporary link to your bag's position. Apple quotes SITA as saying airlines using it saw baggage delays fall by 26 percent. That's Apple's press release, relaying a third party, so take it as indicative. The link expires after seven days.",
    "Some practical gaps. No hole for a keyring, so budget for a holder. At 8 mm it's too fat for a slim wallet. And Apple's page doesn't spell out battery life as a figure; the footnote just says it varies, so don't plan around an exact number."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
