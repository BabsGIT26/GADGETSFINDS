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
  "headings": {
    "whoFor": "A narrow audience",
    "goodFit": "Worth it if you",
    "skipIf": "Don't bother if you",
    "specs": "ACASIS's numbers",
    "details": "What Apple requires, and where the dock gets awkward",
    "strengths": "Upsides",
    "drawbacks": "Downsides",
    "alternatives": "If you're building a rig",
    "tips": "Before your first shoot"
  },
  "intro": "ACASIS's EC-1401 is an M.2 NVMe enclosure that doubles as a small hub and clings to the back of a MagSafe iPhone. You supply the SSD. In return you get a fast place to record ProRes video, plus HDMI, SD and microSD readers, USB-C and USB-A ports, and a 100W power-in port.",
  "short": "This only makes sense if you shoot ProRes on an iPhone Pro, or you move large video files around a lot. Then it's neat. The drive isn't included, power rules are fussy, and Apple's recording limits matter more than the dock's. Everyone else should buy a plain portable SSD.",
  "whoFor": "The audience is narrow: iPhone 15 Pro or newer owners recording 4K60 ProRes, who want the phone's storage free. It also suits someone who dumps SD cards from a camera to a phone or iPad and wants card readers on the same block. If you just want backup space for photos, a cheap portable SSD does the job without the fuss.",
  "goodFit": [
    "Shoot ProRes or Log on an iPhone 15 Pro or newer",
    "Already have a spare M.2 NVMe SSD",
    "Like having SD, microSD and HDMI in one lump"
  ],
  "skipIf": [
    "Own a base iPhone 15 or 16, which has USB 2.0 speeds",
    "Want something ready to use out of the box",
    "Only need backup space, not video recording",
    "Plan to use a hot, power-hungry 2TB drive without external power"
  ],
  "specs": [
    [
      "Model",
      "ACASIS EC-1401"
    ],
    [
      "Drive",
      "M.2 NVMe SSD, sold separately"
    ],
    [
      "Link speed",
      "10Gbps"
    ],
    [
      "Ports",
      "HDMI 4K60, SD 3.0, TF 3.0, USB-C, USB-A, USB-C PD 100W in"
    ],
    [
      "Mounting",
      "Magnetic, for MagSafe iPhones"
    ],
    [
      "Power rule",
      "1TB or smaller needs no extra power on a phone. 2TB or larger (over 3.3V 1.8A) needs a supply"
    ],
    [
      "Compatible with",
      "iPhone 15 to 18 series, iPad, MacBook, Android, laptops (ACASIS)"
    ],
    [
      "Warranty",
      "2 years from delivery (ACASIS)"
    ],
    [
      "Cooling fan",
      "Mentioned on the Amazon listing, not on ACASIS's own page"
    ]
  ],
  "specsNote": "From ACASIS's EC-1401 page and its FAQ, with recording rules from Apple's ProRes support page. I couldn't confirm the cooling fan on ACASIS's own page, so I've left it out of the main claims.",
  "details": [
    "Apple, not ACASIS, sets the rules for recording. Its ProRes page says the drive must write at least 220 MB/s for 4K60, draw no more than 4.5 W, be exFAT, and not be password-encrypted. At 10Gbps, the dock's link tops out around 1,000 MB/s, which is plenty on paper. The problem is the 4.5 W ceiling.",
    "That ceiling is why ACASIS's FAQ draws a line at 2TB. Bigger NVMe drives pull more than the phone can supply, so you attach a supply to the 100W port. So the drive you slot in matters. A lean, cool-running 1TB drive is the safer pick. A hot Gen 4 flagship may not be.",
    "A base iPhone 15 or 16 has a USB 2.0 port, so the 10Gbps promise is moot there. And ProRes external recording is only offered on Pro models (15 Pro through 18 Pro, per Apple's list). Check which phone you own before anything else.",
    "ACASIS's FAQ also says the cable is stiff and should be flexed a few times at the folds before use, especially with iPhone 15 series phones, and it recommends larger phones such as Pro Max or Plus models for the best fit. I'd read that as a hint that the block is heavy for small phones."
  ],
  "strengths": [
    [
      "Records straight to SSD",
      "On supported iPhones, ProRes goes right to your own drive."
    ],
    [
      "Hub as well",
      "HDMI, SD, microSD, USB-C and USB-A without a pile of adapters."
    ],
    [
      "Pass-through power",
      "The 100W PD port feeds a large SSD and the phone."
    ],
    [
      "Not iPhone-only",
      "ACASIS lists iPad, MacBook, Android and laptops as compatible."
    ]
  ],
  "drawbacks": [
    [
      "Drive not included",
      "Add the price of an NVMe SSD."
    ],
    [
      "Fussy power rules",
      "2TB and larger need an external supply on a phone."
    ],
    [
      "Heavy on the phone",
      "A drive in a metal block is noticeable on a smaller handset. ACASIS itself recommends large phones."
    ],
    [
      "Stiff cable",
      "ACASIS says to flex it before use."
    ],
    [
      "USB 2.0 phones",
      "Base iPhone 15 and 16 can't reach the speed."
    ],
    [
      "Fan unconfirmed",
      "Only the Amazon listing mentions cooling."
    ]
  ],
  "alternatives": [
    {
      "href": "/samsung-990-pro-vs-9100-pro",
      "name": "Samsung 990 Pro vs 9100 Pro",
      "text": "if you're picking the SSD, note that the fastest isn't automatically best here because Apple caps power draw."
    },
    {
      "href": "/anker-maggo-power-bank",
      "name": "Anker MagGo Power Bank 10K",
      "text": "a magnetic battery for a long shooting day."
    },
    {
      "href": "/ultra-mini-webcam",
      "name": "OBSBOT Meet 2",
      "text": "for the laptop side of a creator setup."
    },
    {
      "href": "/mini-gan-charger-65w",
      "name": "UGREEN Nexode 65W charger",
      "text": "a compact charger that can feed the dock's PD port."
    }
  ],
  "tips": [
    "Format as exFAT. Apple requires it for ProRes recording.",
    "Start with a 1TB or smaller drive if you want to run without a power supply.",
    "Flex the cable at its folds before first use, like ACASIS says.",
    "Eject in the Files app before unplugging.",
    "Test a ten-second clip before an actual shoot to confirm the phone accepts the drive."
  ],
  "faq": [
    {
      "q": "Does it come with an SSD?",
      "a": "No. You buy an M.2 NVMe drive separately and install it."
    },
    {
      "q": "What does Apple require from the drive?",
      "a": "At least 220 MB/s writes for 4K60 ProRes, power draw up to 4.5 W, exFAT, and no password encryption, per Apple's ProRes page."
    },
    {
      "q": "Do I need extra power?",
      "a": "ACASIS says drives of 1TB or smaller don't on a phone. 2TB or larger do. Computers don't need it."
    },
    {
      "q": "Will HDMI work from my phone?",
      "a": "Only with a full-function USB-C port. A budget Android phone may not output video."
    },
    {
      "q": "Which iPhones can record ProRes to it?",
      "a": "Apple's ProRes page lists the Pro models from iPhone 15 Pro through iPhone 18 Pro for external recording. Base models can still use it as a plain drive."
    }
  ],
  "sources": [
    {
      "label": "ACASIS: 10Gbps Magnetic Docking Station and SSD Enclosure (EC-1401)",
      "url": "https://www.acasis.com/products/acasis-10gbps-magnetic-docking-station-ssd-enclosure-for-iphone-16-15"
    },
    {
      "label": "Apple Support: About Apple ProRes on iPhone",
      "url": "https://support.apple.com/en-us/109041"
    }
  ]
};

export default function Page() {
  return <ProductGuide data={DATA} />;
}
