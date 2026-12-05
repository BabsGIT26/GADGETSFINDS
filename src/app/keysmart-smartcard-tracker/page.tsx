import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/keysmart-smartcard-tracker";
const AMAZON = "https://www.amazon.com/KeySmart-SmartCard-MFI-Certified-Compatible-Rechargeable/dp/B0G7NB2MH9?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "KeySmart SmartCard Gen 3 Wallet Tracker",
    description: "KeySmart SmartCard Gen 3: a 1.8 mm rechargeable wallet tracker for Apple Find My or Google Find Hub, with Qi charging and IPX8. Fit, drawbacks and tips.",
    kind: "tracker",
    ogImage: "https://www.gadgets-finds.com/og/card/keysmart-smartcard-tracker",
    cardTitle: "KeySmart SmartCard Gen 3 Wallet Tracker",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/tracker.svg",
  "category": "Tracking",
  "name": "KeySmart SmartCard Gen 3 Wallet Tracker",
  "intro": "The KeySmart SmartCard Gen 3 is a credit-card-sized tracker just 1.8 mm thick, made to sit in a wallet card slot. It recharges on any standard Qi wireless charging pad and, depending on the version, links to Apple's Find My or Google's Find Hub network so you can see where your wallet is on a map.",
  "short": "If your wallet is the thing you most often misplace, a card tracker fits where a coin-shaped tag cannot. The SmartCard Gen 3 is thin, waterproof and rechargeable, with KeySmart quoting up to 11 months per charge. Before you buy, check which network the listing supports: the Amazon listing linked here is labelled for Android and Google Find Hub, so iPhone users should look for the Find My version.",
  "whoFor": "This card is for people who carry a slim wallet or card holder and want to find it if it slips out of a bag or is left in a taxi. Because it is the size of a bank card, it disappears into the wallet instead of making a bump like an 8 mm round tag. KeySmart says the card links to one phone at a time and works with either Find My or Find Hub. Android use needs units marked Works with Android and a phone on Android 9 or later.",
  "goodFit": [
    "want to track a wallet, passport holder or card case",
    "prefer recharging once or twice a year over buying coin batteries",
    "want a waterproof tracker that survives a wash cycle scare",
    "use a phone that matches the version you buy (Find My or Find Hub)"
  ],
  "skipIf": [
    "need one tracker that works on both iPhone and Android in the same household",
    "want left-behind alerts on Android (KeySmart says Find Hub does not offer them)",
    "do not own a Qi wireless charger (none in the box)",
    "want to track keys, where a small round tag fits better"
  ],
  "specs": [
    [
      "Thickness",
      "1.8 mm (about two bank cards)"
    ],
    [
      "Battery",
      "150mAh rechargeable, up to 11 months per charge (KeySmart figure)"
    ],
    [
      "Charging",
      "Qi wireless pad, about 4 hours for a full charge; charger not included"
    ],
    [
      "Water resistance",
      "IPX8"
    ],
    [
      "Bluetooth range",
      "Up to 200 ft (60 m)"
    ],
    [
      "Chip",
      "KeySmart Atlas Gen 3"
    ],
    [
      "Networks",
      "Apple Find My or Google Find Hub, depending on version; links to one phone"
    ],
    [
      "Android requirement",
      "Android 9 or later, Works with Android labelled units"
    ],
    [
      "Not compatible with",
      "Apple Watch chargers"
    ]
  ],
  "specsNote": "Specs from KeySmart's SmartCard product page and help-centre spec sheet. Battery life depends on how often the card is located and used.",
  "strengths": [
    [
      "Wallet-friendly shape",
      "At 1.8 mm it fits a card slot and leaves no visible bulge, unlike round trackers."
    ],
    [
      "Rechargeable on any Qi pad",
      "No coin batteries to buy; drop it on the same pad you use for your phone a couple of times a year."
    ],
    [
      "Waterproof",
      "The IPX8 rating means rain, spills and even a trip through a washing machine are less of a worry."
    ],
    [
      "Uses big finding networks",
      "Find My and Find Hub use nearby phones to report its location, so it is not limited to Bluetooth range."
    ],
    [
      "Faster chip",
      "KeySmart says the Atlas Gen 3 chip connects more reliably and uses about 30% less power than earlier versions."
    ]
  ],
  "drawbacks": [
    [
      "Pick the right version",
      "Each card works with one network; the listing linked here is the Android version, so check before ordering if you use an iPhone."
    ],
    [
      "No Precision Finding arrow",
      "It relies on Bluetooth and the network map, not Ultra Wideband, so you will not get the AirTag-style on-screen arrow."
    ],
    [
      "Feature gaps on Android",
      "KeySmart notes that Find Hub does not support left-behind alerts."
    ],
    [
      "Charger sold separately",
      "You need your own Qi pad, and Apple Watch chargers will not work."
    ]
  ],
  "alternatives": [
    {
      "href": "/apple-airtag",
      "name": "Apple AirTag (2nd generation)",
      "text": "better for keys and bags on iPhone, with Ultra Wideband Precision Finding and a replaceable battery."
    },
    {
      "href": "/magnetic-phone-stand-wallet",
      "name": "ESR magnetic wallet stand",
      "text": "keeps up to five cards stuck to your iPhone, so the phone and the cards travel together."
    },
    {
      "href": "/best-mini-gadgets-under-30",
      "name": "Best mini gadgets under $30",
      "text": "more small everyday-carry ideas."
    },
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "UGREEN MagFlow Air 5000mAh",
      "text": "its Qi2 charging face can also be handy for topping up phones on the go."
    }
  ],
  "tips": [
    "Check the listing title or box for Find My or Works with Android before you buy, and buy the version that matches your phone.",
    "Charge the card fully before setup; KeySmart quotes about four hours on a Qi pad.",
    "Put it in the same slot every time so you do not mistake it for a bank card.",
    "Set a calendar reminder to recharge every few months instead of waiting for a low-battery warning.",
    "If you change phones, remove the card from your account first so it can be linked to the new phone."
  ],
  "faq": [
    {
      "q": "Does the KeySmart SmartCard work with iPhone and Android?",
      "a": "Each card works with one network: Apple Find My or Google Find Hub. KeySmart says Android use needs units labelled Works with Android and Android 9 or later. The Amazon listing linked on this page is the Android version."
    },
    {
      "q": "How long does the battery last?",
      "a": "KeySmart quotes up to 11 months on a charge from the 150mAh battery. Frequent ringing and locating will shorten that."
    },
    {
      "q": "How do I charge it?",
      "a": "Place it on any standard Qi wireless charging pad for about four hours. A charger is not included, and Apple Watch chargers are not compatible."
    },
    {
      "q": "Is it waterproof?",
      "a": "It is rated IPX8, the highest standard rating for water, so it handles rain and accidental submersion."
    },
    {
      "q": "Can it be shared with family members?",
      "a": "It links to one phone account at a time. Find My and Find Hub each have their own sharing features; check the current options in your phone's app."
    }
  ],
  "sources": [
    {
      "label": "KeySmart: SmartCard (Gen 3) product page",
      "url": "https://www.getkeysmart.com/products/keysmart-smartcard"
    },
    {
      "label": "KeySmart help centre: SmartCard specs and compatibility",
      "url": "https://keysmart.gorgias.help"
    }
  ],
  "details": [
    "Card trackers trade some features for their shape. There is no room for an Ultra Wideband chip or a big speaker in 1.8 mm, so finding the SmartCard relies on the map in Find My or Find Hub, Bluetooth signal strength and a small built-in buzzer. For wallets that is usually enough: you can see which café or taxi it was left in, then ring it once you are close.",
    "The network choice matters. Apple's Find My uses nearby iPhones, iPads and Macs to report a tracker's position; Google's Find Hub uses nearby Android phones that have the feature turned on. Each SmartCard registers with one of these networks and one phone account. KeySmart sells versions labelled for each, and the Amazon listing on this page is the Android, Find Hub version, so iPhone users should pick the Find My listing instead.",
    "Recharging on a Qi pad is simple, but it does take about four hours to fill the 150mAh cell. KeySmart quotes up to 11 months of battery life, and the phone app warns you when it is getting low, so most people will only charge it a couple of times a year."
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
