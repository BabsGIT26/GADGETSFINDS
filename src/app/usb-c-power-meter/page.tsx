import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";
import { ali } from "@/lib/aliexpress";

const PATH = "/usb-c-power-meter";
const ASIN = "B07MGQZHGM";
const URL = ali(ASIN);

export async function generateMetadata(): Promise<Metadata> {
  return { ...(await amazonPageMetadata({
    path: PATH,
    title: "USB-C Power Meter: What It Shows and Tips",
    description: "Eversame USB-C power meter: an inline tester with a color screen showing volts, amps and watts from 4.5 to 24V and 0 to 3A. Who needs one, limits and how to use it.",
    kind: "meter",
    cardTitle: "Eversame USB-C Power Meter",
  })), robots: { index: false, follow: true } };
}

const DATA: ProductGuideData = {
  "asin": ASIN,
  "fallback": "/assets/illustrations/meter.svg",
  "category": "Tools",
  "name": "Eversame USB-C Power Meter",
  "headings": {
    "whoFor": "Who needs a cable tester",
    "goodFit": "Reasons to buy",
    "skipIf": "Reasons to pass",
    "specs": "What the PD-ES reads",
    "details": "What the numbers mean",
    "strengths": "What I like on paper",
    "drawbacks": "What bugs me",
    "alternatives": "Things to test with it",
    "tips": "Using it without confusion"
  },
  "intro": "This is the Eversame PD-ES, a small inline tester that sits between a charger and whatever you're charging. A 1.44-inch colour screen shows volts, amps and watts as they pass through. It reads 4.5 to 24V and up to 3A, and ships with a 50 cm braided USB-C cable.",
  "short": "It's a cheap way to stop guessing about chargers and cables. Good for phones, earbuds and small-laptop chargers. It tops out at 3A, so don't buy it expecting to read a 100W laptop brick at full tilt.",
  "whoFor": "Anyone with a drawer of unlabeled cables. Once you've got five or six, one of them is almost certainly slow, and this is the quickest way to find out which. It also settles arguments about whether a charger actually does what the box says. If you own one charger and one cable, honestly, skip it.",
  "goodFit": [
    "Have mystery cables and want to sort the good from the bad",
    "Wonder whether your phone is really fast charging",
    "Like checking what a power bank actually delivers"
  ],
  "skipIf": [
    "Charge a 100W or 140W laptop and want to see the whole load",
    "Need Bluetooth or an app",
    "Expect it to work when plugged in either way round"
  ],
  "specs": [
    [
      "Model",
      "Eversame PD-ES"
    ],
    [
      "Voltage range",
      "4.5 to 24V"
    ],
    [
      "Current range",
      "0 to 3A"
    ],
    [
      "Max measurable power",
      "About 60W (20V × 3A)"
    ],
    [
      "Display",
      "1.44-inch colour LCD, rotatable, 4 buttons"
    ],
    [
      "Screens",
      "Main readout, protocol ID, data recording, cable resistance, voltage and current graphs, settings"
    ],
    [
      "Protocol detection",
      "PD 2.0/3.0 and QC 2.0/3.0 (per listing)"
    ],
    [
      "Included",
      "50 cm braided USB-C to USB-C cable"
    ],
    [
      "Orientation",
      "Fixed input and output, single-sided USB-C"
    ],
    [
      "Connectivity",
      "None. No Bluetooth or app"
    ]
  ],
  "specsNote": "Pulled from the Eversame PD-ES listing text and a retailer spec page. I couldn't find a maker page, so every figure here is seller listing text that I haven't been able to confirm independently.",
  "details": [
    "What you're looking at is a negotiation result. A charger offers several voltage and current pairs and the phone picks one. So 9V at 2.2A is roughly 20W, which looks like a normal iPhone fast charge, and 5V at 1A means it dropped back to slow charging. Before you blame the charger, swap the cable. A worn or cheap cable is a more common cause than a bad brick.",
    "The 3A ceiling matters. At 20V that's 60W. A 100W laptop charger needs a 5A cable, and the meter can't pass that, so what you'd see is capped. For testing a phone charger or a 45W laptop charger, fine. For anything larger, you need a 5A meter.",
    "It has quirks. The listing itself warns that it's a single-sided design: if the screen stays dark, flip the USB-C plug over. One reviewer on a retailer listing also said amps sometimes didn't register until the cable was turned around. And the input side and output side are not interchangeable. Screen goes dark after about 30 seconds to save power."
  ],
  "strengths": [
    [
      "Shows what's actually happening",
      "Volts, amps and watts at once, plus running mAh and mWh totals when you're timing a power bank."
    ],
    [
      "Cable resistance test",
      "More useful than it sounds if you've got a pile of unmarked cables."
    ],
    [
      "Good cable in the box",
      "A 50 cm braided USB-C cable comes with it, which saves a purchase."
    ]
  ],
  "drawbacks": [
    [
      "3A ceiling",
      "Past about 60W it won't show you the real number."
    ],
    [
      "24V ceiling",
      "Newer 28V and higher USB PD 3.1 profiles are out of range."
    ],
    [
      "Fussy about orientation",
      "Input and output are fixed, and some owners say they had to flip the cable to get a reading."
    ],
    [
      "No app or Bluetooth",
      "The listing says so itself. Logged data stays on the device."
    ],
    [
      "Seller specs only",
      "I couldn't find a maker page, so numbers like accuracy are taken on trust."
    ]
  ],
  "alternatives": [
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 65W 3-port charger",
      "text": "the obvious thing to test. Plug two devices in and watch how the power splits."
    },
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W charger",
      "text": "see what your phone really draws before deciding if you need more than 30W."
    },
    {
      "href": "/usb-c-cable-organizer",
      "name": "UGREEN magnetic cable clips",
      "text": "once the good cables are sorted from the bad, this keeps the good ones from tangling."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "power banks to run a mAh test on."
    }
  ],
  "tips": [
    "Always charger to input, device to output. If the screen stays dark, flip the cable before assuming it's dead.",
    "Use one charger and one phone while comparing cables, or the test means nothing.",
    "Test below 50% battery. Phones taper off when they're nearly full, which looks like a bad cable but isn't.",
    "Reset the mAh counter before timing a power bank.",
    "Don't leave it on as a permanent adapter."
  ],
  "faq": [
    {
      "q": "Can I check a 100W laptop charger with it?",
      "a": "Not properly. The meter reads up to 3A, so about 60W at 20V. You need a 5A-rated meter for that."
    },
    {
      "q": "The screen stays blank. Is it broken?",
      "a": "Probably not. Check that the charger goes into the input side, then flip the USB-C cable over. The listing says the tester is single-sided by design."
    },
    {
      "q": "How do I know if a cable is bad?",
      "a": "Same charger, same phone, different cables. A weak cable shows lower current or a drop to 5V. The built-in resistance test gives you a number to compare."
    }
  ],
  "sources": [
    {
      "label": "DokkanTech: Eversame PD-ES USB-C power meter specs",
      "url": "https://www.dokkantech.com/products/eversame-usb-c-power-meter-tester-with-braided-usb-c-to-usb-c-cable"
    },
    {
      "label": "Retailer listing text for the Eversame USB-C power meter tester",
      "url": "https://digitalcorp.org/product/eversame-usb-c-power-meter-tester-voltmeter-ammeter-load-tester-voltage-and-current-monitor-with-braided-c-to-c-cable-1-5ft-50cm-test-cable-speed-pd-2-0-3-0-qc-2-0-3-0-4-0"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
