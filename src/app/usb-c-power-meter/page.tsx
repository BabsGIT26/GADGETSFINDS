import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/usb-c-power-meter";
const AMAZON = "https://www.amazon.com/Eversame-Voltmeter-Ammeter-Voltage-Current/dp/B07MGQZHGM?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "USB-C Power Meter: What It Shows and Tips",
    description: "Eversame USB-C power meter: an inline tester with a color screen showing volts, amps and watts from 4.5\u201324V and 0\u20133A. Who needs one, limits and how to use it.",
    kind: "meter",
    cardTitle: "Eversame USB-C Power Meter",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/meter.svg",
  "category": "Tools",
  "name": "Eversame USB-C Power Meter",
  "intro": "The Eversame USB-C power meter is a small inline tester that sits between a charger and a device and shows the voltage, current and power flowing through the cable on a 1.44-inch colour screen. It reads 4.5 to 24V and 0 to 3A, and comes with a short braided USB-C cable.",
  "short": "A USB-C power meter is the simplest way to answer questions like is my phone actually fast charging, is this cable bad, or how many watts does my laptop draw. This Eversame model covers everyday phone and small-laptop charging well. It is limited to 3A (up to about 60W at 20V) and 24V, so it cannot read high-power 100W-plus laptop charging, and it is directional, so plug it in the right way round.",
  "whoFor": "Power meters are handy for gadget fans who buy several chargers and cables, parents trying to work out which cable in the drawer is the slow one, and anyone checking whether a charger delivers what it claims. They are also useful for spotting a failing power bank or a phone that charges slowly because of a dirty port.",
  "goodFit": [
    "want to check if a phone is fast charging",
    "need to find slow or damaged cables",
    "compare chargers and power banks",
    "are curious how much power gadgets draw"
  ],
  "skipIf": [
    "need to measure 100W, 140W or 240W charging",
    "want detailed protocol analysis and data logging",
    "only own one charger and cable",
    "want a meter that works in both directions automatically"
  ],
  "specs": [
    [
      "Voltage range",
      "4.5–24V"
    ],
    [
      "Current range",
      "0–3A"
    ],
    [
      "Max measurable power",
      "About 60W (20V × 3A); 24V × 3A is the upper input limit"
    ],
    [
      "Display",
      "1.44-inch colour LCD"
    ],
    [
      "Readings",
      "Voltage, current, power, plus capacity and energy totals"
    ],
    [
      "Fast-charge triggering",
      "QC 2.0 and QC 3.0"
    ],
    [
      "Included",
      "50 cm braided USB-C to USB-C cable"
    ],
    [
      "Orientation",
      "Directional: one side to the charger, the other to the device"
    ]
  ],
  "specsNote": "Specs are taken from the Eversame listing and included manual. We could not reach an official Eversame product page.",
  "details": [
    "Charging is a negotiation. A USB-C charger offers several voltage and current levels, and the device picks one. A power meter shows the result: for example, 9V at 2.2A is about 20W, typical of iPhone fast charging, while 5V at 1A means the phone has fallen back to slow charging. If the reading is low, try another cable first; it is the most common cause.",
    "Because this model is rated to 3A, it can only pass standard USB-C current. Cables and chargers rated for 5A, used for 100W and higher laptop charging, need a 5A meter. Plugging a 100W laptop through this meter will limit it to 3A, which still works but slower, and you will not see the full figure.",
    "The meter has a defined input and output side. Plug the charger into the input and the cable to the device into the output. Reversed, it may not show readings or pass power correctly. Leave it in place only for testing, not as a permanent adapter."
  ],
  "strengths": [
    [
      "Answers charging questions fast",
      "See volts, amps and watts at a glance."
    ],
    [
      "Finds bad cables",
      "Swap cables while watching the reading to spot slow ones."
    ],
    [
      "Colour screen",
      "Easy to read and shows running energy totals."
    ],
    [
      "Cable included",
      "Comes with a short braided USB-C cable."
    ],
    [
      "Cheap",
      "Costs about the same as a decent cable."
    ]
  ],
  "drawbacks": [
    [
      "3A limit",
      "Cannot measure 100W-plus charging accurately."
    ],
    [
      "24V max",
      "USB PD 3.1 extended power (28V and above) is out of range."
    ],
    [
      "Directional",
      "Must be plugged in the right way round."
    ],
    [
      "Basic features",
      "No data logging or detailed protocol analysis."
    ]
  ],
  "alternatives": [
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W 3-port charger",
      "text": "a charger worth testing: see how its power splits between ports."
    },
    {
      "href": "/ugreen-nexode-mini-30w",
      "name": "UGREEN Nexode 30W charger",
      "text": "check what your phone actually draws from a 30W charger."
    },
    {
      "href": "/usb-c-cable-organizer",
      "name": "UGREEN magnetic cable clips",
      "text": "once you know which cables are good, keep them tidy."
    },
    {
      "href": "/best-portable-chargers-for-travel",
      "name": "Best portable chargers for travel",
      "text": "power banks you can test with the meter."
    }
  ],
  "tips": [
    "Plug the charger into the meter's input side and the device into the output side.",
    "Test cables one at a time with the same charger and phone to compare fairly.",
    "Check readings when the phone battery is below 50%; phones charge slowly when nearly full.",
    "Remember the 3A limit when testing laptop chargers.",
    "Reset the capacity counter before measuring how much a power bank delivers."
  ],
  "faq": [
    {
      "q": "What does a USB-C power meter show?",
      "a": "Voltage, current and power, plus running totals of capacity (mAh) and energy (Wh). That tells you how fast a device is charging."
    },
    {
      "q": "Can it measure 100W laptop charging?",
      "a": "No. It reads up to 3A, so about 60W at 20V. High-power laptop charging needs a 5A-rated meter."
    },
    {
      "q": "Why does it show nothing when I plug it in?",
      "a": "Check the direction. The charger goes into the input side and the device into the output side."
    },
    {
      "q": "Can it tell me if my cable is bad?",
      "a": "Yes. Try different cables with the same charger and phone; a bad cable shows lower current or slow-charging voltage."
    },
    {
      "q": "Does it slow down charging?",
      "a": "It passes power through, but it limits current to 3A. For phones and most small devices, that has no effect."
    }
  ],
  "sources": []
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
