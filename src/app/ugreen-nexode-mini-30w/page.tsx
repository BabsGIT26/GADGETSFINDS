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
  "intro": "The UGREEN Nexode 30W is a small GaN wall charger with one USB-C port and a foldable US plug. It delivers up to 30W through USB Power Delivery and PPS, which covers fast charging for current iPhones, Samsung Galaxy and Google Pixel phones, iPads and, more slowly, a MacBook Air.",
  "short": "For most people who only need to charge a phone or tablet, a 30W USB-C charger is the sweet spot: fast enough for nearly every phone's top wired speed, small enough for a pocket, and cheap. The Nexode 30W does that with a foldable plug and broad protocol support. It has a single port, and 30W is slow for laptops.",
  "whoFor": "This charger suits anyone replacing the charger their phone no longer ships with, students who want one for a backpack, and travellers who want something lighter than a multi-port brick. 30W is above the peak wired charging rate of most iPhones and many Android phones, so a bigger charger would not charge those phones noticeably faster.",
  "goodFit": [
    "need a fast charger for one phone or tablet",
    "want something small with a foldable plug",
    "use an iPhone, Galaxy, Pixel or iPad",
    "want a backup charger for a bag or office"
  ],
  "skipIf": [
    "need to charge two devices from one plug",
    "want to charge a MacBook Pro or gaming laptop at full speed",
    "use a Samsung phone that supports 45W Super Fast Charging 2.0 and want the absolute top speed",
    "need a charger with USB-A ports"
  ],
  "specs": [
    [
      "Ports",
      "1 × USB-C"
    ],
    [
      "Max output",
      "30W"
    ],
    [
      "USB PD voltages",
      "5V⎓3A, 9V⎓3A, 12V⎓2.5A, 15V⎓2A, 20V⎓1.5A"
    ],
    [
      "PPS",
      "3.3–11V⎓2.7A (Samsung Super Fast Charging on supported models)"
    ],
    [
      "Other protocols",
      "Quick Charge and other common fast-charge standards"
    ],
    [
      "Input",
      "100–240V AC, 50/60Hz"
    ],
    [
      "Plug",
      "Foldable US prongs"
    ],
    [
      "Technology",
      "GaN"
    ],
    [
      "Weight",
      "About 57 g (retailer spec)"
    ]
  ],
  "specsNote": "Specs from retailer and manual listings for UGREEN's Nexode 30W GaN charger (model 90901); check the label on your unit, as UGREEN sells several 30W versions.",
  "details": [
    "Phones decide how fast they charge, not the charger. A charger simply offers the voltages and currents it supports, and the phone picks the best one. Recent iPhones peak at around 25 to 30W for a short time on a cable, and many Pixel and Galaxy phones sit between 25W and 30W too. That is why a 30W charger is often all a phone needs, and why it takes about the same time as a much bigger charger.",
    "PPS (Programmable Power Supply) is part of the USB PD standard that lets the phone fine-tune voltage in small steps. Samsung's Super Fast Charging uses it, so a charger without PPS would fall back to slower charging on Galaxy phones. The Nexode 30W supports PPS up to 11V, which covers Samsung's 25W mode.",
    "It will charge a MacBook Air or an iPad Pro, just more slowly than their larger chargers, and it may not keep up while you are doing heavy work on the laptop. For a laptop as your main device, a 65W charger is the better match."
  ],
  "strengths": [
    [
      "Enough for most phones",
      "30W meets or exceeds the peak wired speed of most current phones."
    ],
    [
      "Pocket-sized with foldable plug",
      "Small GaN body and prongs that fold away."
    ],
    [
      "Wide compatibility",
      "USB PD and PPS cover iPhone, Galaxy, Pixel and iPad."
    ],
    [
      "Works abroad",
      "100–240V input means only a plug adapter is needed."
    ],
    [
      "Inexpensive backup",
      "Cheap enough to keep one at home, one at work and one in a bag."
    ]
  ],
  "drawbacks": [
    [
      "One port only",
      "You cannot charge a phone and earbuds at the same time."
    ],
    [
      "Slow for laptops",
      "Fine for a MacBook Air in a pinch, too slow for bigger laptops."
    ],
    [
      "No cable on many listings",
      "Check the box; you may need a USB-C cable."
    ],
    [
      "Not Samsung's 45W mode",
      "Galaxy models that support 45W will charge at 25W."
    ]
  ],
  "alternatives": [
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W 3-port charger",
      "text": "three ports and enough power for a laptop."
    },
    {
      "href": "/usb-c-power-meter",
      "name": "USB-C power meter",
      "text": "see exactly how many watts your phone draws from this charger."
    },
    {
      "href": "/ultra-slim-magnetic-power-bank",
      "name": "UGREEN MagFlow Air 5000mAh",
      "text": "a slim battery this charger can refill in about an hour and a half."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "batteries and chargers for trips."
    }
  ],
  "tips": [
    "Use a good USB-C to USB-C cable (or USB-C to Lightning for older iPhones); the cable can limit speed.",
    "Expect the fastest charging in the first half of the battery; phones slow down as they fill up.",
    "Do not judge speed by the last 20%; that part is slow on every charger.",
    "Fold the plug before putting it in a bag to protect other items.",
    "Use a plug adapter abroad; no voltage converter is needed."
  ],
  "faq": [
    {
      "q": "Is 30W enough to fast charge an iPhone?",
      "a": "Yes. Recent iPhones peak around 25 to 30W on a cable, so a 30W USB-C PD charger gives them their fastest wired speed."
    },
    {
      "q": "Does it support Samsung Super Fast Charging?",
      "a": "It supports PPS, which enables Samsung's 25W Super Fast Charging on compatible Galaxy phones. Models with 45W charging will run at 25W."
    },
    {
      "q": "Can it charge a laptop?",
      "a": "It can charge small USB-C laptops such as a MacBook Air, but slowly. For laptops, a 65W charger is a better fit."
    },
    {
      "q": "Does it come with a cable?",
      "a": "Check the listing; many UGREEN chargers ship without a cable."
    },
    {
      "q": "Can I use it in other countries?",
      "a": "Yes, with a plug adapter. It accepts 100–240V input."
    }
  ],
  "sources": [
    {
      "label": "B&H: UGREEN Nexode 30W GaN II USB-C charger (90901) specs",
      "url": "https://www.bhphotovideo.com/c/product/1784019-REG/ugreen_90901_nexode_30w_usb_c_charger.html"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
