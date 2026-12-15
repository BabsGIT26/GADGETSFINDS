import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/ugreen-nexode-mini-30w";
const AMAZON = "https://www.amazon.com/UGREEN-Charger-Foldable-Compact-Adapter/dp/B0CBJQMC9H?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "UGREEN Nexode 30W USB-C Charger Guide",
    description: "UGREEN Nexode 30W: a small single-port GaN USB-C charger with a foldable plug and PD 3.0 plus PPS fast charging for iPhone, Galaxy, Pixel and MacBook Air.",
    kind: "charger",
    cardTitle: "UGREEN Nexode 30W USB-C Charger",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/charger.svg",
  "category": "Charging",
  "name": "UGREEN Nexode 30W USB-C Charger",
  "headings": {
    "whoFor": "Check your phone first",
    "goodFit": "It's a match if you",
    "skipIf": "Pick something else if you",
    "specs": "What I could confirm",
    "details": "Why watts don't tell the whole story",
    "strengths": "What's good",
    "drawbacks": "What's missing",
    "alternatives": "Bigger or different",
    "tips": "A few habits"
  },
  "intro": "UGREEN's Nexode 30W (model 90901, also sold as CD319) is a small GaN wall charger with a single USB-C port and a folding two-prong plug. B&H puts it at 40 × 32 × 32 mm. It does USB Power Delivery 3.0 with PPS, and no cable comes in the box.",
  "short": "For phones up to the iPhone 16, an iPad or a Switch-type console, 30W is plenty and this is a very small way to get it. For the newest iPhones it falls short: Apple wants 40W or more for its fastest charging on the 17 series. Decide based on your phone, not on the 30W number.",
  "whoFor": "People who want a small second charger for a bag or desk, or who are replacing a lost phone brick. It's also a pocket-size travel charger for an iPad or a MacBook Air, as long as you accept it'll be slow. If you have an iPhone 17 or 18 Pro, read the next section first.",
  "goodFit": [
    "Own an iPhone 15 or 16, or a phone that tops out around 25W",
    "Want a spare charger that fits in a coat pocket",
    "Charge a tablet or handheld console",
    "Don't need a second port"
  ],
  "skipIf": [
    "Have an iPhone 17 or 18 Pro and want the fastest charge Apple supports",
    "Need to charge two things from one plug",
    "Want to charge a laptop at a normal speed"
  ],
  "specs": [
    [
      "Ports",
      "1 USB-C"
    ],
    [
      "Max output",
      "30W"
    ],
    [
      "PD profiles",
      "5V/3A, 9V/3A, 12V/2.5A, 15V/2A, 20V/1.5A"
    ],
    [
      "PPS",
      "3.3 to 11V at 2.7A"
    ],
    [
      "Other protocols",
      "QC 4+, QC 3.0, AFC, SCP, FCP (per distributor listing)"
    ],
    [
      "Size",
      "40 × 32 × 32 mm (B&H)"
    ],
    [
      "Plug",
      "Folding two-prong US"
    ],
    [
      "Cable",
      "Not included"
    ],
    [
      "Warranty",
      "2 years (B&H listing)"
    ]
  ],
  "specsNote": "Size, warranty and cable details are from B&H's listing for the 90901. The output profiles and protocol list come from a distributor's copy of UGREEN's spec, since I couldn't find them on a UGREEN page. B&H's 'fast charging: No' field is wrong or just unhelpful, so ignore it.",
  "details": [
    "The phone sets the pace, not the charger. A charger lists the voltage and current it can supply and the phone chooses one. So the question isn't whether 30W is a good number, it's whether your phone can use more than that. Apple's own fast-charge page is clear: iPhone 15 and 16 need only an 18W-or-higher PD adapter, while iPhone 17, 17 Pro and 17 Pro Max reach 50 percent in around 20 minutes with a 40W adapter or higher, and iPhone 18 Pro models want a 60W-capable charger.",
    "That makes the 30W Nexode a sensible match for an iPhone 15 or 16, and a half-measure for a 17 or 18. It will still charge them. It just won't reach Apple's quoted numbers. If you buy a charger for a new iPhone, I'd look at the 65W Nexode instead.",
    "PPS is what Samsung's 25W mode uses, and this charger's PPS range covers it. For Galaxy phones that support 45W, you'll get 25W. That's how Samsung phones behave on any 30W charger."
  ],
  "strengths": [
    [
      "Truly small",
      "About 40 × 32 × 32 mm, with a plug that folds flat."
    ],
    [
      "Right size for older phones",
      "18W-class phones don't gain from more."
    ],
    [
      "Cheap spare",
      "Cheap enough to leave one at work, one in a bag."
    ]
  ],
  "drawbacks": [
    [
      "Not enough for iPhone 17 or 18 Pro top speeds",
      "Apple quotes 40W or higher for its 20-minute figure."
    ],
    [
      "One port",
      "Phone and earbuds means taking turns."
    ],
    [
      "Slow for laptops",
      "Fine for a MacBook Air in a pinch."
    ],
    [
      "No cable",
      "Plan to bring a good USB-C cable."
    ]
  ],
  "alternatives": [
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W 3-port charger",
      "text": "the bigger sibling. Better for iPhone 17 and 18 Pro owners, and it handles a laptop."
    },
    {
      "href": "/usb-c-power-meter",
      "name": "USB-C power meter",
      "text": "shows what your phone is really pulling from this charger."
    },
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "UGREEN MagFlow Air 5000mAh",
      "text": "this charger refills it near its 20W input."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "for when there's no wall socket."
    }
  ],
  "tips": [
    "Check your phone's number on Apple's fast-charge page before buying.",
    "Use a decent USB-C cable. A weak one limits the whole thing.",
    "The last 20% of any charge is slow. Don't judge a charger by it.",
    "Fold the plug before it goes in a bag."
  ],
  "faq": [
    {
      "q": "Is 30W enough for an iPhone?",
      "a": "For an iPhone 15 or 16, yes. Apple says 18W or higher fast charges them. For iPhone 17 models, Apple's 20-minute figure needs 40W or more."
    },
    {
      "q": "Does it do Samsung fast charging?",
      "a": "It supports PPS, which covers Samsung's 25W mode. Phones that can take 45W will run at 25W."
    },
    {
      "q": "Can it charge a laptop?",
      "a": "A small one like a MacBook Air, slowly. A bigger laptop needs a bigger charger."
    }
  ],
  "sources": [
    {
      "label": "B&H: UGREEN Nexode 30W GaN II USB-C charger (90901)",
      "url": "https://www.bhphotovideo.com/c/product/1784019-REG/ugreen_90901_nexode_30w_usb_c_charger.html"
    },
    {
      "label": "Apple Support: Fast charge your iPhone",
      "url": "https://support.apple.com/en-us/102574"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
