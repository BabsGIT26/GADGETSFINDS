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
  "intro": "Apple's second-generation AirTag, announced in January 2026, keeps the same small coin shape as the original but adds a newer Ultra Wideband chip for longer-range Precision Finding, a louder speaker and upgraded Bluetooth. It works with the Find My network, which uses hundreds of millions of nearby Apple devices to report where a lost item is.",
  "short": "For iPhone owners, the 2nd-generation AirTag is the simplest way to keep track of keys, bags and luggage. It needs no charging for about a year, finds items from farther away than the first model with a recent iPhone, and plugs into Find My with no extra app. It does not work with Android phones, and it needs a holder to attach to most things.",
  "whoFor": "The AirTag is built for people already using an iPhone, and ideally a recent one. Precision Finding, the on-screen arrow that guides you to the tag, is where the new model improves the most, and that extended range needs an iPhone 15 or later or iPhone Air (Apple excludes the 16e and 17e from the longer range). Older iPhones still find the tag, just with the earlier range. If your household mixes iPhone and Android, a tracker that can choose between Find My and Google's Find Hub may suit you better.",
  "goodFit": [
    "use an iPhone and want setup with one tap",
    "lose keys, bags or luggage and want an arrow that leads you to them",
    "prefer a coin battery you can swap yourself over recharging",
    "want unknown-tracker alerts and anti-stalking protections built in"
  ],
  "skipIf": [
    "use Android as your main phone",
    "want to slip a tracker into a wallet card slot (the AirTag is 8 mm thick)",
    "do not want to buy a holder or key ring as well",
    "need live GPS tracking for a car, child or pet"
  ],
  "specs": [
    [
      "Size",
      "31.9 mm diameter × 8.0 mm thick"
    ],
    [
      "Weight",
      "11.8 g"
    ],
    [
      "Water and dust resistance",
      "IP67"
    ],
    [
      "Battery",
      "User-replaceable CR2032 coin cell"
    ],
    [
      "Wireless",
      "Second-generation Ultra Wideband chip, upgraded Bluetooth, NFC for Lost Mode"
    ],
    [
      "Precision Finding range",
      "Up to 50% farther than 1st gen with iPhone 15 or later or iPhone Air (not iPhone 16e or 17e), iOS 26"
    ],
    [
      "Speaker",
      "About 50% louder, audible up to 2× farther (Apple figures)"
    ],
    [
      "Apple Watch",
      "Precision Finding on Apple Watch Series 9, Ultra 2 or later with watchOS 26.2.1"
    ],
    [
      "Network",
      "Apple Find My"
    ]
  ],
  "specsNote": "Specs and requirements are from Apple's January 2026 newsroom announcement and Apple Support's AirTag (2nd generation) tech specs page.",
  "strengths": [
    [
      "Better Precision Finding",
      "The newer UWB chip extends the range where your iPhone can point you directly to the tag, which matters in big rooms, car parks and airports."
    ],
    [
      "Louder speaker",
      "Apple says the speaker is about 50% louder and can be heard from up to twice as far away, helpful when keys are under a cushion."
    ],
    [
      "Huge finding network",
      "Find My uses nearby Apple devices to report a lost AirTag's location anonymously, which works well in towns and cities."
    ],
    [
      "No charging routine",
      "A standard CR2032 battery typically lasts around a year and costs little to replace."
    ],
    [
      "Privacy protections",
      "Unknown-tracker alerts on iPhone and Android help stop AirTags being used to follow people."
    ]
  ],
  "drawbacks": [
    [
      "iPhone only",
      "You need an Apple device to set up and locate an AirTag; Android phones can only detect unknown tags."
    ],
    [
      "No built-in loop",
      "There is no hole for a key ring, so most people buy a holder, which adds to the cost."
    ],
    [
      "Too thick for wallets",
      "At 8 mm it creates a bulge in slim wallets; card-shaped trackers fit better there."
    ],
    [
      "Not real-time GPS",
      "Location updates depend on nearby Apple devices, so remote areas can show old locations."
    ]
  ],
  "alternatives": [
    {
      "href": "/keysmart-smartcard-tracker",
      "name": "KeySmart SmartCard Gen 3",
      "text": "a 1.8 mm rechargeable card tracker for wallets, available in versions for Find My or Google Find Hub."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "small everyday-carry ideas, including accessories that pair well with a tracker."
    },
    {
      "href": "/led-keychain-light",
      "name": "RovyVon Aurora A8 keychain light",
      "text": "a good companion on the same key ring if you want a light as well as a tracker."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "if your main worry is losing cards, keeping them on the phone is another option."
    }
  ],
  "tips": [
    "Update to iOS 26 or later before setup to get the new Precision Finding range and features.",
    "Turn on Lost Mode in Find My as soon as something goes missing, so anyone who taps the AirTag with an NFC phone sees your message.",
    "Use Share Item Location to give an airline a temporary link if checked luggage is delayed.",
    "Some CR2032 batteries have a bitter coating that can stop them making contact; if a new battery does not work, try another brand.",
    "Keep AirTags out of reach of small children because the coin battery is dangerous if swallowed."
  ],
  "faq": [
    {
      "q": "What is new in the 2nd-generation AirTag?",
      "a": "Apple lists a second-generation Ultra Wideband chip for up to 50% more Precision Finding range with supported iPhones, a speaker about 50% louder, upgraded Bluetooth, and Precision Finding from a supported Apple Watch."
    },
    {
      "q": "Does the new AirTag work with older iPhones?",
      "a": "Yes, it works with iPhones that support the current iOS, but the longer Precision Finding range needs iPhone 15 or later or iPhone Air, excluding iPhone 16e and 17e."
    },
    {
      "q": "Can I use an AirTag with Android?",
      "a": "No. Android phones can detect an unknown AirTag travelling with them, but you need an Apple device to set one up and find it."
    },
    {
      "q": "How long does the battery last and can I replace it?",
      "a": "It uses a standard CR2032 coin cell that you can replace yourself. Battery life depends on use; about a year is typical for coin-cell trackers. Find My warns you when it is low."
    },
    {
      "q": "Is the AirTag waterproof?",
      "a": "It is rated IP67, which covers dust and immersion in shallow water for a short time. It is not meant for swimming or long submersion."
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
    "Precision Finding uses Ultra Wideband radio to measure the distance and direction between your iPhone and the tag, then shows an arrow and the distance on screen. The second-generation chip extends that range by up to 50% with supported iPhones, which means the arrow appears sooner when you are hunting for keys across a large house or a bag on a busy luggage belt. With older iPhones you still get the Find My map and the sound, just not the extra range.",
    "When an AirTag is out of Bluetooth range of your devices, it relies on the Find My network. Any nearby Apple device can pick up its signal and report the location to you, encrypted and anonymous. That works very well in cities and airports and less well in remote places, where updates can be hours apart. It is not a live GPS tracker and is not designed for tracking people or pets in real time.",
    "The AirTag has no hole or loop of its own. Apple and many other brands sell key rings, luggage tags and adhesive holders; budget for one when you buy the tag. Apple's FineWoven key ring is shown in the launch photos, but any holder made for the AirTag shape fits the new model."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
