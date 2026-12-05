import type { Metadata } from "next";
import { amazonPageMetadata } from "@/lib/seo";
import ProductGuide, { type ProductGuideData } from "@/components/common/ProductGuide";

const PATH = "/mini-ssd-enclosure";
const AMAZON = "https://www.amazon.com/dp/B0DRX4X7VD?tag=gadgetsfindswebsmediavid-20";

export async function generateMetadata(): Promise<Metadata> {
  return amazonPageMetadata({
    path: PATH,
    title: "ACASIS Magnetic SSD Dock for iPhone: Guide",
    description: "ACASIS magnetic 10Gbps M.2 NVMe dock for iPhone with HDMI, SD/TF readers and 100W PD. Record ProRes to an SSD. Who it suits, specs, drawbacks and tips.",
    kind: "ssd",
    ogImage: "https://www.gadgets-finds.com/og/card/mini-ssd-enclosure",
    cardTitle: "ACASIS Magnetic SSD Enclosure and Dock for iPhone",
  });
}

const DATA: ProductGuideData = {
  "amazon": AMAZON,
  "fallback": "/assets/illustrations/ssd.svg",
  "category": "Storage",
  "name": "ACASIS Magnetic SSD Enclosure and Dock for iPhone",
  "intro": "The ACASIS 10Gbps Magnetic Docking Station and SSD Enclosure (model EC-1401) snaps onto the back of a MagSafe iPhone and holds an M.2 NVMe SSD, so you can record video straight to a fast external drive. It also works as a small hub, with HDMI out at 4K60, SD and microSD readers, USB-C and USB-A ports and 100W USB-C power delivery. The SSD itself is sold separately.",
  "short": "For iPhone videographers who shoot ProRes or Log and keep running out of storage, this ACASIS dock is a neat all-in-one: drive, card reader and hub in one magnetic block. Its listing also mentions a cooling fan to keep the drive from slowing down. You need to buy and install your own NVMe SSD, and larger drives need extra power when used with a phone.",
  "whoFor": "The best fit is iPhone 15 Pro or later owners who record 4K60 ProRes, which Apple only allows at the highest settings when recording to an external drive. It also makes sense for anyone who wants to move big files between a phone, a laptop and an iPad without cloud uploads. ACASIS says it works with USB-C devices generally, including iPads, MacBooks, Android phones and laptops, as long as the device has a full-function USB-C port.",
  "goodFit": [
    "shoot ProRes or Log video on a recent iPhone Pro",
    "want SD and microSD readers and HDMI out in the same block",
    "already own a spare M.2 NVMe SSD",
    "move large files between phone and computer often"
  ],
  "skipIf": [
    "want a ready-to-use drive with no assembly",
    "use a phone with a USB 2.0 port (base iPhone 15 and 16 models are limited to USB 2 speeds)",
    "want the smallest possible SSD",
    "do not want to carry a power source for 2TB-plus drives"
  ],
  "specs": [
    [
      "Model",
      "ACASIS EC-1401"
    ],
    [
      "Drive",
      "M.2 NVMe SSD (not included)"
    ],
    [
      "Speed",
      "Up to 10Gbps (USB 3.2 Gen 2)"
    ],
    [
      "Ports",
      "HDMI 4K@60, SD 3.0, TF (microSD) 3.0, USB-C, USB-A, USB-C PD 100W input"
    ],
    [
      "Mounting",
      "Magnetic for MagSafe iPhones"
    ],
    [
      "Cooling",
      "Built-in cooling fan (per the Amazon listing)"
    ],
    [
      "Power with phones",
      "SSDs of 1TB or smaller need no extra power; 2TB and larger need a power supply"
    ],
    [
      "Colours",
      "Silver, gray, orange, burgundy"
    ],
    [
      "Requirement",
      "Full-function USB-C port for HDMI and full speed"
    ]
  ],
  "specsNote": "Specs from ACASIS's EC-1401 product page and FAQ; the cooling fan is listed on the linked Amazon listing.",
  "details": [
    "Apple lets iPhone 15 Pro and later record 4K at 60 frames per second in ProRes only to an external drive, because those files are huge, several gigabytes per minute. An enclosure like this one gives the phone a fast drive to write to. You still need a decent SSD; a mainstream PCIe Gen 3 or Gen 4 NVMe drive is plenty, since the 10Gbps link, around 1,000 MB/s in practice, is the bottleneck.",
    "Power is the catch. Phones can only supply a limited amount of current over USB-C, and large SSDs draw more. ACASIS says drives of 1TB or smaller run from the phone alone, while 2TB and larger drives need a power supply connected to the 100W PD port. That port also passes power through to the phone, so a small power bank can keep both running during long shoots.",
    "ACASIS notes the short cable is stiff and should be bent gently a few times at the fold points before first use, especially on iPhone 15 models. It also recommends larger phones such as the Pro Max or Plus models, which give the dock a bigger surface to stick to."
  ],
  "strengths": [
    [
      "Records straight to SSD",
      "Lets supported iPhones use ProRes and Log modes that need an external drive."
    ],
    [
      "Hub and reader in one",
      "HDMI 4K60, SD, microSD, USB-C and USB-A ports save carrying separate adapters."
    ],
    [
      "Pass-through power",
      "100W PD input powers big SSDs and charges the phone."
    ],
    [
      "Works beyond iPhone",
      "Also handles iPads, MacBooks and Android phones with full-function USB-C."
    ],
    [
      "Cooling",
      "A fan helps the SSD hold speed during long recordings."
    ]
  ],
  "drawbacks": [
    [
      "SSD not included",
      "Add the cost of an NVMe drive."
    ],
    [
      "Extra power for big drives",
      "2TB-plus drives need a power source when used with a phone."
    ],
    [
      "Bulk and weight",
      "With a drive inside, it adds noticeable weight to the back of the phone."
    ],
    [
      "Speed depends on the port",
      "Phones with USB 2.0 ports, like the base iPhone 15 and 16, cannot reach 10Gbps."
    ]
  ],
  "alternatives": [
    {
      "href": "/samsung-990-pro-vs-9100-pro",
      "name": "Samsung 990 Pro vs 9100 Pro",
      "text": "if you are choosing an NVMe SSD to put inside an enclosure."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a magnetic battery for long recording days."
    },
    {
      "href": "/ultra-mini-webcam",
      "name": "OBSBOT Meet 2",
      "text": "a pocket 4K webcam for creators who also stream from a laptop."
    },
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W charger",
      "text": "a compact charger that can feed the dock's PD port."
    }
  ],
  "tips": [
    "Format the SSD as exFAT so it works with iPhone, Mac and Windows.",
    "In the iPhone Camera settings, turn on ProRes and choose the external drive as the recording destination.",
    "Use a 1TB or smaller drive if you want to run from the phone alone.",
    "Bend the cable gently a few times before first use, as ACASIS recommends.",
    "Eject the drive in the Files app before unplugging to avoid corrupting footage."
  ],
  "faq": [
    {
      "q": "Does the ACASIS enclosure come with an SSD?",
      "a": "No. You need to buy an M.2 NVMe SSD separately and install it."
    },
    {
      "q": "Can I record 4K60 ProRes on my iPhone with it?",
      "a": "On iPhone 15 Pro and later models that support ProRes to external storage, yes, with a fast enough SSD formatted as exFAT."
    },
    {
      "q": "Do I need extra power?",
      "a": "ACASIS says SSDs of 1TB or smaller do not need extra power with a phone. Drives of 2TB or more need a power supply on the PD port. Computers do not need extra power."
    },
    {
      "q": "Will HDMI work with my phone?",
      "a": "HDMI needs a full-function USB-C port with video output. Most recent iPhones, iPads and many Android flagships support it; budget phones may not."
    },
    {
      "q": "How fast is it?",
      "a": "The link is rated at 10Gbps, which typically means around 1,000 MB/s in real transfers, depending on the SSD and the device."
    }
  ],
  "sources": [
    {
      "label": "ACASIS: 10Gbps Magnetic Docking Station and SSD Enclosure (EC-1401)",
      "url": "https://www.acasis.com/products/acasis-10gbps-magnetic-docking-station-ssd-enclosure-for-iphone-16-15"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
